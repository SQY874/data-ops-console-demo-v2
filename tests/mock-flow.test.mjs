import test from "node:test";
import assert from "node:assert/strict";
import {
  annotationJobs,
  featureClosures,
  issues,
  journeySteps,
  materials,
  projects,
  projectSettings,
  reviews,
  roles,
  schedulePlans,
  submissions,
  taskCandidates,
  taskDispatches,
  taskImportBatches,
  taskMaterialLinks,
  tasks,
  workOrders,
} from "../mock/mockData.mjs";
import { excelTaskPoolRows } from "../mock/excelTaskPoolRows.mjs";
import { taskWorkbookImportRows, taskWorkbookImportSheets } from "../mock/taskWorkbookImportMock.mjs";
import {
  canReleaseWorkOrder,
  featureClosureComplete,
  flowClosed,
  materialDemandForPlan,
  materialRisk,
  materialSummary,
  planReleaseSummary,
  projectIssues,
  projectFlowClosed,
  projectProgress,
  roleClosureComplete,
} from "../src/domain.mjs";
import { existsSync, readFileSync } from "node:fs";

test("mock projects cover station and field collection modes", () => {
  assert.ok(projects.some((project) => project.kind === "station"));
  assert.ok(projects.some((project) => project.kind === "field"));
  assert.ok(projects.every((project) => projectProgress(project) >= 0));
});

test("every role has a complete closure definition", () => {
  assert.equal(roles.length, 4);
  assert.ok(roles.every(roleClosureComplete));
  assert.deepEqual(roles.map((role) => role.name), [
    "运营管理层",
    "任务管理员",
    "运营组长",
    "物料管理员",
  ]);
  assert.ok(roles.every((role) => role.scope && role.can.length > 0 && role.cannot.length > 0));
  assert.deepEqual(roles.map((role) => role.id), ["management", "task-admin", "ops-lead", "material"]);
  ["collector", "annotator", "reviewer"].forEach((roleId) => {
    assert.equal(roles.some((role) => role.id === roleId), false);
  });
});

test("management owns project settings but not photo inbound", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  const management = roles.find((role) => role.id === "management");
  const tabletopSettings = projectSettings.find((settings) => settings.projectId === "vn-tabletop");

  assert.ok(management.can.includes("编辑项目设置"));
  assert.ok(management.can.includes("规定单次采集时长"));
  assert.ok(management.can.includes("维护任务限制标准"));
  assert.ok(management.cannot.includes("拍照入库"));
  assert.equal(tabletopSettings.targetEffectiveHours, 1500);
  assert.equal(tabletopSettings.singleCollectionDurationMinutes, 15);
  assert.equal(tabletopSettings.effectiveHoursBasis, "质检通过有效时长");
  assert.ok(tabletopSettings.taskTypeStandards.some((standard) => standard.type === "Tabletop" && standard.enabled));
  assert.ok(tabletopSettings.taskTypeStandards.some((standard) => standard.type === "ITW"));
  assert.ok(tabletopSettings.taskTypeStandards.some((standard) => standard.type === "真机数据"));
  assert.equal(tabletopSettings.releaseGate.materialReadyDaysBeforeStart, 10);
  assert.equal(tabletopSettings.releaseGate.allowPartialRelease, true);
  assert.match(source, /projectSettings/);
  assert.match(source, /function renderProjectSettingsPanel/);
  assert.match(source, /function renderTaskStandardPanel/);
  assert.match(source, /function renderReleaseGovernancePanel/);
  assert.match(source, /function updateProjectSetting/);
  assert.match(source, /function updateTaskStandard/);
  assert.match(source, /function updateReleaseGate/);
  assert.match(source, /function updateApprovalRule/);
  assert.match(source, /function beginProjectSettingsEdit/);
  assert.match(source, /function saveProjectSettingsEdit/);
  assert.match(source, /data-action="project-setting-input"/);
  assert.match(source, /data-action="task-standard-input"/);
  assert.match(source, /data-action="release-gate-input"/);
  assert.match(source, /data-action="approval-rule-input"/);
  assert.match(source, /action === "edit-project-settings"/);
  assert.match(source, /action === "cancel-project-settings"/);
  assert.match(source, /action === "toggle-system-audit"/);
  assert.match(source, /action === "add-approval-rule"/);
  assert.match(source, /action === "remove-approval-rule"/);
  assert.match(source, /preserveSystemScroll/);
  assert.match(source, /renderPreservingMainScroll/);
  assert.match(source, /aria-label="项目设置变更留痕"/);
  assert.match(source, /singleCollectionDurationMinutes/);
  assert.match(source, /单次采集时长（分钟）/);
  assert.match(source, /action === "save-project-settings"/);
  assert.match(source, /发布与审批规则/);
  assert.match(source, /拍照入库仍只属于物料管理员/);
  const systemBlock = source.slice(source.indexOf("function renderSystem"), source.indexOf("function renderJourneyLibrary"));
  assert.doesNotMatch(systemBlock, /角色与权限/);
  assert.doesNotMatch(systemBlock, /操作权限矩阵/);
  assert.doesNotMatch(systemBlock, /项目阈值/);
  assert.doesNotMatch(systemBlock, /审批与权限边界/);
  assert.match(styles, /project-config-hero/);
  assert.match(styles, /setting-summary-grid/);
  assert.match(styles, /task-standard-summary-list/);
  assert.match(styles, /task-standard-edit-list/);
  assert.match(styles, /release-rule-summary/);
  assert.match(styles, /release-governance-layout/);
});

test("every core feature has owner, requirements, and completion criteria", () => {
  assert.equal(featureClosures.length, 6);
  assert.ok(featureClosures.every(featureClosureComplete));
  assert.ok(featureClosures.some(([feature]) => feature === "问题处理"));
  assert.equal(featureClosures.some(([, owner]) => ["采集员", "标注员", "质检审核员"].includes(owner)), false);
});

test("main flow has all production-control stages", () => {
  assert.deepEqual(journeySteps, [
    "任务收集与审核",
    "正式任务池",
    "排期计划",
    "物料准备检查",
    "发布执行",
    "提交与质检",
    "问题处理",
  ]);
  assert.deepEqual(flowClosed({ tasks, schedulePlans, materials, workOrders, submissions, reviews, issues, annotationJobs }), {
    hasTasks: true,
    hasSchedule: true,
    hasMaterialGate: true,
    hasDispatch: true,
    hasSubmission: true,
    hasAnnotation: true,
    hasReview: true,
    hasIssueLoop: true,
  });
});

test("each project has a concrete demo flow and valid references", () => {
  const taskIds = new Set(tasks.map((task) => task.id));
  const workOrderIds = new Set(workOrders.map((order) => order.id));
  const submissionIds = new Set(submissions.map((submission) => submission.id));
  const batchIds = new Set(taskImportBatches.map((batch) => batch.id));

  projects.forEach((project) => {
    assert.deepEqual(projectFlowClosed(project.id, { tasks, schedulePlans, materials, workOrders, taskDispatches, submissions, reviews, issues, annotationJobs }), {
      hasTasks: true,
      hasSchedule: true,
      hasMaterialGate: true,
      hasDispatch: true,
      hasSubmission: true,
      hasAnnotation: true,
      hasReview: true,
      hasIssueLoop: true,
    });
    assert.equal(project.submitted, project.pendingReview + project.passed);
  });

  taskDispatches.forEach((dispatch) => {
    assert.ok(workOrderIds.has(dispatch.workOrderId), dispatch.id);
    assert.ok(taskIds.has(dispatch.taskId), dispatch.id);
  });
  submissions.forEach((submission) => {
    assert.ok(taskIds.has(submission.taskId), submission.id);
  });
  reviews.forEach((review) => {
    assert.ok(taskIds.has(review.taskId), review.id);
    assert.ok(submissionIds.has(review.submissionId), review.id);
  });
  taskCandidates.forEach((candidate) => {
    assert.ok(batchIds.has(candidate.batchId), candidate.id);
  });
  taskImportBatches.forEach((batch) => {
    const candidates = taskCandidates.filter((candidate) => candidate.batchId === batch.id);
    assert.equal(batch.total, candidates.length, batch.id);
    assert.equal(batch.candidateCount, candidates.length, batch.id);
    assert.equal(batch.duplicateCount, candidates.filter((candidate) => candidate.status === "duplicate" || candidate.duplicateRisk === "高").length, batch.id);
    assert.equal(batch.errorCount, candidates.filter((candidate) => candidate.validationErrors.length > 0).length, batch.id);
  });
});

test("material gate blocks station work order until single-item material is inbounded", () => {
  const blockedMaterial = materials.find((item) => item.id === "mat-vn-001");
  const stationOrder = workOrders.find((item) => item.id === "wo-vn-001");
  assert.equal(materialRisk(blockedMaterial), "blocked");
  assert.equal(canReleaseWorkOrder(stationOrder, materials, taskMaterialLinks, schedulePlans), false);

  const readyMaterials = materials.map((item) => item.projectId === "vn-tabletop"
    ? { ...item, status: "idle", availableQuantity: Math.max(item.availableQuantity ?? 0, 500), stockQuantity: Math.max(item.stockQuantity ?? 0, 500) }
    : item);
  const readyOrder = { ...stationOrder, blocker: "" };
  assert.equal(materialSummary(readyMaterials).blocked, 0);
  assert.equal(canReleaseWorkOrder(readyOrder, readyMaterials, taskMaterialLinks, schedulePlans), true);
});

test("weekly plan aggregates shared materials and allows partial release", () => {
  const plan = schedulePlans.find((item) => item.id === "plan-vn-week-21");
  const projectMaterials = materials.filter((item) => item.projectId === "vn-tabletop");
  const demandRows = materialDemandForPlan(plan, projectMaterials, taskMaterialLinks);
  const sharedRow = demandRows.find((row) => row.materialId === "mat-vn-002");
  const release = planReleaseSummary(plan, projectMaterials, taskMaterialLinks);
  const readyOrder = workOrders.find((item) => item.id === "wo-vn-ready-001");
  const blockedOrder = workOrders.find((item) => item.id === "wo-vn-001");

  assert.equal(sharedRow.allocations.length, 3);
  assert.equal(sharedRow.shortageQuantity, 0);
  assert.ok(sharedRow.reservedQuantity > 0);
  assert.equal(release.totalTaskCount, 5);
  assert.equal(release.readyTaskCount, 3);
  assert.equal(release.blockedTaskCount, 2);
  assert.equal(canReleaseWorkOrder(readyOrder, projectMaterials, taskMaterialLinks, schedulePlans), true);
  assert.equal(canReleaseWorkOrder(blockedOrder, projectMaterials, taskMaterialLinks, schedulePlans), false);
});

test("external delivery and quality rejection can flow into issues", () => {
  const picoSubmission = submissions.find((item) => item.id === "sub-pico-001");
  const picoReview = reviews.find((item) => item.submissionId === picoSubmission.id);
  const picoIssues = projectIssues("pico-headset", issues);

  assert.equal(picoSubmission.status, "质检不通过");
  assert.equal(picoReview.status, "驳回");
  assert.ok(picoIssues.some((issue) => issue.relatedId === picoReview.id));
});

test("issue handling captures required fields and explicit routing states", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

  assert.match(source, /const issueStatusFlow = \["待分派", "处理中", "待补采\/返工", "待复核", "已关闭"\]/);
  assert.match(source, /const issueSourceTemplates/);
  assert.match(source, /const issueManagementCc = "运营管理层"/);
  assert.match(source, /function normalizedIssueCcList/);
  assert.match(source, /cc: normalizedIssueCcList\(draft\.cc\)/);
  assert.match(source, /function renderIssueIntake/);
  assert.match(source, /function renderIssueFlowGuide/);
  assert.match(source, /function advanceIssue/);
  assert.match(source, /action: "create-issue-from-draft"/);
  assert.match(source, /action: "advance-issue"/);
  ["来源环节", "关联对象", "问题类型", "严重等级", "影响范围", "证据/定位", "下一步处理", "关闭结论"].forEach((label) => {
    assert.match(source, new RegExp(label));
  });
  ["impact", "evidence", "nextAction", "dueAt", "history"].forEach((field) => {
    assert.ok(issues.every((issue) => field in issue));
  });
  assert.match(styles, /issue-workspace/);
  assert.match(styles, /issue-status-flow/);
  assert.match(styles, /issue-flow-panel\s*\{[^}]*grid-column:\s*1 \/ -1/s);
  assert.doesNotMatch(styles, /issue-intake-panel\s*\{[^}]*position:\s*sticky/s);
  assert.doesNotMatch(styles, /issue-list-panel\s*\{[^}]*grid-row:\s*span/s);
});

test("issue view uses one shared board submission detail layout across roles", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

  assert.match(source, /function renderRoleIssueWorkspace/);
  assert.match(source, /function renderRoleIssueBoard/);
  assert.match(source, /function roleIssueWorkspaceCopy/);
  assert.match(source, /function roleBoardIssues/);
  assert.match(source, /function roleSubmittedIssues/);
  assert.match(source, /function issueVisibleForRole/);
  assert.match(source, /function renderTaskAdminIssueWorkspace/);
  assert.match(source, /function renderTaskAdminIssueBoard/);
  assert.match(source, /function renderIssueSubmissionPanel/);
  assert.match(source, /function renderSubmittedIssuePanel/);
  assert.match(source, /function renderIssueDetailCard/);
  assert.match(source, /function renderIssueOverviewCard/);
  assert.match(source, /function notifyIssueOwner/);
  assert.match(source, /function renderIssues\(ctx\) \{\n  return renderRoleIssueWorkspace\(ctx\);\n\}/);
  assert.match(source, /roleId === "management" \|\| roleId === "task-admin"/);
  assert.match(source, /owners\.includes\(issue\.owner\)/);
  assert.match(source, /显示项目内所有未关闭问题和申请/);
  assert.match(source, /与运营组长相关的开放问题/);
  assert.match(source, /与物料管理员相关的开放问题/);
  assert.match(source, /select-board-issue/);
  assert.match(source, /select-submitted-issue/);
  assert.match(source, /action: "create-issue-from-draft"/);
  assert.match(source, /action: "notify-issue-owner"/);
  ["问题看板", "提交问题", "已提交问题", "问题名称", "问题说明", "上报人", "指定处理角色", "处理人", "CC", "附件（图片/视频）", "提交时间", "处理时间", "处理说明"].forEach((label) => {
    assert.match(source, new RegExp(label));
  });
  assert.match(styles, /issue-command-center/);
  assert.match(styles, /issue-board-layout/);
  assert.match(styles, /issue-overview-card/);
  assert.match(styles, /issue-detail-card/);
  assert.match(styles, /issue-detail-metadata/);
  assert.match(styles, /issue-attachment-grid/);
});

test("frontend uses module navigation with role journey jumps", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  [
    "dashboard",
    "task-intake",
    "schedule-dispatch",
    "execution",
    "materials",
    "submissions",
    "annotation-review",
    "issues",
    "system",
  ].forEach((moduleId) => assert.match(source, new RegExp(moduleId)));
  assert.match(source, /const roleJourneys/);
  assert.match(source, /const leadRoleIds = \["ops-lead"\]/);
  assert.match(source, /const leadModuleAccess = \["schedule-dispatch", "execution"\]/);
  assert.match(source, /const roleModuleAccess/);
  assert.match(source, /management: \["dashboard", "task-intake", "schedule-dispatch", "execution", "materials", "material-station-check", "material-purchase", "system"\]/);
  assert.match(source, /"task-admin": \["task-intake", "material-purchase", "schedule-dispatch"\]/);
  assert.doesNotMatch(source, /management: \[[^\]]*"material-inbound"/);
  assert.doesNotMatch(source, /\bcollector: \[/);
  assert.doesNotMatch(source, /\bannotator: \[/);
  assert.doesNotMatch(source, /\breviewer: \[/);
  assert.match(source, /function accessibleModulesForRole/);
  assert.match(source, /return ids\.map\(\(id\) => modules\.find/);
  assert.match(source, /function ensureModuleForRole/);
  assert.match(source, /accessibleModulesForRole\(state\.roleId\)/);
  assert.match(source, /function renderRoleJourney/);
  assert.match(source, /function isVnTabletopProject/);
  assert.match(source, /renderRoleJourney\(ctx\)/);
  assert.match(source, /renderJourneyLibrary\(ctx\)/);
  assert.match(source, /vnTabletop \? "" : `<small>\$\{role\.doneWhen\}<\/small>`/);
  assert.match(source, /if \(isVnTabletopProject\(ctx\)\) return "";/);
  const renderShell = source.slice(source.indexOf("function render()"), source.indexOf("function renderSidebar()"));
  assert.match(renderShell, /renderRoleJourney/);
  assert.match(renderShell, /renderActivityLog/);
  assert.doesNotMatch(source, /<summary>当前角色流程<\/summary>\s*\$\{renderRoleJourney\(\)\}/);
  assert.match(source, /data-action="select-module"/);
  assert.match(source, /data-action="jump"/);
  assert.match(source, /data-role="ops-lead"/);
  assert.doesNotMatch(source, /data-role="collector"/);
  assert.doesNotMatch(source, /data-role="reviewer"/);
  assert.match(source, /target\.dataset\.role/);
  assert.match(source, /closest\("button\[data-action\]"\)/);
  assert.doesNotMatch(source, /closest\("\[data-action\]"\)/);
  assert.doesNotMatch(source, /function renderCollectorPage/);
});

test("primary navigation stays visually compact", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  const sidebarSource = source.slice(source.indexOf("function renderSidebar()"), source.indexOf("function renderHeader"));
  const headerSource = source.slice(source.indexOf("function renderHeader"), source.indexOf("function renderRoleJourney"));

  assert.doesNotMatch(source, /summary: "一眼看/);
  assert.doesNotMatch(source, /module\.summary/);
  assert.doesNotMatch(sidebarSource, /<small>\$\{module\./);
  assert.doesNotMatch(headerSource, /<p>\$\{module\./);
  assert.doesNotMatch(source, /已隐藏 \$\{hiddenCount\}/);
  assert.doesNotMatch(styles, /sidebar-hint/);
  assert.match(styles, /\.app-shell \{[\s\S]*height: 100vh;[\s\S]*overflow: hidden;/);
  assert.match(styles, /main \{[\s\S]*overflow-y: auto;/);
  assert.match(source, /composingInputKey/);
  assert.match(source, /function isComposingDraftInput/);
  assert.match(source, /compositionstart/);
  assert.match(source, /dispatchEvent\(new Event\("input"/);
});

test("role identity only changes through explicit role controls and handoff jumps", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");

  assert.match(source, /select-role-view/);
  assert.match(source, /state\.roleId = target\.value/);
  assert.match(source, /state\.moduleId = defaultModuleForRole\(\)/);
  assert.doesNotMatch(source, /data-action="select-role"/);
  assert.doesNotMatch(source, /role-chips/);
  assert.doesNotMatch(source, /function renderSuggestedRoles/);
  assert.doesNotMatch(source, /通常不在这个功能主操作/);
  assert.match(source, /function openRoleModule/);
  assert.match(source, /data-role="ops-lead"/);
  assert.doesNotMatch(source, /state\.roleId\s*=\s*"[^"]+"/);
  assert.doesNotMatch(source, /state\.roleId\s*=\s*'[^']+'/);
});

test("frontend renders role permissions as disabled guarded actions", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

  assert.match(source, /const actionPolicies/);
  assert.match(source, /function actionButton/);
  assert.match(source, /data-permission/);
  assert.match(source, /disabled aria-disabled="true"/);
  assert.match(source, /const adminRoleIds = \["management", "task-admin"\]/);
  assert.match(source, /const leadActionRoleIds = \["management", \.\.\.leadRoleIds\]/);
  assert.match(source, /confirmWorkOrder: \{ label: "确认执行工单", roles: leadActionRoleIds \}/);
  assert.match(source, /manageStations: \{ label: "管理工位和执行对象", roles: leadActionRoleIds \}/);
  assert.match(source, /confirmMaterialReceipt: \{ label: "确认工位物料", roles: leadActionRoleIds \}/);
  assert.match(source, /requestReplenishment: \{ label: "发起补料请求", roles: leadActionRoleIds \}/);
  assert.match(source, /updateStationExecution: \{ label: "更新工位执行", roles: leadActionRoleIds \}/);
  assert.match(source, /requestScheduleAdjustment: \{ label: "申请排期调整", roles: leadActionRoleIds \}/);
  assert.match(source, /manageProjectSettings: \{ label: "编辑项目设置", roles: \["management"\] \}/);
  assert.match(source, /claimCollectionTask: \{ label: "领取采集任务", roles: \[\] \}/);
  assert.match(source, /configureCollectionTask: \{ label: "配置采集任务", roles: \[\] \}/);
  assert.match(source, /startCollectionTask: \{ label: "开始采集任务", roles: \[\] \}/);
  assert.match(source, /submitCollection: \{ label: "提交采集数据", roles: \[\] \}/);
  assert.match(source, /submitAnnotation: \{ label: "提交标注", roles: \[\] \}/);
  assert.match(source, /reviewSubmission: \{ label: "通过或驳回提交", roles: \[\] \}/);
  assert.match(source, /submitMaterialInbound: \{ label: "提交拍照入库", roles: \["material"\] \}/);
  assert.match(source, /toggleMaterialAvailability: \{ label: "停用或恢复物料", roles: materialLedgerRoleIds \}/);
  assert.match(source, /function roleNames\(roleIds\)/);
  assert.match(source, /if \(!roleIds\.length\) return "已停用角色"/);
  assert.match(source, /if \(!target \|\| target\.disabled\) return/);
  assert.match(styles, /button:disabled/);
  assert.match(styles, /locked-action/);
});

test("ops lead stays scoped to published schedule and station execution", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const opsLead = roles.find((role) => role.id === "ops-lead");

  ["查看已发布排期", "单任务调整已下发排期", "确认工单", "确认工位物料", "更新工位执行状态", "发起补料请求", "上报现场问题"].forEach((ability) => {
    assert.ok(opsLead.can.includes(ability));
  });
  ["审核任务入池", "批量排期", "发布工单", "维护物料台账", "拍照入库", "提交标注", "最终通过或驳回质检"].forEach((forbidden) => {
    assert.ok(opsLead.cannot.includes(forbidden));
  });
  assert.match(source, /"ops-lead": leadModuleAccess/);
  assert.match(source, /const leadModuleAccess = \["schedule-dispatch", "execution"\]/);
  assert.match(source, /"annotation-review": \[\]/);
  assert.match(source, /function renderOpsLeadScheduleDispatch/);
  assert.match(source, /function renderOpsLeadScheduleEditor/);
  assert.match(source, /function openOpsScheduleEditor/);
  assert.match(source, /function dropOpsScheduleAssignment/);
  assert.match(source, /const opsScheduleRequestTabs/);
  assert.match(source, /function renderOpsTaskEditRequestPane/);
  assert.match(source, /action: "edit-ops-schedule"/);
  assert.match(source, /data-action="ops-schedule-station"/);
  assert.match(source, /data-action="ops-schedule-add-field"/);
  assert.match(source, /data-action="ops-schedule-request-tab"/);
  assert.match(source, /data-action="ops-task-edit-field"/);
  assert.match(source, /data-dropzone="ops-task-edit-video"/);
  assert.match(source, /任务内容编辑待确认/);
  assert.match(source, /调整排期待确认/);
  assert.match(source, /cc: materialChanged \? \["物料管理员"\] : \[\]/);
  assert.match(source, /提交任务内容编辑申请/);
  assert.match(source, /申请增加单个任务/);
  assert.match(source, /申请移除排期/);
  assert.match(source, /function renderOpsLeadExecutionWorkbench/);
  assert.match(source, /确认物料已接收/);
  assert.match(source, /发起补料请求/);
  assert.doesNotMatch(source, /ctx\.projectIssues/);
  assert.doesNotMatch(source, /team-lead/);
  assert.doesNotMatch(source, /supplier-lead/);
});

test("specialist collection, annotation, and review roles are retired from navigation", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

  ["collector", "annotator", "reviewer"].forEach((roleId) => {
    assert.equal(roles.some((role) => role.id === roleId), false);
  });
  assert.match(source, /execution: leadActionRoleIds/);
  assert.match(source, /submissions: \[\]/);
  assert.match(source, /"annotation-review": \[\]/);
  assert.doesNotMatch(source, /data-role="collector"/);
  assert.doesNotMatch(source, /data-role="reviewer"/);
  assert.match(source, /function renderCollectorTaskBoard/);
  assert.match(source, /function renderCollectorTaskCard/);
  assert.match(source, /collectionBacklogSamples/);
  assert.match(source, /data-action="collector-search"/);
  assert.match(source, /data-action="toggle-collector-available"/);
  assert.match(source, /data-action="set-collector-sort"/);
  assert.match(source, /action: "claim-collection-task"/);
  assert.match(source, /action: "configure-collection-task"/);
  assert.match(source, /action: "start-collection-task"/);
  assert.match(source, /action: "submit-collection-task"/);
  assert.match(styles, /collector-card-grid/);
  assert.match(styles, /collector-task-card/);
});

test("retired specialist roles cannot be selected as handoff targets", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

  assert.match(source, /function isCollectorReviewJump/);
  assert.match(source, /return false;/);
  assert.match(source, /if \(isCollectorReviewJump\(target\)\) \{/);
  assert.doesNotMatch(source, /data-role="collector"/);
  assert.doesNotMatch(source, /data-role="reviewer"/);
  assert.match(styles, /handoff-note/);
});

test("material center uses ledger, purchase requests, inbound photos, and conflict checks", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  const stationCellBlock = source.slice(source.indexOf("function renderMaterialStationInventoryCell"), source.indexOf("function renderMaterialStationFilters"));
  const stationFiltersBlock = source.slice(source.indexOf("function renderMaterialStationFilters"), source.indexOf("function renderMaterialStationCalendar"));
  const stationListRowBlock = source.slice(source.indexOf("function renderMaterialStationListRow"), source.indexOf("function renderMaterialStationList("));
  const materialLedgerRowBlock = source.slice(source.indexOf("function renderMaterialLedgerRow"), source.indexOf("function renderMaterialLedger("));
  const materialPurchaseBlock = source.slice(source.indexOf("function renderMaterialPurchaseRequests"), source.indexOf("function renderMaterialConflictPanel"));
  const selectedMaterialBlock = source.slice(source.indexOf("function renderSelectedMaterialCard"), source.indexOf("function materialStationDateOptions"));
  const neverPurchasedMaterial = materials.find((item) => item.id === "mat-vn-001");
  const replenishmentMaterial = materials.find((item) => item.id === "mat-vn-004");

  assert.match(source, /function renderMaterials/);
  assert.match(source, /\{ id: "materials", name: "物料台账" \}/);
  assert.match(source, /\{ id: "material-station-check", name: "每日物料盘点" \}/);
  assert.match(source, /\{ id: "material-purchase", name: "待采购需求" \}/);
  assert.match(source, /\{ id: "material-inbound", name: "拍照入库" \}/);
  assert.match(source, /单品物料台账/);
  assert.match(source, /待采购需求/);
  assert.match(source, /每日物料盘点/);
  assert.match(source, /function renderMaterialStationCheckPage/);
  assert.match(source, /function renderMaterialPurchasePage/);
  assert.match(source, /function materialStationDailyRows/);
  assert.match(source, /function materialStationInventoryRows/);
  assert.match(source, /function renderMaterialStationList/);
  assert.match(source, /function renderMaterialStationListRow/);
  assert.match(source, /function materialStationParsedMaterialItems/);
  assert.match(source, /function materialStationVirtualMaterial/);
  assert.match(source, /materialStationView: "station"/);
  assert.match(source, /materialStationStatusFilter: "all"/);
  assert.match(source, /materialStationSort: "status"/);
  assert.match(source, /data-action="material-station-date"/);
  assert.match(source, /data-action="material-station-view"/);
  assert.match(source, /data-action="material-station-filter"/);
  assert.match(source, /工位视图/);
  assert.match(source, /列表视图/);
  assert.match(source, /状态优先/);
  assert.match(source, /缺口优先/);
  assert.match(source, /对应工位/);
  assert.match(source, /物料未建档/);
  assert.match(source, /materialStationParsedMaterialItems\(excelRow\.materialList\)/);
  assert.match(source, /来自 final_2000_tasks_v2/);
  assert.doesNotMatch(stationCellBlock, /taskTitles/);
  assert.doesNotMatch(stationFiltersBlock, /状态 \/ 排序/);
  assert.doesNotMatch(stationListRowBlock, /row\.specification/);
  assert.doesNotMatch(materialLedgerRowBlock, /material\.specification/);
  assert.doesNotMatch(selectedMaterialBlock, /material\.specification/);
  assert.doesNotMatch(materialPurchaseBlock, /request\.specification/);
  assert.doesNotMatch(materialPurchaseBlock, /待确认规格/);
  assert.match(source, /material-ledger-scroll/);
  assert.match(source, /material-image-thumb/);
  assert.match(source, /materialPurchaseRequests/);
  assert.match(source, /createMaterialPurchaseRequest/);
  assert.match(source, /activeMaterialPurchaseRequests/);
  assert.match(source, /function purchaseLinkForRequest/);
  assert.match(source, /function renderPurchaseLinkAction/);
  assert.match(source, /use-purchase-request-for-inbound/);
  assert.match(source, /add-purchase-link/);
  assert.match(source, /mark-purchase-request-purchased/);
  assert.match(source, /添加购买链接/);
  assert.match(source, /去采购/);
  assert.match(source, /标为已采购/);
  assert.match(source, /已标为已采购/);
  assert.match(source, /拍照入库/);
  assert.match(source, /排期物料冲突/);
  assert.match(source, /入库记录/);
  assert.match(source, /materialStatusLabels/);
  assert.match(source, /need_purchase: "需购买"/);
  assert.match(source, /function materialHasPurchaseHistory/);
  assert.match(source, /function materialPurchaseUrl/);
  assert.match(source, /status === "待采购"/);
  assert.match(source, /request\.status = "已采购"/);
  assert.match(source, /row\.status === status/);
  assert.match(source, /needPurchaseCount/);
  assert.match(source, /bindingStatusLabels/);
  assert.match(source, /function materialLedgerRows/);
  assert.match(source, /function renderMaterialLedger/);
  assert.match(source, /function renderMaterialStatusStrip/);
  assert.match(source, /function renderMaterialInboundPage/);
  assert.match(source, /function renderMaterialInboundPanel/);
  assert.match(source, /function renderMaterialPurchaseRequests/);
  assert.match(source, /function renderMaterialConflictPanel/);
  assert.match(source, /material-ledger-drawer-layout/);
  assert.match(source, /material-detail-drawer/);
  assert.match(source, /function submitMaterialInbound/);
  assert.match(source, /function toggleMaterialAvailability/);
  assert.match(source, /materialTaskTitle\(material\)/);
  assert.match(source, /action: "submit-material-inbound"/);
  assert.match(source, /action: "toggle-material-availability"/);
  assert.match(selectedMaterialBlock, /status === "need_replenishment"/);
  assert.match(selectedMaterialBlock, /material-purchase-link/);
  assert.match(selectedMaterialBlock, /target="_blank" rel="noreferrer">购买链接/);
  assert.equal(neverPurchasedMaterial.availableQuantity, 0);
  assert.equal(neverPurchasedMaterial.latestInboundAt, "");
  assert.equal(neverPurchasedMaterial.stockQuantity, 0);
  assert.equal(replenishmentMaterial.availableQuantity, 0);
  assert.ok(replenishmentMaterial.stockQuantity > 0);
  assert.match(replenishmentMaterial.purchaseLink, /s\.taobao\.com\/search/);
  assert.match(source, /data-action="material-ledger-query"/);
  assert.match(source, /data-action="material-ledger-filter"/);
  assert.match(source, /materialInboundDuplicateCheck/);
  assert.match(source, /查重检验结果/);
  assert.match(source, /发现可能重复物料/);
  assert.match(source, /updateMaterialInboundDraft/);
  assert.match(source, /materialInboundComposing/);
  assert.match(source, /compositionstart/);
  assert.match(source, /compositionend/);
  assert.match(source, /event\.isComposing/);
  assert.match(source, /data-action="material-inbound-input"/);
  assert.match(source, /data-action="material-inbound-photo-input"/);
  assert.match(source, /data-dropzone="material-inbound-photo"/);
  assert.match(source, /capture="environment"/);
  assert.match(source, /上传照片或文件/);
  assert.match(source, /availableQuantity/);
  assert.match(source, /物料状态分布/);
  assert.match(source, /已绑定 \$\{row\.bindings\.length\} 个任务/);
  assert.match(source, /已有图片/);
  assert.doesNotMatch(source, /mock\/mockData\.mjs 的 materials/);
  assert.doesNotMatch(source, /mock 状态/);
  assert.doesNotMatch(source, /数量 state/);
  assert.doesNotMatch(source, /绑定 state/);
  assert.doesNotMatch(source, /mock status/);
  assert.match(source, /bindingVersion/);
  assert.match(source, /reviewStatus/);
  assert.match(source, /materialInboundRecords/);
  assert.match(source, /复用规则/);
  assert.doesNotMatch(source, /预算/);
  assert.doesNotMatch(source, /budget/);
  assert.doesNotMatch(source, /purchaseBacklogSamples/);
  assert.doesNotMatch(source, /purchasedMaterialSamples/);
  assert.match(source, /app\.addEventListener\("drop"/);
  assert.match(styles, /upload-dropzone/);
  assert.match(styles, /material-page/);
  assert.match(styles, /material-inbound-workspace/);
  assert.match(styles, /material-purchase-panel/);
  assert.match(styles, /material-purchase-item/);
  assert.match(styles, /selected-purchase-request/);
  assert.match(styles, /material-duplicate-check/);
  assert.match(styles, /material-photo-uploader/);
  assert.match(styles, /material-photo-button/);
  assert.match(styles, /material-ledger-drawer-layout/);
  assert.match(styles, /material-detail-drawer/);
  assert.match(styles, /material-ledger-scroll/);
  assert.match(styles, /material-image-thumb/);
  assert.match(styles, /material-station-grid/);
  assert.match(styles, /material-station-item/);
  assert.match(styles, /material-station-filter-grid/);
  assert.match(styles, /material-station-view-chips/);
  assert.match(styles, /material-station-list-table/);
  assert.match(styles, /material-station-list-scroll/);
  assert.match(styles, /position: sticky/);
  assert.match(styles, /material-status-strip/);
  assert.match(styles, /material-filter-grid/);
  assert.match(styles, /material-ledger-table/);
  assert.match(styles, /material-inbound-form/);
  assert.match(styles, /new-material-request/);
  assert.match(styles, /material-conflict-item/);
  assert.match(styles, /material-history-item/);
});

test("data submission upload code is retained but no longer assigned to a selectable role", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

  assert.match(source, /submitTaskVideoBatch: \{ label: "提交任务视频批次", roles: \[\] \}/);
  assert.match(source, /selectedSubmissionTaskId/);
  assert.match(source, /submissionFiles/);
  assert.match(source, /function renderSubmissionUploadWorkbench/);
  assert.match(source, /function renderSubmissionTaskOption/);
  assert.match(source, /function handleSubmissionVideoFiles/);
  assert.match(source, /function submitTaskVideoBatch/);
  assert.match(source, /function enqueueSubmissionReview/);
  assert.match(source, /function markTaskDispatchesSubmitted/);
  assert.match(source, /按项目-任务提交/);
  assert.match(source, /按项目和任务提交到质检/);
  assert.match(source, /data-action="select-submission-task"/);
  assert.match(source, /data-dropzone="submission-video"/);
  assert.match(source, /data-action="submission-video-input"/);
  assert.match(source, /accept="video\/\*,\.mp4,\.mov,\.mkv,\.m4v,\.avi,\.webm"/);
  assert.match(source, /action: "submit-task-video-batch"/);
  assert.match(source, /method: "本地视频拖拽"/);
  assert.match(source, /task\.status = "质检审核中"/);
  assert.match(source, /if \(zone\.dataset\.dropzone === "submission-video"\) handleSubmissionVideoFiles/);
  assert.match(styles, /submission-workspace/);
  assert.match(styles, /submission-task-item/);
  assert.match(styles, /submission-dropzone/);
  assert.match(styles, /submission-file-list/);
  assert.match(readme, /Dedicated collection, annotation and QC roles are no longer shown as separate back-office views/);
});

test("module copy keeps role-specific surfaces discoverable inside the system", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  ["采集提交与外部交付", "领取任务", "配置采集", "任务标注", "审核看板", "开始审核", "工位实时状态", "确认物料已接收", "发起补料请求", "单任务调整", "发布前检查", "保存计划", "任务包选择", "提前提单"].forEach((text) => {
    assert.match(source, new RegExp(text));
  });
  assert.match(source, /review-card-grid/);
  assert.match(source, /annotation-search/);
  assert.match(source, /toggle-review-favorite/);
  assert.match(source, /set-review-sort/);
});

test("ops execution station board is driven by published schedule assignments", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  const executionBlock = source.slice(source.indexOf("function renderOpsLeadExecutionWorkbench"), source.indexOf("function renderExecutionDispatchBoard"));

  assert.match(source, /executionDate: ""/);
  assert.match(source, /executionShift: "白班"/);
  assert.match(source, /selectedExecutionStation: ""/);
  assert.match(source, /stationExceptionConfirm: null/);
  assert.match(source, /stationReplenishmentDraft/);
  assert.match(source, /stationReplenishmentRecords/);
  assert.match(source, /vnExecutionMockIdleStations/);
  assert.match(source, /vnExecutionMockDisabledStations/);
  assert.match(source, /vnExecutionMockAddMaterialStations/);
  assert.match(source, /excelMockMaterialLinksForTask/);
  assert.match(source, /function executionStationSummaries/);
  assert.match(source, /function executionShiftTiming/);
  assert.match(source, /function formatExecutionRemainingHours/);
  assert.match(source, /function renderOpsExecutionCountdownIntro/);
  assert.match(source, /scheduleAssignmentsForPlan\(plan\)/);
  assert.match(source, /vnScheduleStations\(\)/);
  assert.match(source, /data-action="execution-date"/);
  assert.match(source, /data-action="execution-shift"/);
  assert.match(source, /距离当前班次结束还有/);
  assert.match(source, /当前班次倒计时/);
  assert.match(source, /需添加物料/);
  assert.match(source, /needsAdditionalTaskMaterial/);
  assert.match(source, /该工位在此班次需要增加任务，请点击下方按钮编辑任务排期，并立即通知物料管理员准备好新添加的物料/);
  assert.match(source, /data-action="select-execution-station"/);
  assert.match(source, /action: "open-station-exception-confirm"/);
  assert.match(source, /action: "submit-station-replenishment"/);
  assert.match(source, /action: "edit-station-schedule"/);
  assert.match(source, /确认标记工位异常/);
  assert.match(source, /现场执行补料/);
  assert.match(source, /编辑任务\/排期/);
  assert.doesNotMatch(executionBlock, /ops-execution-kpis/);
  assert.doesNotMatch(executionBlock, /renderOpsLeadWorkOrders/);
  assert.doesNotMatch(executionBlock, /今日工单/);
  assert.doesNotMatch(executionBlock, /model\.plan\?\.title/);
  assert.doesNotMatch(executionBlock, /暂无已发布排期/);
  assert.doesNotMatch(executionBlock, /需补物料/);
  ["status-collecting", "status-idle", "status-exception", "status-disabled", "status-replenishment", "ops-confirm-dialog", "ops-replenishment-form", "ops-execution-countdown-banner", "ops-add-material-callout", "ops-highlight-action"].forEach((selector) => {
    assert.match(styles, new RegExp(selector));
  });
});

test("vn schedule publishing uses saved calendar editor with blocking validation", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  const mockSource = readFileSync(new URL("../mock/mockData.mjs", import.meta.url), "utf8");
  const materialRole = roles.find((role) => role.id === "material");

  assert.match(source, /function renderVnScheduleDispatch/);
  assert.match(source, /function renderVnScheduleEditor/);
  assert.match(source, /function renderVnScheduleBulkEditor/);
  assert.match(source, /function renderVnScheduleCalendar/);
  assert.match(source, /function renderVnScheduleTaskRow/);
  assert.match(source, /function renderVnBulkTaskRow/);
  assert.match(source, /function buildBulkScheduleAssignments/);
  assert.match(source, /function applyBulkScheduleToDraft/);
  assert.match(source, /excelTaskPoolRows/);
  assert.match(source, /excelScheduleDemoTaskOverrides/);
  assert.match(source, /excelScheduleDemoMaterialLinks/);
  assert.match(source, /function vnScheduleMockAssignments/);
  assert.match(source, /function excelTaskToScheduleTask/);
  assert.match(source, /mock\/final_2000_tasks_v2\.xlsx/);
  assert.match(source, /excelScheduleTaskPrefix/);
  assert.match(source, /vnScheduleStationCount = 20/);
  assert.match(source, /vnScheduleMinTasksPerCell = 4/);
  assert.match(source, /vnScheduleMaxTasksPerCell = 8/);
  assert.match(source, /function vnScheduleStations/);
  assert.match(source, /function vnScheduleMockTaskCountForCell/);
  assert.match(source, /function renderScheduleConflictPanel/);
  assert.match(source, /function validateScheduleDraft/);
  assert.match(source, /function publishSchedulePlan/);
  assert.match(source, /scheduleAssignmentsForPlan/);
  assert.match(source, /scheduleShifts = \["白班", "夜班"\]/);
  assert.match(source, /currentEffectiveHours/);
  assert.match(source, /targetEffectiveHours/);
  assert.match(source, /目标有效小时进度/);
  assert.match(source, /已有有效小时 \/ 目标小时/);
  assert.match(source, /function renderCollectionHoursProgress/);
  assert.match(source, /实际 \/ 目标采集时长/);
  assert.match(source, /按离目标有效小时最近排序/);
  assert.match(source, /批量排入任务/);
  assert.match(source, /只展示可排期任务/);
  assert.match(source, /TASK_LIST_PAGE_SIZE = 20/);
  assert.match(source, /function renderListPagination/);
  assert.match(source, /data-action="set-list-page"/);
  assert.match(source, /全选当前页/);
  assert.match(source, /paginatedRows\(filteredTasks, bulkDraft\.page\)/);
  assert.match(source, /paginatedRows\(filteredVnScheduleBulkTasks\(ctx, bulkDraft\), bulkDraft\.page\)\.rows/);
  assert.doesNotMatch(source, /slice\(0, 80\)/);
  assert.match(source, /function bulkTaskStatus/);
  assert.match(source, /全部任务状态/);
  assert.match(source, /function bulkTaskMaterialText/);
  assert.match(source, /选择任务后会自动生成排入预览/);
  assert.match(source, /data-action="schedule-bulk-input"/);
  assert.match(source, /data-action="schedule-bulk-task-toggle"/);
  assert.match(source, /<small>\$\{escapeHtml\(task\.externalTaskId \|\| task\.id\)\}<\/small>/);
  assert.doesNotMatch(source, /物料：\$\{escapeHtml\(materialText\)\}/);
  assert.doesNotMatch(source, /已排 \$\{formatHours\(plannedHours\)\}h/);
  assert.match(source, /data-field="station"/);
  assert.match(source, /action: "apply-bulk-schedule"/);
  assert.doesNotMatch(source, /preview-bulk-schedule/);
  assert.doesNotMatch(source, /Excel 源表任务/);
  assert.match(source, /均匀分散/);
  assert.match(source, /日期 x 白\/夜班 x 工位/);
  assert.match(source, /当天应完成采集目标时长/);
  assert.match(source, /物料缺失/);
  assert.match(source, /物料冲突/);
  assert.match(source, /过度采集/);
  assert.match(source, /排期限制检测未通过/);
  assert.match(source, /savedRevision/);
  assert.match(source, /publishedRevision/);
  assert.match(source, /hasUnpublishedChanges/);
  assert.match(source, /schedulePublishStatus/);
  assert.match(source, /canPublishSchedulePlan/);
  assert.match(source, /action: "edit-schedule-plan"/);
  assert.match(source, /action: "save-schedule-plan"/);
  assert.match(source, /action: "publish-schedule-plan"/);
  assert.match(source, /action: "add-task-to-schedule"/);
  assert.match(source, /data-action="select-schedule-assignment"/);
  assert.match(source, /data-action="schedule-draft-input"/);
  assert.match(source, /data-action="schedule-assignment-hours"/);
  assert.match(source, /data-action="schedule-task-picker-query"/);
  assert.match(source, /scheduleTaskPickerPage: 1/);
  assert.match(source, /scheduleCancelConfirmPending/);
  assert.match(source, /function scheduleDraftHasUnsavedChanges/);
  assert.match(source, /function requestCancelScheduleEditor/);
  assert.match(source, /function markScheduleDraftChanged/);
  assert.match(source, /确认放弃未保存改动/);
  assert.match(source, /requestCancelScheduleEditor\(id\)/);
  assert.match(source, /data-action="remove-schedule-assignment"/);
  assert.match(source, /移出当前排期/);
  assert.match(source, /function removeScheduleAssignmentFromDraft/);
  assert.match(source, /action === "remove-schedule-assignment"/);
  assert.match(source, /data-schedule-assignment-id/);
  assert.match(source, /data-schedule-task-id/);
  assert.match(source, /data-schedule-drop="true"/);
  assert.match(source, /data-shift/);
  assert.match(source, /draggable="true"/);
  assert.match(source, /renderVnScheduleCalendar\(savedModel, ctx, \{ compact: true \}\)/);
  assert.match(source, /renderVnScheduleCalendar\(draft, ctx, \{ editable: true, compact: true \}\)/);
  assert.match(source, /vn-schedule-main-page/);
  assert.match(source, /日期 \/ 班次/);
  assert.match(source, /--shift-count: \$\{shifts\.length\}/);
  assert.match(source, /dropScheduledTask\(taskId, zone\.dataset\.station, zone\.dataset\.date, zone\.dataset\.shift, assignmentId\)/);
  assert.match(source, /ctx\.project\.id === "vn-tabletop"\) return renderVnScheduleDispatch\(ctx\)/);
  assert.match(mockSource, /scheduleAssignments/);
  assert.match(mockSource, /plannedEffectiveHours/);
  assert.doesNotMatch(mockSource, /assign-vn-missing-task-demo/);
  assert.doesNotMatch(mockSource, /excel-task-39999/);
  assert.match(mockSource, /assign-vn-unmatched-material-demo/);
  assert.match(mockSource, /assign-vn-blocked-material-demo/);
  assert.match(mockSource, /assign-vn-material-conflict-demo/);
  assert.match(mockSource, /assign-vn-over-collection-demo/);
  assert.match(mockSource, /excel-task-30001/);
  assert.match(mockSource, /excel-task-30005/);
  assert.doesNotMatch(mockSource, /task-vn-007/);
  assert.match(mockSource, /publishStatus: "有未发布修改"/);
  assert.match(mockSource, /shift: "白班"/);
  assert.match(mockSource, /shift: "夜班"/);
  assert.match(source, /materialDemandForPlan/);
  assert.match(source, /state\.schedulePlans/);
  assert.match(styles, /vn-schedule-page/);
  assert.match(styles, /vn-schedule-main-page/);
  assert.match(styles, /schedule-bulk-editor/);
  assert.match(styles, /schedule-bulk-grid/);
  assert.match(styles, /schedule-editor-calendar-layout/);
  assert.match(styles, /schedule-editor-layout/);
  assert.match(styles, /schedule-task-progress-list/);
  assert.match(styles, /list-pagination/);
  assert.match(styles, /task-list-search/);
  assert.match(styles, /effective-progress/);
  assert.match(styles, /shift-calendar-grid/);
  assert.match(styles, /shift-calendar-grid\.compact/);
  assert.match(styles, /\.vn-calendar-wrap \{[\s\S]*max-height: clamp\(420px, calc\(100vh - 300px\), 720px\);[\s\S]*overflow: auto;[\s\S]*overscroll-behavior: contain;/);
  assert.match(styles, /\.vn-schedule-main-page \.vn-calendar-wrap \{[\s\S]*max-height: clamp\(560px, calc\(100vh - 330px\), 760px\);/);
  assert.match(styles, /minmax\(276px, 1fr\)/);
  assert.match(styles, /schedule-calendar-cell/);
  assert.match(styles, /schedule-calendar-cell\.compact/);
  assert.match(styles, /\.shift-calendar-corner,\n\.shift-calendar-head \{[\s\S]*position: sticky;[\s\S]*top: 0;/);
  assert.match(styles, /repeat\(auto-fit, minmax\(120px, 1fr\)\)/);
  assert.match(styles, /repeat\(var\(--shift-count\), minmax\(0, 1fr\)\)/);
  assert.match(styles, /max-height: 180px/);
  assert.match(styles, /overflow-y: auto/);
  assert.match(styles, /min-height: 72px/);
  assert.match(styles, /schedule-assignment-card/);
  assert.match(styles, /schedule-assignment-card\.compact/);
  assert.match(styles, /collection-hours-progress/);
  assert.match(styles, /ops-schedule-editor-controls/);
  assert.match(styles, /ops-add-task-grid/);
  assert.match(styles, /ops-request-tabs/);
  assert.match(styles, /ops-task-edit-grid/);
  assert.match(styles, /-webkit-line-clamp: 2/);
  assert.match(styles, /schedule-conflict-panel/);
  assert.match(styles, /schedule-detail-panel/);
  assert.deepEqual(materialRole.can, ["拍照入库", "维护物料台账", "每日物料盘点", "处理待采购需求", "查看物料问题", "补充缺口处理结论"]);
  assert.ok(!materialRole.scope.includes("发布暂停解除"));
  assert.match(source, /"schedule-dispatch": \["management", "task-admin", \.\.\.leadRoleIds\]/);
  assert.match(source, /"material-purchase": purchaseRequestRoleIds/);
  assert.match(source, /managePurchaseRequest: \{ label: "处理待采购需求", roles: purchaseRequestRoleIds \}/);
  assert.match(source, /material: \["materials", "material-station-check", "material-purchase", "material-inbound"\]/);
  assert.match(source, /function renderScheduleDispatch/);
  assert.match(source, /function renderScheduleEditor/);
  assert.match(source, /function renderSchedulePlanTaskTable/);
  assert.match(source, /function renderMaterialGate/);
  assert.doesNotMatch(source, /恢复发布/);
});

test("task management module contains complete task operations center demo", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const mockSource = readFileSync(new URL("../mock/mockData.mjs", import.meta.url), "utf8");
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const userFacingSources = `${source}\n${mockSource}\n${readme}`;
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  const taskIntakeBlock = source.slice(source.indexOf("function renderTaskIntake"), source.indexOf("function renderTaskOpsBody"));
  const vnHomeBlock = source.slice(source.indexOf("function renderTaskManagementHome"), source.indexOf("function renderSingleTaskEntry"));

  assert.ok(existsSync(new URL("../mock/任务.xlsx", import.meta.url)));
  assert.ok(existsSync(new URL("../mock/final_2000_tasks_v2.xlsx", import.meta.url)));
  assert.ok(excelTaskPoolRows.length >= 2000);
  assert.ok(excelTaskPoolRows.some((row) => row.name === "打开面霜罐外盖" && row.materialList === "面霜×1"));
  assert.ok(taskWorkbookImportSheets.some((sheet) => sheet.name === "已分配A" && sheet.rows === 509));
  assert.ok(taskWorkbookImportSheets.some((sheet) => sheet.name === "任务总表" && sheet.type === "summary"));
  assert.equal(taskWorkbookImportRows.length, taskWorkbookImportSheets.filter((sheet) => sheet.type === "task").reduce((sum, sheet) => sum + sheet.rows, 0));
  assert.equal(taskWorkbookImportRows.filter((row) => row.sourceSheet === "已分配A").length, 509);
  assert.ok(taskWorkbookImportRows.some((row) => row.sourceSheet === "未分配B" && row.fieldStatus === "需确认字段映射"));
  assert.ok(taskWorkbookImportRows.some((row) => row.group === "material" && row.materialStatus === "待匹配"));
  assert.ok(taskImportBatches.length >= 3);
  assert.ok(taskCandidates.some((candidate) => candidate.duplicateRisk === "高"));
  assert.ok(taskCandidates.some((candidate) => candidate.validationErrors.length > 0));
  assert.ok(taskCandidates.some((candidate) => candidate.extractionStatus === "成功"));
  assert.ok(taskCandidates.some((candidate) => candidate.extractionStatus === "失败"));
  assert.ok(taskCandidates.some((candidate) => candidate.requiredFieldStatus === "缺失必要字段"));
  assert.ok(taskCandidates.some((candidate) => candidate.decisionBand === "需人工审核"));
  assert.ok(taskCandidates.some((candidate) => candidate.decisionBand === "不能做"));
  assert.ok(taskCandidates.some((candidate) => candidate.materialMatchStatus === "未匹配"));
  assert.ok(tasks.some((task) => task.collectionReadiness === "可采集"));
  assert.ok(tasks.some((task) => task.collectionReadiness === "不可采集"));
  assert.ok(taskDispatches.some((dispatch) => dispatch.status === "异常"));
  ["单个任务录入", "批量任务导入", "拖拽 Excel 文件到这里，或点击选择文件", "mock/final_2000_tasks_v2.xlsx", "正式任务台账", "清空筛选", "Sheet 识别", "部分需处理", "待人工匹配物料", "需人工确认", "疑似重复", "确认导入可导入任务", "导入日志", "成功导入", "仍要导入该任务", "拒绝导入该任务", "人工导入", "已拒绝导入", "任务 ID", "任务名称", "任务描述", "目标有效时长", "任务物料", "创建新物料", "提交物料需求", "需要入库时间", "任务所需数量", "库存数量", "物料 ID", "物料图片", "编辑任务", "任务状态", "完成状态", "已完成", "未完成", "未达目标时长", "已采集小时数", "已采集有效时长", "一级域", "二级域", "标记为不可用", "重新上传任务操作视频", "物料图片待补充", "SOP", "请填写任务 ID", "请填写任务名称", "请填写任务描述", "请选择已有物料或创建新物料需求", "请填写大于 0 的任务所需数量", "请填写大于 0 的目标有效时长"].forEach((label) => {
    assert.match(source, new RegExp(label));
  });
  assert.doesNotMatch(source, /mock\/任务\.xlsx/);
  assert.doesNotMatch(source, /批量导入必填：任务 ID、任务名称、任务描述、物料；目标有效时长默认 0\.5h/);
  assert.doesNotMatch(source, /required-field-note/);
  assert.doesNotMatch(source, /必填：任务 ID、任务名称、任务描述、已有物料或提交物料需求/);
  assert.doesNotMatch(source, /选填：SOP/);
  assert.doesNotMatch(source, /搜索选择已有物料；没有命中时创建物料需求/);
  assert.doesNotMatch(source, /请先补齐必填字段。/);
  assert.doesNotMatch(source, /target-effective-hours-field/);
  assert.doesNotMatch(source, /表头已锁定/);
  assert.match(source, /function batchRowTargetEffectiveHours/);
  assert.match(source, /function batchRowGroup/);
  assert.match(source, /function batchImportDecision/);
  assert.match(source, /function batchImportRowLabel/);
  assert.match(source, /function renderBatchImportDecisionAction/);
  assert.match(source, /function setBatchImportDecision/);
  assert.match(source, /importDecision: decision === "reject" \? "reject" : "force"/);
  assert.match(source, /const BATCH_IMPORT_EFFECTIVE_HOURS = 0\.5/);
  assert.match(source, /\$\{targetEffectiveHours\}h/);
  assert.match(source, /scheduleCalendarStationFilter/);
  assert.match(source, /scheduleCalendarShiftFilter/);
  assert.match(source, /function renderScheduleCalendarFilters/);
  assert.match(source, /function renderStationScheduleCalendar/);
  assert.match(source, /function activeScheduleCalendarStations/);
  assert.match(source, /data-action="schedule-calendar-filter"/);
  assert.match(source, /data-action="schedule-calendar-preset"/);
  assert.match(source, /station-schedule-stack/);
  assert.doesNotMatch(source, /前 4 工位/);
  assert.match(source, /function batchImportTaskPoolRow/);
  assert.match(source, /batchImportPage: 1/);
  assert.match(source, /const pageInfo = paginatedRows\(rows, state\.batchImportPage\)/);
  assert.match(source, /pageInfo\.rows\.map\(\(row\) => renderBatchPreviewRow\(row, selectedRow\?\.id\)\)/);
  assert.match(source, /renderListPagination\("batch-import", pageInfo, "任务明细"\)/);
  assert.match(source, /if \(list === "batch-import"\)/);
  assert.match(source, /batchImportLogs: \[\]/);
  assert.match(source, /function batchImportLogStats/);
  assert.match(source, /function addBatchImportLog/);
  assert.match(source, /function renderBatchImportLogs/);
  assert.match(source, /state\.taskManagementPage = "batch"/);
  assert.match(source, /state\.batchImportLogs = \[logEntry, \.\.\.state\.batchImportLogs\]\.slice\(0, 5\)/);
  assert.match(source, /renderBatchImportLogs\(\)/);
  assert.match(source, /if \(action === "confirm-batch-import"\) \{\n    addBatchImportLog\(\);/);
  assert.match(source, /data-action="return-batch-task-import"/);
  assert.match(source, /BATCH_TASK_EDIT_RETURN_MESSAGE/);
  assert.match(source, /保留导入文件和筛选/);
  assert.match(source, /function batchTaskEditDraftHasUnsavedChanges/);
  assert.match(source, /function discardBatchTaskEditDraft/);
  assert.match(source, /function returnFromBatchTaskImport/);
  assert.match(source, /action === "return-batch-task-import"/);
  assert.match(source, /discardBatchTaskEditDraft\(\);\n  state\.taskManagementPage = "home";/);
  assert.match(source, /batchImportRowOverrides/);
  assert.match(source, /batchImportTitle\(row\)/);
  assert.match(source, /batchImportDescription\(row\)/);
  assert.match(source, /batchImportMaterialStatus\(row\)/);
  assert.match(source, /function renderBatchTaskEditPanel/);
  assert.match(source, /function saveBatchTaskEdit/);
  assert.match(source, /function renderPreservingMainScroll/);
  assert.match(source, /function moveSelectedBatchImportRow/);
  assert.match(source, /function scrollSelectedBatchImportRowIntoView/);
  assert.match(source, /function focusBatchPreviewPanel/);
  assert.match(source, /preserveBatchImportScroll/);
  assert.match(source, /data-batch-preview-panel tabindex="0"/);
  assert.match(source, /app\.querySelector\("\.batch-import-workbench"\)/);
  assert.match(source, /input, textarea, select, \[contenteditable='true'\]/);
  assert.match(source, /data-batch-import-row-id/);
  assert.match(source, /showActions: false/);
  assert.match(source, /batchImportPreview/);
  assert.match(source, /data-action="batch-task-material-query"/);
  assert.match(source, /data-action="batch-task-material-selection"/);
  assert.match(source, /action === "open-batch-task-edit"/);
  assert.match(source, /action === "save-batch-task-edit"/);
  assert.match(source, /action === "set-batch-import-decision"/);
  assert.match(source, /action: "set-batch-import-decision"/);
  assert.doesNotMatch(source, /renderBatchGroupButton\("duration"/);
  assert.doesNotMatch(source, /batch-field-panel/);
  ["抽取预览", "工位日历", "批量排期", "上传 Excel", "刷新状态", "编辑状态"].forEach((label) => {
    assert.doesNotMatch(vnHomeBlock, new RegExp(label));
  });
  ["总览", "导入查重", "任务审核", "下发工单", "上传回传", "质检审核", "异常闭环"].forEach((label) => {
    assert.doesNotMatch(vnHomeBlock, new RegExp(label));
  });
  ["生成派工任务", "派工任务进度", "派工接收与工位执行", "当前项目没有派工任务"].forEach((label) => {
    assert.match(source, new RegExp(label));
  });
  ["来源：外部任务清单", "外部任务编号", "等待质检", "任务名称/编号"].forEach((label) => {
    assert.match(userFacingSources, new RegExp(label));
  });
  [
    "生成 dispatches",
    "dispatches 暂不生成",
    "已生成 dispatches",
    "批量派发动作",
    "QC 队列",
    "已入 QC 队列",
    "外部任务 ID",
    "任务 ID、批次",
    "SLAM 轨迹",
    "right_rgb",
    "WO-260520-001 暂停发布",
    "mat-vn-001 入库照片",
    "review-pico-001 抽样",
    "已执行 mock 操作",
    "今日待处理",
  ].forEach((label) => {
    assert.doesNotMatch(userFacingSources, new RegExp(label));
  });
  [
    "batch-import-workbench",
    "renderTaskManagementHome",
    "renderTaskPoolLedger",
    "renderTaskPoolLedgerRow",
    "renderTaskPoolDetail",
    "taskPoolFilteredRows",
    "setTaskPoolSort",
    "resetTaskPoolFilters",
    "renderSingleTaskEntry",
    "saveSingleTask",
    "renderBatchTaskImportPage",
    "renderBatchSheetCard",
    "batchSheetComputedStatus",
    "renderBatchPreviewRow",
    "batchImportFilteredRows",
    "batchImportGroupCounts",
    "renderTaskPoolSection",
    "renderTaskScheduleSection",
    "taskReadinessCheck",
    "simulateTaskImport",
    "confirmCandidateExtraction",
    "refreshTaskPoolReadiness",
    "batchScheduleReadyTasks",
    "moveScheduledTask",
    "dropScheduledTask",
    "decideCandidate",
    "releaseDispatches",
    "dispatchAssignment",
    "confirmWorkOrder",
    "claimCollectionTask",
    "bulkDispatchAction",
    "retryUploadVerify",
    "reopenReview",
  ].forEach((symbol) => assert.match(source, new RegExp(symbol)));
  assert.match(source, /function taskPoolMaterialReady/);
  assert.match(source, /function taskPoolEffectiveMetrics/);
  assert.match(source, /const explicitTarget = Number\.parseFloat\(row\.targetEffectiveHours\)/);
  assert.match(source, /function taskPoolCompletionStatus/);
  assert.match(source, /function taskPoolIncompleteReason/);
  assert.match(source, /function taskPoolDisplayStatus/);
  assert.match(source, /normalizeTaskCompletionStatus/);
  assert.match(source, /function renderTaskPoolMaterialPlaceholders/);
  assert.match(source, /function renderTaskEditPanel/);
  assert.match(source, /taskMaterialEditQuery/);
  assert.match(source, /function taskMaterialEditSelections/);
  assert.match(source, /function taskEditSelectionsFromRow/);
  assert.match(source, /materialSelections: taskEditSelectionsFromRow\(row\)/);
  assert.match(source, /function taskMaterialEditErrors/);
  assert.match(source, /function syncTaskEditMaterialLinks/);
  assert.match(source, /data-action="task-material-edit-query"/);
  assert.match(source, /action === "select-task-edit-material"/);
  assert.match(source, /action === "select-new-task-edit-material"/);
  assert.match(source, /action === "remove-task-edit-material-selection"/);
  assert.match(source, /data-action="task-edit-material-selection"/);
  assert.match(source, /任务台账编辑时选择已有物料/);
  assert.doesNotMatch(source, /当前物料：/);
  assert.match(source, /function handleTaskEditVideoFiles/);
  assert.match(source, /function markTaskPoolRowUnavailable/);
  assert.match(source, /taskPoolDemoOverrides/);
  assert.match(source, /materialList: "棉签盒×1（内含少量棉签）"/);
  assert.match(source, /materialList: "薯片罐×1"/);
  assert.match(source, /taskMaterialOverrides: structuredClone\(taskPoolDemoOverrides\)/);
  assert.match(source, /completed: rows\.filter\(\(row\) => taskPoolCompletionStatus\(row\) === "已完成"\)\.length/);
  assert.match(source, /belowTarget: rows\.filter\(\(row\) => taskPoolDisplayStatus\(row\) === "未达目标时长"\)\.length/);
  assert.match(source, /missingMaterial: rows\.filter\(\(row\) => !taskPoolMaterialReady\(row\)\)\.length/);
  assert.match(source, /metricCard\("已完成", counts\.completed/);
  assert.match(source, /metricCard\("未完成", counts\.pending/);
  assert.match(source, /metricCard\("未达目标时长", counts\.belowTarget/);
  assert.match(source, /metricCard\("缺物料", counts\.missingMaterial/);
  assert.match(source, /metricCard\("缺SOP", counts\.missingSop/);
  assert.doesNotMatch(source, /filteredCounts/);
  assert.match(source, /material-ready-dot/);
  assert.match(source, /物料 ready/);
  assert.doesNotMatch(source, /已自动匹配物料/);
  assert.doesNotMatch(source, /编辑任务物料/);
  assert.doesNotMatch(source, /标记复核/);
  assert.doesNotMatch(source, /<span class="\$\{badgeClass\(taskPoolMaterialList\(row\) \? "可用" : "待处理"\)\}">\$\{escapeHtml\(taskPoolMaterialStatus\(row\)\)\}<\/span>/);
  assert.match(source, /submissions: \[\]/);
  assert.match(source, /"annotation-review": \[\]/);
  assert.match(source, /任务管理员待审核/);
  assert.match(source, /任务管理员当前没有待审核候选任务/);
  assert.match(source, /action: "decide-candidate"/);
  assert.match(source, /action === "save-single-task"/);
  assert.match(source, /action === "set-task-management-page"/);
  assert.match(source, /data-action="task-pool-query"/);
  assert.match(source, /action === "set-task-pool-sort"/);
  assert.match(source, /taskPoolSortKey: "task"/);
  assert.match(source, /taskPoolStatusOptions/);
  assert.match(source, /taskPoolDisplayStatus\(row\)/);
  assert.doesNotMatch(source, /\{ value: "未采集", label: "未采集" \}/);
  assert.doesNotMatch(source, /\{ value: "已采集", label: "已采集" \}/);
  assert.match(source, /taskPoolPage: 1/);
  assert.match(source, /paginatedRows\(rows, state\.taskPoolPage\)/);
  assert.match(source, /renderListPagination\("task-pool", pageInfo, "正式任务"\)/);
  assert.match(source, /action === "set-list-page"/);
  assert.match(source, /if \(key === "task"\) return Number\.parseInt\(row\.id, 10\) \|\| row\.id/);
  assert.match(source, /class="task-pool-task-id"/);
  assert.match(source, /function moveSelectedTaskPoolRow/);
  assert.match(source, /function scrollSelectedTaskPoolRowIntoView/);
  assert.match(source, /document\.addEventListener\("keydown"/);
  assert.match(source, /"ArrowUp", "ArrowDown"/);
  assert.match(source, /metricCard\("全部任务", counts\.total, ""\)/);
  assert.match(source, /\$\{hint \? `<small>\$\{hint\}<\/small>` : ""\}/);
  assert.match(source, /action === "select-task-pool-row"/);
  assert.match(source, /data-task-pool-row-id/);
  assert.match(source, /action === "mark-task-unavailable"/);
  assert.match(source, /class="danger-action" data-action="mark-task-unavailable"/);
  assert.match(source, /data-action="task-edit-video-input"/);
  assert.match(source, /data-dropzone="task-edit-video"/);
  assert.match(source, /zone\.dataset\.dropzone === "task-edit-video"/);
  assert.match(source, /action === "reset-task-pool-filters"/);
  assert.match(source, /targetEffectiveHours: "0\.5"/);
  assert.match(source, /data-field="targetEffectiveHours"/);
  assert.match(source, /type="number" min="0\.1" step="0\.1"/);
  assert.match(source, /const targetEffectiveHours = Number\.parseFloat\(draft\.targetEffectiveHours\)/);
  assert.match(source, /targetEffectiveHours: Number\.isFinite\(targetEffectiveHours\) && targetEffectiveHours > 0/);
  assert.match(source, /const targetEffectiveHours = Math\.max\(0\.1, Number\.parseFloat\(draft\.targetEffectiveHours\)\)/);
  assert.match(source, /targetEffectiveHours,/);
  assert.match(source, /data-action="single-task-draft"/);
  assert.match(source, /materialSelections/);
  assert.match(source, /data-action="single-task-material-query"/);
  assert.match(source, /data-action="single-task-material-selection"/);
  assert.match(source, /const canShowResults = Boolean\(query\)/);
  assert.match(source, /selected-material-detail/);
  assert.match(source, /single-task-material-stack/);
  assert.match(source, /selected-material-image/);
  assert.match(source, /SINGLE_TASK_DRAFT_LEAVE_MESSAGE/);
  assert.match(source, /离开任务管理模块会保留草稿/);
  assert.match(source, /function singleTaskDraftHasContent/);
  assert.match(source, /function confirmLeaveSingleTaskDraft/);
  assert.match(source, /window\.addEventListener\("beforeunload"/);
  assert.match(source, /event\.returnValue = SINGLE_TASK_DRAFT_LEAVE_MESSAGE/);
  assert.match(source, /if \(action === "set-task-management-page"\) state\.taskManagementPage = target\.dataset\.page \|\| "home"/);
  assert.match(source, /data-field="quantity"/);
  assert.match(source, /requiredQuantity,/);
  assert.match(source, /action === "select-single-task-material"/);
  assert.match(source, /action === "select-new-single-task-material"/);
  assert.match(source, /action === "remove-single-task-material-selection"/);
  assert.match(source, /action === "set-batch-import-sheet"/);
  assert.match(source, /action === "set-batch-import-group"/);
  assert.doesNotMatch(source, /data-action="select-batch-import-row"/);
  assert.match(source, /action === "confirm-batch-import"/);
  assert.match(source, /data-dropzone="batch-task-import"/);
  assert.match(source, /zone\.dataset\.dropzone === "batch-task-import"/);
  assert.match(source, /singleTaskErrors/);
  assert.doesNotMatch(source, /singleTaskReadyToSave/);
  assert.match(source, /required-star/);
  assert.match(source, /action: "confirm-candidate-extraction"/);
  assert.match(source, /action: "batch-schedule-ready-tasks"/);
  assert.match(source, /data-action="move-scheduled-task"/);
  assert.match(source, /draggable="true"/);
  assert.match(source, /data-schedule-drop="true"/);
  assert.match(source, /data-schedule-task-id/);
  assert.match(source, /action: "release-dispatches"/);
  assert.match(source, /action: "confirm-work-order"/);
  assert.match(source, /data-role="ops-lead"/);
  assert.doesNotMatch(source, /data-role="collector"/);
  assert.match(source, /dispatch\.status = "已提交"/);
  assert.match(source, /action: "retry-upload-verify"/);
  assert.match(source, /action: "reopen-review"/);
  assert.match(source, /驳回并回流/);
  assert.match(source, /重开审核/);
  assert.match(styles, /task-ops-center/);
  assert.match(styles, /task-entry-grid/);
  assert.match(styles, /task-pool-standalone/);
  assert.match(styles, /task-pool-ledger-table/);
  assert.match(styles, /task-form-grid/);
  assert.match(styles, /required-star/);
  assert.match(styles, /field-error/);
  assert.match(styles, /material-search-picker/);
  assert.match(styles, /material-search-results/);
  assert.match(styles, /batch-import-layout/);
  assert.match(styles, /batch-import-dropzone/);
  assert.match(styles, /batch-preview-table/);
  assert.match(styles, /batch-import-log-panel/);
  assert.match(styles, /batch-import-log-entry dl/);
  assert.match(styles, /position: sticky/);
  assert.match(styles, /task-management-section/);
  assert.match(styles, /extraction-preview-table/);
  assert.match(styles, /task-pool-table/);
  assert.match(styles, /material-ready-dot/);
  assert.match(styles, /not-ready/);
  assert.match(styles, /task-pool-material-inline/);
  assert.match(styles, /task-pool-task-id/);
  assert.match(styles, /task-pool-ledger-summary \.metric-card/);
  assert.match(styles, /task-edit-panel/);
  assert.match(styles, /task-edit-video-dropzone/);
  assert.match(styles, /task-pool-effective-progress/);
  assert.match(styles, /task-video-placeholder/);
  assert.match(styles, /batch-task-detail-card/);
  assert.match(styles, /batch-task-edit-panel/);
  assert.match(styles, /batch-task-edit-panel \.selected-material-facts/);
  assert.match(styles, /white-space: normal/);
  assert.match(styles, /schedule-calendar-filters/);
  assert.match(styles, /schedule-filter-chips/);
  assert.match(styles, /shift-filter-chips/);
  assert.match(styles, /opacity: 0/);
  assert.match(styles, /station-schedule-stack/);
  assert.match(styles, /station-shift-calendar-grid/);
  assert.match(styles, /media-placeholder-grid/);
  assert.match(styles, /station-calendar-grid/);
  assert.match(styles, /calendar-drop-target/);
  assert.match(styles, /dragging-task/);
  assert.match(styles, /review-candidate-card/);
  assert.match(styles, /dispatch-row/);
});

test("task admin stays scoped to task-management responsibilities", () => {
  const source = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
  const taskAdmin = roles.find((role) => role.id === "task-admin");

  assert.equal(taskAdmin.entry, "任务管理");
  assert.ok(taskAdmin.scope.includes("任务物料需求"));
  assert.ok(taskAdmin.can.includes("处理待采购需求"));
  ["维护物料台账", "拍照入库", "现场采集执行", "提交采集数据", "通过质检批次", "标注任务"].forEach((forbidden) => {
    assert.ok(taskAdmin.cannot.includes(forbidden));
  });
  assert.match(source, /"task-admin": \["task-intake", "material-purchase", "schedule-dispatch"\]/);
  assert.match(source, /material: \["materials", "material-station-check", "material-purchase", "material-inbound"\]/);
  assert.match(source, /dashboard: \["management"\]/);
  assert.match(source, /execution: leadActionRoleIds/);
  assert.match(source, /materials: materialLedgerRoleIds/);
  assert.match(source, /"material-inbound": \["material"\]/);
  assert.match(source, /system: \["management"\]/);
  assert.doesNotMatch(source, /\{ id: "uploads", label: "上传回传"/);
  assert.doesNotMatch(source, /\{ id: "quality-review", label: "质检审核"/);
  assert.doesNotMatch(source, /material-bindings/);
  assert.doesNotMatch(source, /reviewMaterialBinding/);
  assert.doesNotMatch(source, /\["跟进现场", "execution"/);
});
