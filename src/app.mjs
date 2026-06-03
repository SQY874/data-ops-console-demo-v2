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
  materialAvailableQuantity,
  materialDemandForPlan,
  materialRisk,
  materialSummary,
  planReleaseSummary,
  projectIssues,
  projectProgress,
  taskMaterialReady,
} from "./domain.mjs";

const modules = [
  { id: "dashboard", name: "运营看板" },
  { id: "task-intake", name: "任务管理" },
  { id: "schedule-dispatch", name: "排期与发布" },
  { id: "execution", name: "现场执行" },
  { id: "materials", name: "物料台账" },
  { id: "material-station-check", name: "每日物料盘点" },
  { id: "material-purchase", name: "待采购需求" },
  { id: "material-inbound", name: "拍照入库" },
  { id: "submissions", name: "数据提交" },
  { id: "annotation-review", name: "标注与质检" },
  { id: "issues", name: "问题处理" },
  { id: "system", name: "团队与规则" },
];

const roleJourneys = {
  management: [
    ["看项目健康", "dashboard", "判断延期风险和产出缺口"],
    ["维护项目设置", "system", "调整有效时长目标、任务限制标准和发布门禁"],
    ["看风险来源", "dashboard", "确认责任角色和关闭结论"],
    ["查看执行计划", "schedule-dispatch", "查看排期、工单和待处理项"],
  ],
  "task-admin": [
    ["处理任务管理", "task-intake", "批量导入、任务池和工位排期"],
    ["处理待采购", "material-purchase", "为缺物料需求补购买链接或确认已采购"],
    ["安排排期", "schedule-dispatch", "按工位和日期批量排期"],
    ["处理任务异常", "task-intake", "补采、返工、暂停或关闭决策"],
  ],
  "ops-lead": [
    ["查看已发布排期", "schedule-dispatch", "按日期、班次和工位查看任务卡"],
    ["接收工单和物料", "execution", "确认工单、工位物料和现场风险"],
    ["组织现场执行", "execution", "跟踪每个工位当前任务、完成状态和现场报错"],
    ["上报现场问题", "execution", "缺料、设备或执行卡点回流给责任人"],
  ],
  material: [
    ["维护台账", "materials", "看单品物料、可用数量和运营状态"],
    ["每日物料盘点", "material-station-check", "按日期、班次和工位准备物料"],
    ["处理待采购", "material-purchase", "承接任务新增或导入产生的新物料需求"],
    ["拍照入库", "material-inbound", "上传照片、登记数量并刷新发布检查"],
    ["处理物料问题", "material-purchase", "缺口、待采购或入库异常回到问题池"],
  ],
};

const leadRoleIds = ["ops-lead"];
const adminRoleIds = ["management", "task-admin"];
const leadActionRoleIds = ["management", ...leadRoleIds];
const materialLedgerRoleIds = ["management", "material"];
const purchaseRequestRoleIds = ["management", "task-admin", "material"];
const issueActionRoleIds = ["management", "task-admin", ...leadRoleIds, "material"];
const leadModuleAccess = ["schedule-dispatch", "execution"];
const TASK_LIST_PAGE_SIZE = 20;
const SINGLE_TASK_DRAFT_LEAVE_MESSAGE = "单个任务录入草稿尚未保存，离开任务管理模块会保留草稿，但当前未提交。继续离开？";
const BATCH_TASK_EDIT_RETURN_MESSAGE = "当前批量导入任务编辑尚未保存，返回后会丢弃该编辑草稿，但保留导入文件和筛选。继续返回？";

const moduleRoleActions = {
  dashboard: ["management"],
  "task-intake": adminRoleIds,
  "schedule-dispatch": ["management", "task-admin", ...leadRoleIds],
  execution: leadActionRoleIds,
  materials: materialLedgerRoleIds,
  "material-station-check": materialLedgerRoleIds,
  "material-purchase": purchaseRequestRoleIds,
  "material-inbound": ["material"],
  submissions: [],
  "annotation-review": [],
  issues: issueActionRoleIds,
  system: ["management"],
};

const roleModuleAccess = {
  management: ["dashboard", "task-intake", "schedule-dispatch", "execution", "materials", "material-station-check", "material-purchase", "system"],
  "task-admin": ["task-intake", "material-purchase", "schedule-dispatch"],
  "ops-lead": leadModuleAccess,
  material: ["materials", "material-station-check", "material-purchase", "material-inbound"],
};

const taskOpsTabs = [
  { id: "overview", label: "总览", roles: adminRoleIds },
  { id: "pool", label: "任务池", roles: adminRoleIds },
  { id: "import", label: "导入查重", roles: adminRoleIds },
  { id: "task-review", label: "任务审核", roles: adminRoleIds },
  { id: "dispatch", label: "下发工单", roles: adminRoleIds },
  { id: "exceptions", label: "异常闭环", roles: adminRoleIds },
];

const reviewBacklogSamples = [
  { id: "review-vn-jar-cover", projectId: "vn-tabletop", title: "湿厕纸包开盖", scene: "家庭 · 卫生间", pendingAnnotation: 1, pendingReview: 643, annotationDone: 1019, annotationTotal: 1227, reviewDone: 375, reviewTotal: 1019 },
  { id: "review-vn-box", projectId: "vn-tabletop", title: "香皂蓝色纸盒取香皂", scene: "家庭 · 浴室", pendingAnnotation: 116, pendingReview: 436, annotationDone: 749, annotationTotal: 903, reviewDone: 313, reviewTotal: 749 },
  { id: "review-vn-chopsticks", projectId: "vn-tabletop", title: "筷子排列", scene: "家庭 · 餐桌", pendingAnnotation: 0, pendingReview: 367, annotationDone: 908, annotationTotal: 1110, reviewDone: 540, reviewTotal: 908 },
  { id: "review-vn-press", projectId: "vn-tabletop", title: "剃须泡沫瓶按压", scene: "家庭 · 洗漱台", pendingAnnotation: 136, pendingReview: 306, annotationDone: 571, annotationTotal: 903, reviewDone: 265, reviewTotal: 571 },
  { id: "review-vn-pot", projectId: "vn-tabletop", title: "锅盖盖炒锅", scene: "家庭 · 厨房", pendingAnnotation: 4, pendingReview: 281, annotationDone: 489, annotationTotal: 566, reviewDone: 206, reviewTotal: 489 },
  { id: "review-vn-bottle-cap", projectId: "vn-tabletop", title: "翻开酱油玻璃瓶的瓶盖", scene: "家庭 · 厨房", pendingAnnotation: 548, pendingReview: 219, annotationDone: 374, annotationTotal: 1574, reviewDone: 155, reviewTotal: 374 },
  { id: "review-vn-battery", projectId: "vn-tabletop", title: "散放电池排列", scene: "家庭 · 桌面", pendingAnnotation: 10, pendingReview: 212, annotationDone: 511, annotationTotal: 574, reviewDone: 299, reviewTotal: 511 },
  { id: "review-vn-cap-press", projectId: "vn-tabletop", title: "摩丝蓝色按压瓶按压", scene: "家庭 · 洗漱台", pendingAnnotation: 440, pendingReview: 209, annotationDone: 239, annotationTotal: 707, reviewDone: 30, reviewTotal: 239 },
  { id: "review-vn-paper-plate", projectId: "vn-tabletop", title: "一次性纸盘分类", scene: "家庭 · 厨房", pendingAnnotation: 153, pendingReview: 150, annotationDone: 306, annotationTotal: 658, reviewDone: 149, reviewTotal: 306 },
  { id: "review-vn-coffee", projectId: "vn-tabletop", title: "容器取速溶咖啡胶囊", scene: "家庭 · 台面", pendingAnnotation: 53, pendingReview: 143, annotationDone: 605, annotationTotal: 735, reviewDone: 462, reviewTotal: 605 },
];

const collectionBacklogSamples = [
  { id: "collect-vn-cup-sort", projectId: "vn-tabletop", title: "马克杯按颜色分类", scene: "家庭 · 桌面", quota: 120, done: 48, duration: "18 分钟", device: "iPhone 双机位", difficulty: "标准" },
  { id: "collect-vn-towel-fold", projectId: "vn-tabletop", title: "毛巾折叠放入收纳盒", scene: "家庭 · 卫生间", quota: 90, done: 12, duration: "15 分钟", device: "iPhone + 顶视相机", difficulty: "简单" },
  { id: "collect-vn-spoon-box", projectId: "vn-tabletop", title: "勺子放入餐具盒", scene: "家庭 · 厨房", quota: 160, done: 86, duration: "12 分钟", device: "iPhone 双机位", difficulty: "标准" },
  { id: "collect-vn-bottle-cap", projectId: "vn-tabletop", title: "瓶盖旋开再复位", scene: "家庭 · 台面", quota: 80, done: 9, duration: "20 分钟", device: "iPhone + 手部特写", difficulty: "较难" },
  { id: "collect-vn-plate-stack", projectId: "vn-tabletop", title: "纸盘堆叠整理", scene: "家庭 · 厨房", quota: 140, done: 104, duration: "10 分钟", device: "iPhone 双机位", difficulty: "简单" },
  { id: "collect-vn-box-open", projectId: "vn-tabletop", title: "纸盒开合取物", scene: "家庭 · 桌面", quota: 110, done: 37, duration: "16 分钟", device: "iPhone + 深度相机", difficulty: "标准" },
];

const materialPurchaseRequestSeeds = [
  {
    id: "mpr-vn-ceramic-bowl",
    projectId: "vn-tabletop",
    materialName: "浅口陶瓷碗",
    specification: "白色或浅色，无反光图案，口径约 12cm",
    requestedQuantity: 2,
    neededBy: "2026-05-23 10:00",
    taskIds: ["task-vn-import-021", "task-vn-import-044"],
    status: "待采购",
    source: "批量导入未匹配",
    owner: "物料管理员",
    createdBy: "任务管理员",
    linkedMaterialId: "",
    purchaseLink: "",
  },
  {
    id: "mpr-vn-storage-box",
    projectId: "vn-tabletop",
    materialName: "透明收纳盒",
    specification: "可反复开合，透明材质，尺寸满足手部抓取",
    requestedQuantity: 1,
    neededBy: "2026-05-24 14:00",
    taskIds: ["task-vn-005"],
    status: "待采购",
    source: "已绑定物料缺口",
    owner: "物料管理员",
    createdBy: "任务管理员",
    linkedMaterialId: "mat-vn-004",
    purchaseLink: "https://s.taobao.com/search?q=%E9%80%8F%E6%98%8E%E6%94%B6%E7%BA%B3%E7%9B%92",
  },
];

const actionPolicies = {
  approveTask: { label: "审核任务", roles: adminRoleIds },
  decideCandidate: { label: "审核候选任务", roles: adminRoleIds },
  submitTaskList: { label: "提交任务清单", roles: adminRoleIds },
  editSchedule: { label: "编辑排期", roles: adminRoleIds },
  requestScheduleAdjustment: { label: "申请排期调整", roles: leadActionRoleIds },
  publishWorkOrder: { label: "发布工单", roles: adminRoleIds },
  releaseDispatches: { label: "生成派工任务", roles: adminRoleIds },
  bulkDispatchAction: { label: "批量处理派工任务", roles: adminRoleIds },
  confirmWorkOrder: { label: "确认执行工单", roles: leadActionRoleIds },
  manageStations: { label: "管理工位和执行对象", roles: leadActionRoleIds },
  confirmMaterialReceipt: { label: "确认工位物料", roles: leadActionRoleIds },
  requestReplenishment: { label: "发起补料请求", roles: leadActionRoleIds },
  updateStationExecution: { label: "更新工位执行", roles: leadActionRoleIds },
  manageProjectSettings: { label: "编辑项目设置", roles: ["management"] },
  reportIssue: { label: "登记问题", roles: issueActionRoleIds },
  submitMaterialInbound: { label: "提交拍照入库", roles: ["material"] },
  toggleMaterialAvailability: { label: "停用或恢复物料", roles: materialLedgerRoleIds },
  managePurchaseRequest: { label: "处理待采购需求", roles: purchaseRequestRoleIds },
  claimCollectionTask: { label: "领取采集任务", roles: [] },
  configureCollectionTask: { label: "配置采集任务", roles: [] },
  startCollectionTask: { label: "开始采集任务", roles: [] },
  submitCollection: { label: "提交采集数据", roles: [] },
  submitTaskVideoBatch: { label: "提交任务视频批次", roles: [] },
  submitExternalBatch: { label: "登记外部交付", roles: [] },
  startAnnotation: { label: "开始标注", roles: [] },
  startReview: { label: "开始审核", roles: [] },
  submitAnnotation: { label: "提交标注", roles: [] },
  returnAnnotation: { label: "退回标注问题", roles: [] },
  reviewSubmission: { label: "通过或驳回提交", roles: [] },
  retryUploadVerify: { label: "重新校验上传", roles: [] },
  reopenReview: { label: "重开审核", roles: [] },
  routeIssue: { label: "推进问题", roles: issueActionRoleIds },
  notifyIssueOwner: { label: "发送问题提醒", roles: adminRoleIds },
  closeIssue: { label: "关闭问题", roles: adminRoleIds },
};

const issueStatusFlow = ["待分派", "处理中", "待补采/返工", "待复核", "已关闭"];
const issueSources = ["运营登记", "现场问题", "物料未就绪", "上传问题", "质检驳回", "标注退回"];
const issueSeverities = ["高", "中", "低"];
const issueOwners = ["任务管理员", "运营组长", "物料管理员", "研发/产品", "指定兜底人"];
const issueManagementCc = "运营管理层";

const lightweightIssueRoutes = {
  "现场执行问题": {
    source: "现场执行",
    owner: "运营组长",
    route: "小组长 / 运营",
    severity: "中",
    nextAction: "小组长先处理现场卡点；影响当天产出时再升级任务管理员。",
    dueAt: "2 小时内",
    hint: "工位、设备、现场环境、采集员执行受阻。",
  },
  "数据相关问题": {
    source: "结果回流/统计",
    owner: "研发/产品",
    route: "研发 / 产品",
    severity: "中",
    nextAction: "研发或产品确认数据回流、统计口径或文件识别问题。",
    dueAt: "今日内",
    hint: "回流失败、统计异常、文件识别或数据平台同步问题。",
  },
  "物料问题": {
    source: "物料准备",
    owner: "物料管理员",
    route: "物料/入库与绑定",
    severity: "高",
    nextAction: "物料管理员补拍照入库、可用状态、待采购处理或风险说明。",
    dueAt: "发布前",
    hint: "关键物料缺库存、不可用、未绑定或规格不符。",
  },
  "其他问题": {
    source: "运营登记",
    owner: "指定兜底人",
    route: "指定兜底人",
    severity: "低",
    nextAction: "由登记人指定兜底人确认是否升级或关闭。",
    dueAt: "今日内",
    hint: "暂不能归类的问题，先轻量登记并提醒责任人。",
  },
};

const lightweightIssueCategories = Object.keys(lightweightIssueRoutes);
const lightweightIssueOwnerOptions = ["运营组长", "物料管理员", "研发/产品", "任务管理员", "指定兜底人"];

const issueSourceTemplates = {
  运营登记: {
    source: "运营调度",
    type: "运营登记",
    severity: "中",
    owner: "任务管理员",
    summary: "运营登记待判断问题",
    impact: "影响范围待确认，先进入任务管理员排查。",
    evidence: "补充任务名称/编号、批次号、截图或现场说明。",
    nextAction: "任务管理员判断是补采、返工、暂停还是关闭。",
    dueAt: "今日内",
  },
  现场问题: {
    source: "现场执行",
    type: "现场问题",
    severity: "中",
    owner: "运营组长",
    summary: "现场采集卡点影响继续执行",
    impact: "影响当前工位、采集员或当天产出。",
    evidence: "填写工位/采集员、设备状态、现场照片或日志。",
    nextAction: "运营组长先排查设备和场景；仍影响产出时转任务管理员决策。",
    dueAt: "2 小时内",
  },
  物料未就绪: {
    source: "物料准备",
    type: "物料未就绪",
    severity: "高",
    owner: "物料管理员",
    summary: "物料缺口导致工单不能发布",
    impact: "影响发布前检查和工位排期。",
    evidence: "填写物料名称、规格、缺口数量、当前可用数量和入库照片。",
    nextAction: "物料管理员补拍照入库、可用状态或待采购处理；系统自动刷新发布前检查，任务管理员再发布。",
    dueAt: "发布前",
  },
  上传问题: {
    source: "数据提交",
    type: "上传问题",
    severity: "中",
    owner: "运营组长",
    summary: "提交批次链接或文件清单不可用",
    impact: "影响质检拉取数据和审核进度。",
    evidence: "填写批次号、网盘链接、提取码、文件数和缺失说明。",
    nextAction: "运营组长补链或重新提交，任务管理员复核后关闭。",
    dueAt: "半日内",
  },
  质检驳回: {
    source: "质检审核",
    type: "质检驳回",
    severity: "中",
    owner: "任务管理员",
    summary: "质检驳回需要补采或返工",
    impact: "影响批次通过率和项目交付进度。",
    evidence: "填写审核原因码、抽样样本、缺失文件或质量问题说明。",
    nextAction: "任务管理员判断补采、返工或暂停；责任人处理后提交复核。",
    dueAt: "今日内",
  },
  标注退回: {
    source: "标注工作台",
    type: "标注退回",
    severity: "低",
    owner: "任务管理员",
    summary: "标注不可继续，需要补数据或修正规范",
    impact: "影响标注队列继续推进。",
    evidence: "填写标注任务、不可标注片段、预处理错误或规范缺口。",
    nextAction: "任务管理员补齐数据、修正规范或退回采集端返工。",
    dueAt: "次日前",
  },
};

const initialUrlParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
const initialProjectId = projects.some((project) => project.id === initialUrlParams.get("project"))
  ? initialUrlParams.get("project")
  : "vn-tabletop";
const initialRoleId = roles.some((role) => role.id === initialUrlParams.get("role"))
  ? initialUrlParams.get("role")
  : "task-admin";
const initialModuleId = (() => {
  const requestedModuleId = initialUrlParams.get("module");
  const accessible = roleModuleAccess[initialRoleId] ?? [];
  return accessible.includes(requestedModuleId) ? requestedModuleId : accessible[0] ?? "dashboard";
})();

const taskPoolDemoOverrides = {
  "30003": {
    materialList: "棉签盒×1（内含少量棉签）",
    status: "物料未 ready",
    collectionStatus: "未完成",
  },
  "30008": {
    materialList: "薯片罐×1",
    status: "物料未 ready",
    collectionStatus: "未完成",
  },
};

function issueDraftFromTemplate(type = "运营登记") {
  const route = lightweightIssueRoutes[type];
  if (route) {
    return {
      relatedId: "manual",
      source: route.source,
      type,
      severity: route.severity,
      owner: route.owner,
      reporter: "任务管理员",
      assignee: route.owner,
      cc: "",
      summary: "",
      impact: route.hint,
      evidence: "",
      attachments: [],
      nextAction: route.nextAction,
      dueAt: route.dueAt,
      handledAt: "",
      processingNote: "",
    };
  }
  const template = issueSourceTemplates[type] ?? issueSourceTemplates["运营登记"];
  return {
    relatedId: "manual",
    source: template.source,
    type: issueSourceTemplates[type] ? template.type : type,
    severity: template.severity,
    owner: template.owner,
    reporter: "任务管理员",
    assignee: template.owner,
    cc: "",
    summary: issueSourceTemplates[type] ? template.summary : `${type}待处理`,
    impact: template.impact,
    evidence: template.evidence,
    attachments: [],
    nextAction: template.nextAction,
    dueAt: template.dueAt,
    handledAt: "",
    processingNote: "",
  };
}

const state = {
  projectId: initialProjectId,
  roleId: initialRoleId,
  moduleId: initialModuleId,
  projectSettings: structuredClone(projectSettings),
  systemSettingsDrafts: {},
  systemAuditVisible: false,
  materials: structuredClone(materials),
  schedulePlans: structuredClone(schedulePlans),
  issues: structuredClone(issues),
  submissions: structuredClone(submissions),
  reviews: structuredClone(reviews),
  workOrders: structuredClone(workOrders),
  annotationJobs: structuredClone(annotationJobs),
  taskImportBatches: structuredClone(taskImportBatches),
  taskCandidates: structuredClone(taskCandidates),
  taskDispatches: structuredClone(taskDispatches),
  taskOpsTab: "overview",
  taskManagementPage: "home",
  taskPoolQuery: "",
  taskPoolStatusFilter: "all",
  taskPoolStationFilter: "all",
  taskPoolMaterialFilter: "all",
  taskPoolSopFilter: "all",
  taskPoolSortKey: "task",
  taskPoolSortDir: "asc",
  taskPoolPage: 1,
  scheduleTaskPickerQuery: "",
  scheduleTaskPickerPage: 1,
  selectedTaskPoolRowId: "30001",
  batchImportSheet: "已分配A",
  batchImportGroup: "all",
  batchImportPage: 1,
  selectedBatchImportRowId: "vn-import-000001",
  batchImportRowOverrides: {},
  batchImportLogs: [],
  batchTaskEditDraft: batchTaskEditDraftDefaults(),
  batchTaskMaterialQuery: "",
  batchTaskEditSubmitted: false,
  taskImportFileName: "",
  singleTaskDraft: {
    id: "",
    title: "",
    description: "",
    targetEffectiveHours: "0.5",
    materialSelections: [],
    sop: "",
  },
  singleTaskMaterialQuery: "",
  singleTaskSubmitted: false,
  taskMaterialEditDraft: taskEditDraftDefaults(),
  taskMaterialEditQuery: "",
  taskMaterialOverrides: structuredClone(taskPoolDemoOverrides),
  editingTaskId: "",
  taskStatusDrafts: {},
  annotationSearch: "",
  annotationOnlyActive: true,
  annotationSort: "recommend",
  annotationMode: "all",
  favoriteReviewCards: [],
  reviewRejectDrafts: {},
  collectorSearch: "",
  collectorOnlyAvailable: true,
  collectorSort: "recommend",
  claimedCollectionTasks: [],
  configuredCollectionTasks: [],
  startedCollectionTasks: [],
  issueDraft: issueDraftFromTemplate(),
  selectedBoardIssueId: "",
  selectedSubmittedIssueId: "",
  selectedExecutionDispatchId: "",
  executionDate: "",
  executionShift: "白班",
  selectedExecutionStation: "",
  stationExceptionConfirm: null,
  stationExceptionRecords: {
    "2026-05-22__白班__工位 03": {
      station: "工位 03",
      date: "2026-05-22",
      shift: "白班",
      at: "演示数据",
    },
  },
  stationReplenishmentDraft: {
    key: "",
    station: "",
    date: "",
    shift: "",
    query: "",
    note: "",
    materialSelections: [],
    submitted: false,
  },
  stationReplenishmentRecords: {
    "2026-05-22__白班__工位 05": {
      station: "工位 05",
      date: "2026-05-22",
      shift: "白班",
      materialNames: ["蓝色按压瓶", "浅色小方巾"],
      at: "演示数据",
    },
  },
  materialReceiptStatus: {},
  stationExecutionNotes: {},
  selectedMaterialId: "mat-vn-001",
  materialLedgerQuery: "",
  materialLedgerStatusFilter: "all",
  materialLedgerOwnerFilter: "all",
  materialLedgerBindingFilter: "all",
  materialStationDate: "",
  materialStationView: "station",
  materialStationStatusFilter: "all",
  materialStationSort: "status",
  materialPurchaseRequests: structuredClone(materialPurchaseRequestSeeds),
  materialInboundDraft: {
    materialName: "",
    inboundQuantity: "",
    remark: "",
    purchaseRequestId: "",
  },
  materialInboundComposing: false,
  composingInputKey: "",
  materialInboundPhotos: [],
  materialInboundRecords: materials
    .filter((material) => material.latestInboundAt)
    .map((material) => ({
      id: `inbound-${material.id}`,
      projectId: material.projectId,
      materialId: material.id,
      materialName: material.name,
      inboundQuantity: material.availableQuantity ?? material.stockQuantity ?? 0,
      photoUrls: material.latestPhotoUrl ? [material.latestPhotoUrl] : [],
      remark: material.remark ?? "",
      submittedBy: material.owner,
      submittedAt: material.latestInboundAt,
    })),
  selectedSubmissionTaskId: "",
  submissionFiles: {},
  editingScheduleId: "",
  scheduleDraft: null,
  scheduleBulkDraft: null,
  scheduleCancelConfirmPending: false,
  scheduleCalendarStationFilter: ["工位 01", "工位 02", "工位 03", "工位 04"],
  scheduleCalendarShiftFilter: ["白班", "夜班"],
  selectedScheduleAssignmentId: "",
  scheduleConflictReport: null,
  opsScheduleEditPlanId: "",
  opsScheduleEditStation: "",
  opsScheduleEditDraft: null,
  opsScheduleAddTaskId: "",
  opsScheduleAddDate: "",
  opsScheduleAddShift: "白班",
  opsScheduleRequestTab: "task-edit",
  opsScheduleTaskEditDraft: null,
  fastWeekProjects: [],
  activityLog: ["已载入演示数据。"],
};

let schedulePointerDrag = null;
let suppressScheduleDragClickUntil = 0;

const app = document.querySelector("#app");

function currentProject() {
  return projects.find((project) => project.id === state.projectId) ?? projects[0];
}

function currentProjectSettings(projectId = state.projectId) {
  return state.projectSettings.find((settings) => settings.projectId === projectId)
    ?? state.projectSettings[0];
}

function currentModule() {
  return modules.find((module) => module.id === state.moduleId) ?? modules[0];
}

function currentRole() {
  return roles.find((role) => role.id === state.roleId) ?? roles[0];
}

function moduleDisplayName(module, roleId = state.roleId) {
  if (roleId === "ops-lead" && module.id === "schedule-dispatch") return "已发布排期";
  return module.name;
}

function isVnTabletopProject(ctx = projectContext()) {
  return ctx.project.id === "vn-tabletop";
}

const excelScheduleTaskPrefix = "excel-task-";
const vnScheduleStationCount = 20;
const vnScheduleMinTasksPerCell = 4;
const vnScheduleMaxTasksPerCell = 8;
const vnExecutionMockCurrentDate = "2026-05-22";
const vnExecutionMockCurrentShift = "白班";
const vnExecutionMockIdleStations = new Set(["工位 19"]);
const vnExecutionMockDisabledStations = new Set(["工位 20"]);
const vnExecutionMockAddMaterialStations = new Set(["工位 02"]);
const executionShiftEndHours = {
  白班: 18,
  夜班: 6,
};
const excelScheduleDemoTaskOverrides = {
  "30001": {
    materialMatchStatus: "未匹配",
    collectionReadiness: "不可采集",
    readinessReason: "来自 mock/final_2000_tasks_v2.xlsx；排期错误演示：尚未完成物料匹配。",
  },
};
const excelScheduleDemoMaterialLinks = {
  "30002": [{ materialId: "mat-vn-001", quantityPer100: 24, lossFactor: 1.05 }],
  "30003": [{ materialId: "mat-vn-002", quantityPer100: 120, lossFactor: 1.1 }],
};

function excelTaskRowByTaskId(taskId) {
  if (!String(taskId).startsWith(excelScheduleTaskPrefix)) return null;
  const rowId = String(taskId).slice(excelScheduleTaskPrefix.length);
  return excelTaskPoolRows.find((row) => row.id === rowId) ?? null;
}

function excelTaskRowIndex(rowId) {
  return Math.max(0, excelTaskPoolRows.findIndex((row) => row.id === rowId));
}

function excelTaskStation(row, index = excelTaskRowIndex(row.id)) {
  const match = row.workstation?.match(/(\d+)$/);
  const stationNumber = match ? ((Number.parseInt(match[1], 10) - 1) % vnScheduleStationCount) + 1 : (index % vnScheduleStationCount) + 1;
  return `工位 ${String(stationNumber).padStart(2, "0")}`;
}

function excelTaskEffectiveHours(row) {
  const index = excelTaskRowIndex(row.id);
  const plannedSeed = 0.5 + (index % 4) * 0.25;
  const currentEffectiveHours = Math.round((2.4 + (index % 7) * 0.55) * 10) / 10;
  const targetEffectiveHours = Math.round((currentEffectiveHours + plannedSeed + 1.8 + (index % 3) * 0.5) * 10) / 10;
  return { currentEffectiveHours, targetEffectiveHours };
}

function excelTaskToScheduleTask(row) {
  const index = excelTaskRowIndex(row.id);
  const { currentEffectiveHours, targetEffectiveHours } = excelTaskEffectiveHours(row);
  const overrides = excelScheduleDemoTaskOverrides[row.id] ?? {};
  const materialList = taskPoolMaterialList(row);
  const taskStatus = taskPoolTaskStatus(row);
  return {
    id: `${excelScheduleTaskPrefix}${row.id}`,
    externalTaskId: row.id,
    projectId: "vn-tabletop",
    title: taskPoolTaskName(row),
    sceneL1: "家庭",
    sceneL2: materialList?.split(/[×x*]/)[0] || "桌面",
    action: taskPoolTaskName(row),
    requiredQuota: 40 + (index % 6) * 8,
    status: taskStatus === "不可用" ? "不可用" : "已排期",
    source: "Excel任务池",
    constraintStatus: "通过",
    constraintScore: 88,
    decisionBand: "能做",
    materialMatchStatus: materialList ? "已匹配" : "未匹配",
    materialList,
    collectionStatus: taskPoolCollectionStatus(row),
    collectionReadiness: taskStatus === "不可用" ? "不可采集" : "可采集",
    readinessReason: taskStatus === "不可用" ? "任务已标记不可用" : `来自 mock/final_2000_tasks_v2.xlsx · ${materialList || "待补物料"}`,
    currentEffectiveHours,
    targetEffectiveHours,
    assignedStation: excelTaskStation(row, index),
    scheduledDate: row.collectedAt || "2026-05-22",
    isVirtualExcelTask: true,
    ...overrides,
  };
}

function taskById(taskId) {
  return tasks.find((task) => task.id === taskId) ?? (excelTaskRowByTaskId(taskId) ? excelTaskToScheduleTask(excelTaskRowByTaskId(taskId)) : null);
}

function taskTitle(taskId) {
  return taskById(taskId)?.title ?? taskId;
}

function excelMockMaterialLinksForTask(row, taskId) {
  const index = excelTaskRowIndex(row.id);
  const readyMaterialPairs = [
    ["mat-vn-002", "mat-vn-003"],
    ["mat-vn-003", "mat-vn-005"],
    ["mat-vn-005", "mat-vn-002"],
    ["mat-vn-002", "mat-vn-005"],
  ];
  const materialIds = readyMaterialPairs[index % readyMaterialPairs.length];
  return materialIds.map((materialId, materialIndex) => ({
    materialId,
    requiredQuantity: materialIndex + 1,
    quantityPer100: 18 + ((index + materialIndex) % 4) * 6,
    lossFactor: materialIndex ? 1.15 : 1.05,
  })).concat(index % 9 === 0 ? [{
    materialId: "mat-vn-003",
    requiredQuantity: 2,
    quantityPer100: 30,
    lossFactor: 1.2,
  }] : []);
}

function taskMaterialLinksForTask(taskId) {
  const links = taskMaterialLinks.filter((link) => link.taskId === taskId);
  if (links.length) return links;
  const row = excelTaskRowByTaskId(taskId);
  if (!row) return [];
  return (excelScheduleDemoMaterialLinks[row.id] ?? excelMockMaterialLinksForTask(row, taskId))
    .map((link, index) => ({
      id: `bind-${taskId}-${index + 1}`,
      taskId,
      requiredQuantity: link.requiredQuantity ?? 1,
      isRequired: true,
      bindingVersion: 1,
      reviewStatus: "approved",
      ...link,
    }));
}

function projectTaskMaterialLinks(projectId = state.projectId) {
  const projectTaskIds = new Set([
    ...tasks.filter((task) => task.projectId === projectId).map((task) => task.id),
    ...excelTaskPoolRows.slice(0, 12).map((row) => `${excelScheduleTaskPrefix}${row.id}`),
  ]);
  return taskMaterialLinks.filter((link) => projectTaskIds.has(link.taskId));
}

function accessibleModuleIds(roleId = state.roleId) {
  return roleModuleAccess[roleId] ?? roleJourneys[roleId]?.map(([, moduleId]) => moduleId) ?? ["dashboard"];
}

function accessibleModulesForRole(roleId = state.roleId) {
  const ids = accessibleModuleIds(roleId);
  return ids.map((id) => modules.find((module) => module.id === id)).filter(Boolean);
}

function accessibleTaskOpsTabs(roleId = state.roleId) {
  return taskOpsTabs.filter((tab) => tab.roles.includes(roleId));
}

function canAccessTaskOpsTab(tabId, roleId = state.roleId) {
  return accessibleTaskOpsTabs(roleId).some((tab) => tab.id === tabId);
}

const taskOpsStageOwners = {
  import: "task-admin",
  "task-review": "task-admin",
  pool: "task-admin",
  dispatch: "task-admin",
  exceptions: "task-admin",
};

function roleName(roleId) {
  return roles.find((role) => role.id === roleId)?.name ?? roleId;
}

function taskOpsJumpAttrs(tabId, preferredRoleId = taskOpsStageOwners[tabId] ?? state.roleId) {
  const targetRoleId = canAccessTaskOpsTab(tabId) ? state.roleId : preferredRoleId;
  return [
    'data-action="jump"',
    'data-module="task-intake"',
    `data-task-tab="${escapeAttr(tabId)}"`,
    targetRoleId !== state.roleId ? `data-role="${escapeAttr(targetRoleId)}"` : "",
  ].filter(Boolean).join(" ");
}

function moduleJumpAttrs(moduleId, preferredRoleId = state.roleId) {
  const targetRoleId = canAccessModule(moduleId) ? state.roleId : preferredRoleId;
  return [
    'data-action="jump"',
    `data-module="${escapeAttr(moduleId)}"`,
    targetRoleId !== state.roleId ? `data-role="${escapeAttr(targetRoleId)}"` : "",
  ].filter(Boolean).join(" ");
}

function isCollectorReviewJump(target) {
  return false;
}

function taskOpsStageHint(tabId) {
  const owner = taskOpsStageOwners[tabId];
  return owner && owner !== state.roleId && !canAccessTaskOpsTab(tabId)
    ? `交接给${roleName(owner)}`
    : "当前角色处理";
}

function ensureTaskOpsTabForRole() {
  if (!canAccessTaskOpsTab(state.taskOpsTab)) {
    state.taskOpsTab = accessibleTaskOpsTabs()[0]?.id ?? "overview";
  }
}

function canAccessModule(moduleId, roleId = state.roleId) {
  return accessibleModuleIds(roleId).includes(moduleId);
}

function defaultModuleForRole(roleId = state.roleId) {
  const firstJourneyModule = roleJourneys[roleId]?.find(([, moduleId]) => canAccessModule(moduleId, roleId))?.[1];
  return firstJourneyModule ?? accessibleModuleIds(roleId)[0] ?? "dashboard";
}

function ensureModuleForRole() {
  if (!canAccessModule(state.moduleId)) {
    state.moduleId = defaultModuleForRole();
  }
}

function roleNames(roleIds) {
  if (!roleIds.length) return "已停用角色";
  return roleIds.map((roleId) => roles.find((role) => role.id === roleId)?.name ?? roleId).join("、");
}

function canUseAction(permissionId) {
  const policy = actionPolicies[permissionId];
  return !policy || policy.roles.includes(state.roleId);
}

function permissionDeniedMessage(permissionId) {
  const policy = actionPolicies[permissionId];
  if (!policy) return "";
  return `${policy.label}需要 ${roleNames(policy.roles)} 权限。`;
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function selectOptions(options, selectedValue) {
  return options.map(({ value, label }) => `
    <option value="${escapeAttr(value)}" ${value === selectedValue ? "selected" : ""}>${escapeHtml(label)}</option>
  `).join("");
}

function dataAttrs(attrs = {}) {
  return Object.entries(attrs)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `data-${key}="${escapeAttr(value)}"`)
    .join(" ");
}

function actionButton({ label, action, permission, className = "", attrs = {}, disabledReason = "" }) {
  const allowed = !permission || canUseAction(permission);
  const disabled = !allowed || Boolean(disabledReason);
  const classes = [className, permission ? "guarded-action" : "", allowed ? "" : "locked-action"].filter(Boolean).join(" ");
  const disabledTitle = disabledReason || permissionDeniedMessage(permission);
  const disabledAttrs = disabled ? ` disabled aria-disabled="true" title="${escapeAttr(disabledTitle)}"` : "";
  const permissionAttr = permission ? ` data-permission="${escapeAttr(permission)}"` : "";
  const extraAttrs = dataAttrs(attrs);
  const actionReason = disabled && disabledTitle && currentProject().id !== "vn-tabletop"
    ? `<small class="action-reason">${escapeHtml(disabledTitle)}</small>`
    : "";
  return `<button class="${classes}" data-action="${escapeAttr(action)}"${permissionAttr}${extraAttrs ? ` ${extraAttrs}` : ""}${disabledAttrs}>${label}</button>${actionReason}`;
}

function clampListPage(page, total, pageSize = TASK_LIST_PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  return Math.max(1, Math.min(pageCount, Number.parseInt(page, 10) || 1));
}

function paginatedRows(rows, page, pageSize = TASK_LIST_PAGE_SIZE) {
  const currentPage = clampListPage(page, rows.length, pageSize);
  const start = (currentPage - 1) * pageSize;
  return {
    rows: rows.slice(start, start + pageSize),
    page: currentPage,
    pageCount: Math.max(1, Math.ceil(rows.length / pageSize)),
    start,
    end: Math.min(start + pageSize, rows.length),
    total: rows.length,
  };
}

function renderListPagination(list, pageInfo, label) {
  if (!pageInfo.total) return `<div class="list-pagination empty"><span>${escapeHtml(label)} 0 条</span></div>`;
  const previousDisabled = pageInfo.page <= 1 ? " disabled" : "";
  const nextDisabled = pageInfo.page >= pageInfo.pageCount ? " disabled" : "";
  return `
    <div class="list-pagination" aria-label="${escapeAttr(label)}分页">
      <span>${escapeHtml(label)} ${pageInfo.start + 1}-${pageInfo.end} / ${pageInfo.total} 条 · 每页 ${TASK_LIST_PAGE_SIZE} 条</span>
      <div class="list-pagination-actions">
        <button class="secondary" data-action="set-list-page" data-list="${escapeAttr(list)}" data-page="${pageInfo.page - 1}"${previousDisabled}>上一页</button>
        <strong>${pageInfo.page} / ${pageInfo.pageCount}</strong>
        <button class="secondary" data-action="set-list-page" data-list="${escapeAttr(list)}" data-page="${pageInfo.page + 1}"${nextDisabled}>下一页</button>
      </div>
    </div>
  `;
}

function byProject(items) {
  return items.filter((item) => item.projectId === state.projectId);
}

function dispatchesForOrder(orderId) {
  return state.taskDispatches.filter((dispatch) => dispatch.workOrderId === orderId);
}

function dispatchById(dispatchId) {
  return state.taskDispatches.find((dispatch) => dispatch.id === dispatchId);
}

function collectionActionKey(taskId, dispatchId = "") {
  return dispatchId || taskId;
}

function projectContext() {
  const project = currentProject();
  const projectTasks = byProject(tasks);
  const projectMaterials = byProject(state.materials);
  const projectOrders = byProject(state.workOrders);
  const projectSchedules = byProject(state.schedulePlans);
  const projectSubmissions = byProject(state.submissions);
  const projectAnnotations = byProject(state.annotationJobs);
  const projectCandidates = byProject(state.taskCandidates);
  const projectImportBatches = byProject(state.taskImportBatches);
  const projectDispatches = byProject(state.taskDispatches);
  const projectTaskLinks = projectTaskMaterialLinks(project.id);
  const projectReviews = state.reviews.filter((review) => projectTasks.some((task) => task.id === review.taskId));
  const openIssues = projectIssues(project.id, state.issues);
  return {
    project,
    projectSettings: currentProjectSettings(project.id),
    projectTasks,
    projectMaterials,
    projectOrders,
    projectSchedules,
    projectSubmissions,
    projectAnnotations,
    projectCandidates,
    projectImportBatches,
    projectDispatches,
    projectTaskLinks,
    projectReviews,
    openIssues,
  };
}

function scheduleDayCount(startDate, endDate) {
  const start = Date.parse(`${startDate}T00:00:00`);
  const end = Date.parse(`${endDate}T00:00:00`);
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
  return Math.round((end - start) / 86400000) + 1;
}

function dateFromInputAtOffset(dateString, offset = 0) {
  const [year, month, day] = String(dateString).split("-").map((part) => Number.parseInt(part, 10));
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day + offset);
}

function formatInputDate(date) {
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseScheduleQuota(value) {
  const quota = Number.parseInt(value, 10);
  return Number.isFinite(quota) && quota > 0 ? quota : 0;
}

function estimatePlanItemHours(weeklyQuota) {
  return Math.max(1, Math.round((Number.parseInt(weeklyQuota, 10) || 0) * 0.24));
}

function normalizeScheduleTaskItem(item) {
  const task = taskById(item.taskId);
  const weeklyQuota = Number.parseInt(item.weeklyQuota, 10) || task?.requiredQuota || 1;
  return {
    taskId: item.taskId,
    weeklyQuota,
    priority: item.priority ?? "中",
    plannedHours: Number.parseInt(item.plannedHours, 10) || estimatePlanItemHours(weeklyQuota),
    status: item.status ?? task?.status ?? "可排期",
  };
}

function scheduleDraftFromPlan(plan) {
  return {
    id: plan.id,
    title: plan.title,
    startDate: plan.startDate,
    endDate: plan.endDate,
    dailyQuota: String(plan.dailyQuota),
    executor: plan.executor,
    taskItems: (plan.taskItems ?? []).map(normalizeScheduleTaskItem),
  };
}

function estimateScheduleDraft(draft) {
  const dayCount = scheduleDayCount(draft.startDate, draft.endDate);
  const dailyQuota = parseScheduleQuota(draft.dailyQuota);
  const taskItems = (draft.taskItems ?? []).map(normalizeScheduleTaskItem);
  const selectedQuota = taskItems.reduce((sum, item) => sum + item.weeklyQuota, 0);
  const capacityQuota = dayCount * dailyQuota;
  const plannedQuota = selectedQuota || capacityQuota;
  const plannedHours = taskItems.length
    ? taskItems.reduce((sum, item) => sum + estimatePlanItemHours(item.weeklyQuota), 0)
    : Math.round(plannedQuota * 0.24);
  return {
    dayCount,
    dailyQuota,
    capacityQuota,
    plannedQuota,
    plannedHours,
    selectedTaskCount: taskItems.length,
    capacityRemaining: capacityQuota - plannedQuota,
  };
}

function displayScheduleStatus(plan, projectMaterials) {
  const summary = planReleaseSummary(plan, projectMaterials, taskMaterialLinks);
  if (summary.totalTaskCount && summary.blockedTaskCount && summary.readyTaskCount) return "部分可发布";
  if (summary.blockedTaskCount > 0) return "物料未就绪";
  return plan.status === "物料未就绪" ? "待发布" : plan.status;
}

function schedulePlanById(planId) {
  return state.schedulePlans.find((plan) => plan.id === planId);
}

function primarySchedulePlan(ctx) {
  return ctx.projectSchedules.find((plan) => plan.id === state.editingScheduleId) ?? ctx.projectSchedules[0] ?? null;
}

const scheduleShifts = ["白班", "夜班"];
const opsScheduleRequestTabs = [
  { id: "task-edit", label: "编辑任务内容" },
  { id: "reschedule", label: "调整排期" },
  { id: "add", label: "增加任务" },
  { id: "remove", label: "移除排期" },
];

function isVnSchedulePlan(plan) {
  return plan?.projectId === "vn-tabletop";
}

function numericHours(value, fallback = 0) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatHours(value) {
  const rounded = Math.round(numericHours(value) * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function taskTargetEffectiveHours(task) {
  return Math.max(0.5, numericHours(task?.targetEffectiveHours, estimatePlanItemHours(task?.requiredQuota ?? 1)));
}

function taskCurrentEffectiveHours(task) {
  return Math.max(0, numericHours(task?.currentEffectiveHours, 0));
}

function taskRemainingEffectiveHours(task) {
  return Math.max(0, taskTargetEffectiveHours(task) - taskCurrentEffectiveHours(task));
}

function taskEffectiveProgress(task) {
  return Math.min(100, Math.round((taskCurrentEffectiveHours(task) / Math.max(taskTargetEffectiveHours(task), 0.1)) * 100));
}

function scheduleAssignmentPlannedHours(assignment) {
  return Math.max(0, numericHours(assignment?.plannedEffectiveHours, 0));
}

function defaultPlannedEffectiveHours(task) {
  const remaining = taskRemainingEffectiveHours(task);
  if (remaining <= 0) return 0.5;
  return Math.round(Math.min(2, Math.max(0.5, remaining)) * 10) / 10;
}

function vnScheduleStations() {
  return Array.from({ length: vnScheduleStationCount }, (_, index) => `工位 ${String(index + 1).padStart(2, "0")}`);
}

function vnScheduleMockTaskCountForCell(cellIndex) {
  return vnScheduleMinTasksPerCell + (cellIndex % (vnScheduleMaxTasksPerCell - vnScheduleMinTasksPerCell + 1));
}

function vnScheduleMockRows(plan) {
  const requiredRowCount = scheduleDatesForPlan(plan).length * scheduleShifts.length * vnScheduleStations().length * vnScheduleMaxTasksPerCell;
  return excelTaskPoolRows
    .filter((row) => row.keepRecommendation && row.materialList)
    .slice(0, requiredRowCount);
}

function vnScheduleMockAssignments(plan, baseCount = 0, existingAssignments = []) {
  const dates = scheduleDatesForPlan(plan);
  const stations = vnScheduleStations();
  const rows = vnScheduleMockRows(plan);
  if (!rows.length) return [];
  const existingCountByCell = existingAssignments.reduce((map, assignment) => {
    const key = `${assignment.date}__${assignment.shift}__${assignment.station}`;
    map.set(key, (map.get(key) ?? 0) + 1);
    return map;
  }, new Map());
  const assignments = [];
  let rowIndex = 0;
  let cellIndex = 0;

  dates.forEach((date) => {
    scheduleShifts.forEach((shift) => {
      stations.forEach((station) => {
        const cellKey = `${date}__${shift}__${station}`;
        if (vnExecutionMockDisabledStations.has(station)) {
          cellIndex += 1;
          return;
        }
        const targetCount = vnScheduleMockTaskCountForCell(cellIndex);
        const currentShiftIdle = date === vnExecutionMockCurrentDate
          && shift === vnExecutionMockCurrentShift
          && vnExecutionMockIdleStations.has(station);
        const addCount = Math.max(0, targetCount - (existingCountByCell.get(cellKey) ?? 0));
        Array.from({ length: currentShiftIdle ? 0 : addCount }).forEach((_, slotIndex) => {
          const row = rows[rowIndex % rows.length];
          const task = excelTaskToScheduleTask(row);
          const index = baseCount + assignments.length;
          assignments.push(normalizeScheduleAssignment({
            id: `mock-excel-assign-${date}-${shift}-${station}-${slotIndex + 1}-${row.id}`.replace(/\s+/g, "-"),
            taskId: task.id,
            date,
            shift,
            station,
            plannedEffectiveHours: Math.round((0.4 + ((cellIndex + slotIndex) % 5) * 0.1) * 10) / 10,
            order: index + 1,
          }, index));
          rowIndex += 1;
        });
        cellIndex += 1;
      });
    });
  });
  return assignments;
}

function persistedScheduleAssignmentsForPlan(plan) {
  return plan?.scheduleAssignments?.length
    ? plan.scheduleAssignments.map((assignment, index) => normalizeScheduleAssignment(assignment, index))
    : (plan?.taskItems ?? []).map((item, index) => {
    const task = taskById(item.taskId);
    return normalizeScheduleAssignment({
      id: `assign-${item.taskId}-${index + 1}`,
      taskId: item.taskId,
      date: task?.scheduledDate || plan.startDate,
      shift: index % 2 ? "夜班" : "白班",
      station: task?.assignedStation || projectWorkstations()[index % projectWorkstations().length],
      plannedEffectiveHours: defaultPlannedEffectiveHours(task),
      order: index + 1,
    }, index);
  });
}

function scheduleAssignmentsForPlan(plan) {
  const planAssignments = persistedScheduleAssignmentsForPlan(plan);
  if (isVnSchedulePlan(plan) && !planAssignments.some((assignment) => String(assignment.id).startsWith("mock-excel-assign-"))) {
    return [...planAssignments, ...vnScheduleMockAssignments(plan, planAssignments.length, planAssignments)];
  }
  return planAssignments;
}

function normalizeScheduleAssignment(assignment, index = 0) {
  return {
    id: assignment.id || `assign-${assignment.taskId}-${index + 1}`,
    taskId: assignment.taskId,
    date: assignment.date,
    shift: scheduleShifts.includes(assignment.shift) ? assignment.shift : "白班",
    station: assignment.station || projectWorkstations()[0],
    plannedEffectiveHours: scheduleAssignmentPlannedHours(assignment) || 0.5,
    order: Number.parseInt(assignment.order, 10) || index + 1,
  };
}

function scheduleDatesForPlan(plan) {
  const dayCount = Math.min(14, Math.max(1, scheduleDayCount(plan?.startDate, plan?.endDate) || 7));
  return Array.from({ length: dayCount }, (_, index) => {
    return formatInputDate(dateFromInputAtOffset(plan?.startDate ?? "2026-05-22", index));
  });
}

function vnScheduleDraftFromPlan(plan) {
  return {
    mode: "vn-schedule",
    id: plan.id,
    projectId: plan.projectId,
    title: plan.title,
    startDate: plan.startDate,
    endDate: plan.endDate,
    scheduleAssignments: persistedScheduleAssignmentsForPlan(plan),
  };
}

function scheduleAssignmentsByTask(assignments) {
  return assignments.reduce((map, assignment) => {
    const rows = map.get(assignment.taskId) ?? [];
    rows.push(assignment);
    map.set(assignment.taskId, rows);
    return map;
  }, new Map());
}

function sortedVnScheduleTasks(ctx) {
  const assignmentMap = scheduleAssignmentsByTask(state.scheduleDraft?.scheduleAssignments ?? scheduleAssignmentsForPlan(primarySchedulePlan(ctx)));
  return [...ctx.projectTasks].sort((a, b) => {
    const assignedA = assignmentMap.has(a.id) ? 0 : 1;
    const assignedB = assignmentMap.has(b.id) ? 0 : 1;
    return taskRemainingEffectiveHours(a) - taskRemainingEffectiveHours(b)
      || assignedA - assignedB
      || a.title.localeCompare(b.title, "zh-Hans-CN");
  });
}

function defaultVnScheduleBulkDraft(plan) {
  const firstDate = scheduleDatesForPlan(plan)[0] ?? plan?.startDate ?? "2026-05-22";
  const stations = vnScheduleStations();
  return {
    query: "",
    status: "all",
    material: "",
    page: 1,
    selectedTaskIds: [],
    startDate: firstDate,
    endDate: plan?.endDate ?? firstDate,
    shiftMode: "白+夜",
    station: stations[0],
    plannedEffectiveHours: "0.5",
    distribution: "均匀分散",
  };
}

function ensureVnScheduleBulkDraft(plan) {
  if (!state.scheduleBulkDraft) state.scheduleBulkDraft = defaultVnScheduleBulkDraft(plan);
  return state.scheduleBulkDraft;
}

function vnScheduleBulkTaskPool(ctx) {
  const virtualTasks = excelTaskPoolRows
    .filter((row) => row.keepRecommendation && row.materialList)
    .slice(0, 240)
    .map(excelTaskToScheduleTask);
  const taskMap = new Map([...ctx.projectTasks, ...virtualTasks].map((task) => [task.id, task]));
  return [...taskMap.values()].filter((task) => {
    return taskRemainingEffectiveHours(task) > 0
      && taskReadinessCheck(task, ctx.projectMaterials).readiness === "可采集";
  }).sort((a, b) => {
    return taskRemainingEffectiveHours(a) - taskRemainingEffectiveHours(b)
      || a.title.localeCompare(b.title, "zh-Hans-CN");
  });
}

function bulkTaskStatus(task) {
  if (normalizeTaskCompletionStatus(task.collectionStatus) === "已完成") return "已完成";
  if (taskRemainingEffectiveHours(task) <= 0) return "已完成";
  if (["待物料", "缺SOP", "不可用", "待排期"].includes(task.status)) return task.status;
  return "未达目标时长";
}

function bulkTaskMaterialText(task, ctx) {
  return task.materialList || scheduleTaskMaterialNames(task.id, ctx.projectMaterials) || task.readinessReason || "未填写物料";
}

function filteredVnScheduleBulkTasks(ctx, bulkDraft = state.scheduleBulkDraft) {
  const query = (bulkDraft?.query ?? "").trim().toLowerCase();
  const materialQuery = (bulkDraft?.material ?? "").trim().toLowerCase();
  return vnScheduleBulkTaskPool(ctx).filter((task) => {
    const materialText = bulkTaskMaterialText(task, ctx);
    const haystack = [task.title, task.externalTaskId, task.sceneL1, task.sceneL2, task.action, task.readinessReason, materialText].filter(Boolean).join(" ").toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesStatus = bulkDraft?.status === "all" || bulkTaskStatus(task) === bulkDraft?.status;
    const matchesMaterial = !materialQuery || materialText.toLowerCase().includes(materialQuery);
    return matchesQuery && matchesStatus && matchesMaterial;
  });
}

function datesBetween(startDate, endDate, fallbackPlan) {
  const fallbackDates = scheduleDatesForPlan(fallbackPlan);
  const start = Date.parse(`${startDate}T00:00:00`);
  const end = Date.parse(`${endDate}T00:00:00`);
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return fallbackDates.slice(0, 1);
  const dayCount = Math.min(14, Math.round((end - start) / 86400000) + 1);
  return Array.from({ length: dayCount }, (_, index) => formatInputDate(dateFromInputAtOffset(startDate, index)));
}

function vnScheduleBulkCells(plan, bulkDraft = state.scheduleBulkDraft) {
  const stations = vnScheduleStations();
  const station = stations.includes(bulkDraft?.station) ? bulkDraft.station : stations[0];
  const selectedShifts = bulkDraft?.shiftMode === "白+夜" ? scheduleShifts : [bulkDraft?.shiftMode ?? "白班"];
  return datesBetween(bulkDraft?.startDate, bulkDraft?.endDate, plan).flatMap((date) => (
    selectedShifts.map((shift) => ({ date, shift, station }))
  ));
}

function cellKeyForSchedule({ date, shift, station }) {
  return `${date}__${shift}__${station}`;
}

function buildBulkScheduleAssignments(plan, ctx, bulkDraft = state.scheduleBulkDraft) {
  const selectedIds = bulkDraft?.selectedTaskIds ?? [];
  const taskPool = new Map(vnScheduleBulkTaskPool(ctx).map((task) => [task.id, task]));
  const tasksToAssign = selectedIds.map((taskId) => taskPool.get(taskId) ?? taskById(taskId)).filter(Boolean);
  const cells = vnScheduleBulkCells(plan, bulkDraft);
  if (!tasksToAssign.length || !cells.length) return [];

  const existingCounts = (state.scheduleDraft?.scheduleAssignments ?? []).reduce((map, assignment) => {
    const key = cellKeyForSchedule(assignment);
    map.set(key, (map.get(key) ?? 0) + 1);
    return map;
  }, new Map());
  const cellStates = cells.map((cell, index) => ({
    ...cell,
    index,
    count: existingCounts.get(cellKeyForSchedule(cell)) ?? 0,
  }));
  const orderedCells = bulkDraft?.distribution === "优先空格"
    ? [...cellStates].sort((a, b) => a.count - b.count || a.index - b.index)
    : cellStates;
  let sequentialCellIndex = 0;

  return tasksToAssign.map((task, taskIndex) => {
    let cell;
    if (bulkDraft?.distribution === "顺序填充") {
      cell = orderedCells[sequentialCellIndex % orderedCells.length];
      sequentialCellIndex += 1;
    } else {
      cell = orderedCells.reduce((best, candidate) => {
        return candidate.count < best.count ? candidate : best;
      }, orderedCells[0]);
    }
    cell.count += 1;
    const plannedHours = Math.max(0.5, numericHours(bulkDraft?.plannedEffectiveHours, 0.5));
    return normalizeScheduleAssignment({
      id: `bulk-preview-${task.id}-${taskIndex + 1}`,
      taskId: task.id,
      date: cell.date,
      shift: cell.shift,
      station: cell.station,
      plannedEffectiveHours: plannedHours,
      order: cell.count,
    }, taskIndex);
  });
}

function bulkSchedulePreview(plan, ctx, bulkDraft = state.scheduleBulkDraft) {
  const assignments = buildBulkScheduleAssignments(plan, ctx, bulkDraft);
  const cellCount = new Set(assignments.map(cellKeyForSchedule)).size;
  const report = assignments.length
    ? validateScheduleDraft({ ...plan, scheduleAssignments: assignments }, ctx)
    : { passed: false, blockers: [{ type: "未选择任务", message: "请选择任务并设置日期、班次和工位。" }], warnings: [] };
  return { assignments, cellCount, report };
}

function schedulePublishStatus(plan) {
  if (!plan) return "未保存";
  if ((plan.savedRevision ?? 0) > (plan.publishedRevision ?? 0)) return "有未发布修改";
  return plan.publishStatus || plan.status || "已发布";
}

function canPublishSchedulePlan(plan) {
  return Boolean(plan && (plan.savedRevision ?? 0) > (plan.publishedRevision ?? 0));
}

function scheduleAssignmentMaterialDemand(task, assignment, link) {
  const quotaShare = task.requiredQuota * (scheduleAssignmentPlannedHours(assignment) / taskTargetEffectiveHours(task));
  return Math.ceil((quotaShare * link.quantityPer100 * (link.lossFactor ?? 1)) / 100);
}

function validateScheduleDraft(draft, ctx = projectContext()) {
  const blockers = [];
  const warnings = [];
  const assignments = (draft?.scheduleAssignments ?? []).map(normalizeScheduleAssignment);
  const taskPlanHours = new Map();
  const materialStationDemand = new Map();

  assignments.forEach((assignment) => {
    const task = taskById(assignment.taskId);
    if (!task) {
      blockers.push({ type: "任务状态异常", message: `任务 ${assignment.taskId} 不在可排期任务池中，不能保存排期。`, assignmentId: assignment.id });
      return;
    }

    const plannedHours = scheduleAssignmentPlannedHours(assignment);
    taskPlanHours.set(task.id, (taskPlanHours.get(task.id) ?? 0) + plannedHours);
    const links = taskMaterialLinksForTask(task.id);
    if (!links.length || task.materialMatchStatus === "未匹配") {
      blockers.push({ type: "物料缺失", taskId: task.id, assignmentId: assignment.id, message: `${task.title} 未匹配物料，不能保存到 ${assignment.date} ${assignment.shift}。` });
      return;
    }

    links.forEach((link) => {
      const material = ctx.projectMaterials.find((item) => item.id === link.materialId);
      if (link.reviewStatus && link.reviewStatus !== "approved" && link.reviewStatus !== "已通过") {
        blockers.push({
          type: "任务物料待确认",
          taskId: task.id,
          assignmentId: assignment.id,
          message: `${task.title} 的任务物料关系 ${link.bindingVersion ?? 1} 仍是${link.reviewStatus}，确认前不能保存。`,
        });
        return;
      }
      if (!material || materialRisk(material) === "blocked") {
        blockers.push({
          type: "物料缺失",
          taskId: task.id,
          assignmentId: assignment.id,
          message: `${task.title} 的物料 ${material?.name ?? link.materialId} 不可用或不存在。`,
        });
        return;
      }
      const key = `${assignment.date}__${link.materialId}__${assignment.station}`;
      const row = materialStationDemand.get(key) ?? {
        material,
        date: assignment.date,
        station: assignment.station,
        requiredQuantity: 0,
        taskIds: [],
        assignmentIds: [],
      };
      const requiredQuantity = link.requiredQuantity ?? scheduleAssignmentMaterialDemand(task, assignment, link);
      row.requiredQuantity = Math.max(row.requiredQuantity, requiredQuantity);
      if (!row.taskIds.includes(task.id)) row.taskIds.push(task.id);
      if (!row.assignmentIds.includes(assignment.id)) row.assignmentIds.push(assignment.id);
      materialStationDemand.set(key, row);
    });
  });

  taskPlanHours.forEach((plannedHours, taskId) => {
    const task = taskById(taskId);
    const projected = taskCurrentEffectiveHours(task) + plannedHours;
    if (projected > taskTargetEffectiveHours(task) + 0.01) {
      blockers.push({
        type: "过度采集",
        taskId,
        message: `${task.title} 保存后将达到 ${formatHours(projected)}h，超过目标 ${formatHours(taskTargetEffectiveHours(task))}h。`,
      });
    }
  });

  const materialDailyDemand = new Map();
  materialStationDemand.forEach((stationRow) => {
    const key = `${stationRow.date}__${stationRow.material.id}`;
    const row = materialDailyDemand.get(key) ?? {
      material: stationRow.material,
      date: stationRow.date,
      requiredQuantity: 0,
      stations: [],
    };
    row.requiredQuantity += stationRow.requiredQuantity;
    row.stations.push(stationRow);
    materialDailyDemand.set(key, row);
  });

  materialDailyDemand.forEach((row) => {
    const available = Math.max(0, materialAvailableQuantity(row.material) - (row.material.reservedQuantity ?? 0));
    if (row.requiredQuantity > available) {
      const stations = row.stations.map((station) => `${station.station} ${station.requiredQuantity}${row.material.unit ?? "件"}`).join("、");
      blockers.push({
        type: "物料冲突",
        materialId: row.material.id,
        message: `${row.date} ${row.material.name} 多工位合计 ${row.requiredQuantity}${row.material.unit ?? "件"}，超过可用 ${available}${row.material.unit ?? "件"}；${stations}。`,
      });
    }
  });

  if (!assignments.length) {
    warnings.push({ type: "空排期", message: "当前计划还没有任务卡片。" });
  }

  return { passed: blockers.length === 0, blockers, warnings };
}

function refreshScheduleDraftValidation(ctx = projectContext()) {
  if (state.scheduleDraft?.mode === "vn-schedule") {
    state.scheduleConflictReport = validateScheduleDraft(state.scheduleDraft, ctx);
  }
}

function schedulePlanDemandRows(plan, projectMaterials) {
  if (!plan) return [];
  return materialDemandForPlan(plan, projectMaterials, taskMaterialLinks);
}

function releaseSummaryForPlan(plan, projectMaterials) {
  return planReleaseSummary(plan, projectMaterials, taskMaterialLinks);
}

function isProjectFastEnough(projectId) {
  if (state.fastWeekProjects.includes(projectId)) return true;
  const orders = state.workOrders.filter((order) => order.projectId === projectId);
  const planned = orders.reduce((sum, order) => sum + order.plannedQuota, 0);
  const completed = orders.reduce((sum, order) => sum + order.completedQuota, 0);
  return planned > 0 && completed / planned >= 0.8;
}

function schedulableTasksForProject(projectId) {
  return tasks
    .filter((task) => task.projectId === projectId && !["质检审核中", "已提交"].includes(task.status))
    .sort((a, b) => {
      const statusWeight = (task) => task.status === "下周候补" ? 2 : task.status === "可排期" || task.status === "已排期" ? 1 : 0;
      return statusWeight(b) - statusWeight(a) || a.title.localeCompare(b.title, "zh-Hans-CN");
    });
}

function draftTaskItem(draft, taskId) {
  return (draft.taskItems ?? []).find((item) => item.taskId === taskId);
}

function openScheduleEditor(id) {
  const plan = state.schedulePlans.find((item) => item.id === id);
  if (!plan) return;
  state.editingScheduleId = id;
  state.scheduleDraft = isVnSchedulePlan(plan) ? vnScheduleDraftFromPlan(plan) : scheduleDraftFromPlan(plan);
  state.scheduleBulkDraft = isVnSchedulePlan(plan) ? defaultVnScheduleBulkDraft(plan) : null;
  state.scheduleCancelConfirmPending = false;
  state.scheduleTaskPickerQuery = "";
  state.scheduleTaskPickerPage = 1;
  state.selectedScheduleAssignmentId = state.scheduleDraft.scheduleAssignments?.[0]?.id ?? "";
  refreshScheduleDraftValidation();
  log(`已打开排期编辑：${plan.title}`);
}

function cancelScheduleEditor() {
  state.editingScheduleId = "";
  state.scheduleDraft = null;
  state.scheduleBulkDraft = null;
  state.scheduleCancelConfirmPending = false;
  state.selectedScheduleAssignmentId = "";
  state.scheduleConflictReport = null;
  log("已取消排期编辑。");
}

function comparableScheduleDraft(draft) {
  if (!draft) return null;
  if (draft.mode === "vn-schedule") {
    return {
      mode: draft.mode,
      id: draft.id,
      title: String(draft.title ?? "").trim(),
      startDate: draft.startDate,
      endDate: draft.endDate,
      scheduleAssignments: (draft.scheduleAssignments ?? []).map((assignment, index) => normalizeScheduleAssignment({ ...assignment, order: index + 1 }, index)),
    };
  }
  return {
    id: draft.id,
    title: String(draft.title ?? "").trim(),
    startDate: draft.startDate,
    endDate: draft.endDate,
    dailyQuota: String(draft.dailyQuota ?? ""),
    executor: String(draft.executor ?? "").trim(),
    taskItems: (draft.taskItems ?? []).map(normalizeScheduleTaskItem),
  };
}

function scheduleDraftBaseline(plan) {
  if (!plan) return null;
  return comparableScheduleDraft(isVnSchedulePlan(plan) ? vnScheduleDraftFromPlan(plan) : scheduleDraftFromPlan(plan));
}

function scheduleDraftHasUnsavedChanges(plan, draft = state.scheduleDraft) {
  return JSON.stringify(comparableScheduleDraft(draft)) !== JSON.stringify(scheduleDraftBaseline(plan));
}

function requestCancelScheduleEditor(id) {
  const plan = state.schedulePlans.find((item) => item.id === id) ?? schedulePlanById(state.editingScheduleId);
  if (!plan || !state.scheduleDraft || !scheduleDraftHasUnsavedChanges(plan) || state.scheduleCancelConfirmPending) {
    cancelScheduleEditor();
    return;
  }
  state.scheduleCancelConfirmPending = true;
  log("当前排期编辑有未保存改动，再次点击确认放弃并返回主页面。");
}

function markScheduleDraftChanged() {
  state.scheduleCancelConfirmPending = false;
}

function opsScheduleDraftFromPlan(plan) {
  return {
    mode: "ops-schedule",
    id: plan.id,
    projectId: plan.projectId,
    title: plan.title,
    startDate: plan.startDate,
    endDate: plan.endDate,
    scheduleAssignments: scheduleAssignmentsForPlan(plan).map((assignment, index) => normalizeScheduleAssignment(assignment, index)),
  };
}

function setOpsScheduleDefaults(draft) {
  const stations = vnScheduleStations();
  const firstAssignment = draft?.scheduleAssignments?.[0];
  const station = stations.includes(state.opsScheduleEditStation)
    ? state.opsScheduleEditStation
    : firstAssignment?.station ?? stations[0];
  state.opsScheduleEditStation = station;
  const stationAssignments = (draft?.scheduleAssignments ?? []).filter((assignment) => assignment.station === station);
  const selected = stationAssignments.find((assignment) => assignment.id === state.selectedScheduleAssignmentId) ?? stationAssignments[0] ?? firstAssignment;
  state.selectedScheduleAssignmentId = selected?.id ?? "";
  const dates = scheduleDatesForPlan(draft);
  state.opsScheduleAddDate = dates.includes(state.opsScheduleAddDate)
    ? state.opsScheduleAddDate
    : selected?.date ?? dates[0] ?? "";
  state.opsScheduleAddShift = scheduleShifts.includes(state.opsScheduleAddShift)
    ? state.opsScheduleAddShift
    : selected?.shift ?? "白班";
}

function openOpsScheduleEditor(planId) {
  const plan = schedulePlanById(planId);
  if (!plan || !isVnSchedulePlan(plan)) return;
  const draft = opsScheduleDraftFromPlan(plan);
  const selectedAssignment = draft.scheduleAssignments.find((assignment) => assignment.id === state.selectedScheduleAssignmentId);
  state.opsScheduleEditPlanId = plan.id;
  state.opsScheduleEditDraft = draft;
  if (selectedAssignment) {
    state.opsScheduleEditStation = selectedAssignment.station;
    state.opsScheduleAddDate = selectedAssignment.date;
    state.opsScheduleAddShift = selectedAssignment.shift;
  }
  setOpsScheduleDefaults(draft);
  const usedTaskIds = new Set(draft.scheduleAssignments.map((assignment) => assignment.taskId));
  state.opsScheduleAddTaskId = schedulableTasksForProject(plan.projectId).find((task) => !usedTaskIds.has(task.id))?.id ?? "";
  log(`运营组长已打开排期调整申请：${plan.title}`);
}

function cancelOpsScheduleEditor() {
  state.opsScheduleEditPlanId = "";
  state.opsScheduleEditStation = "";
  state.opsScheduleEditDraft = null;
  state.opsScheduleAddTaskId = "";
  state.opsScheduleAddDate = "";
  state.opsScheduleAddShift = "白班";
  state.opsScheduleRequestTab = "task-edit";
  state.opsScheduleTaskEditDraft = null;
  log("已取消运营组长排期调整申请。");
}

function updateOpsScheduleStation(station) {
  if (!vnScheduleStations().includes(station)) return;
  state.opsScheduleEditStation = station;
  setOpsScheduleDefaults(state.opsScheduleEditDraft);
}

function updateOpsScheduleAddField(field, value) {
  if (field === "taskId") state.opsScheduleAddTaskId = value;
  if (field === "date") state.opsScheduleAddDate = value;
  if (field === "shift" && scheduleShifts.includes(value)) state.opsScheduleAddShift = value;
}

function opsScheduleTaskContentSource(task) {
  const row = excelTaskRowByTaskId(task?.id);
  return {
    row,
    title: row ? taskPoolTaskName(row) : task?.title ?? "",
    description: row ? taskPoolDescription(row) : task?.standardDescription ?? task?.action ?? "",
    materialList: row ? taskPoolMaterialList(row) : task?.materialList ?? scheduleTaskMaterialNames(task?.id, projectContext().projectMaterials),
    sop: row ? taskPoolSop(row) : task?.sop ?? "",
  };
}

function opsScheduleTaskEditDraftFromSelection(assignment, task) {
  const source = opsScheduleTaskContentSource(task);
  return {
    assignmentId: assignment?.id ?? "",
    taskId: task?.id ?? assignment?.taskId ?? "",
    originalTitle: source.title,
    originalDescription: source.description,
    originalMaterialList: source.materialList,
    originalSop: source.sop,
    title: source.title,
    description: source.description,
    materialList: source.materialList,
    sop: source.sop,
    reason: "现场执行发现任务定义需要补充或修正，避免采集口径不一致。",
    videoFiles: [],
  };
}

function ensureOpsScheduleTaskEditDraft(assignment, task) {
  if (!assignment || !task) {
    state.opsScheduleTaskEditDraft = null;
    return null;
  }
  if (state.opsScheduleTaskEditDraft?.assignmentId !== assignment.id) {
    state.opsScheduleTaskEditDraft = opsScheduleTaskEditDraftFromSelection(assignment, task);
  }
  return state.opsScheduleTaskEditDraft;
}

function updateOpsScheduleTaskEditDraft(field, value) {
  if (!state.opsScheduleTaskEditDraft) return;
  state.opsScheduleTaskEditDraft[field] = value;
}

function opsScheduleMaterialChanged(draft = state.opsScheduleTaskEditDraft) {
  if (!draft) return false;
  return draft.materialList.trim() !== draft.originalMaterialList.trim();
}

function opsScheduleTaskEditChanges(draft = state.opsScheduleTaskEditDraft) {
  if (!draft) return [];
  return [
    ["任务名称", draft.originalTitle, draft.title],
    ["任务描述", draft.originalDescription, draft.description],
    ["物料清单", draft.originalMaterialList, draft.materialList],
    ["SOP", draft.originalSop, draft.sop],
  ]
    .filter(([, before, after]) => String(before ?? "").trim() !== String(after ?? "").trim())
    .map(([label, before, after]) => `${label}：${before || "空"} -> ${after || "空"}`);
}

function handleOpsTaskEditVideoFiles(files) {
  const draft = state.opsScheduleTaskEditDraft;
  if (!draft || !files?.length) return;
  const allFiles = Array.from(files);
  const incoming = allFiles
    .filter(isVideoFile)
    .map((file) => ({
      name: file.name || `ops-task-video-${Date.now()}.mp4`,
      size: file.size || 0,
      type: file.type || "video",
    }));
  if (!incoming.length) {
    log("任务内容编辑申请只接收 MP4、MOV、MKV、M4V、AVI 或 WEBM。");
    return;
  }
  draft.videoFiles = [...(draft.videoFiles ?? []), ...incoming];
  const rejected = allFiles.length - incoming.length;
  log(`已添加 ${incoming.length} 个任务操作视频到编辑申请${rejected ? `，跳过 ${rejected} 个非视频文件` : ""}。`);
}

function selectOpsScheduleRequestTab(tabId) {
  if (!opsScheduleRequestTabs.some((tab) => tab.id === tabId)) return;
  state.opsScheduleRequestTab = tabId;
}

function saveSchedulePlan(id) {
  const plan = state.schedulePlans.find((item) => item.id === id);
  const draft = state.scheduleDraft?.id === id ? state.scheduleDraft : null;
  if (!plan || !draft) return;

  if (isVnSchedulePlan(plan) && draft.mode === "vn-schedule") {
    const title = draft.title.trim();
    if (!title || !draft.startDate || !draft.endDate) {
      log("计划名称和日期都要填写。");
      return;
    }
    if (!scheduleDayCount(draft.startDate, draft.endDate)) {
      log("结束日期不能早于开始日期。");
      return;
    }
    const report = validateScheduleDraft(draft, projectContext());
    state.scheduleConflictReport = report;
    if (!report.passed) {
      log(`排期限制检测未通过：${report.blockers.map((item) => item.type).join("、")}。`);
      return;
    }
    const scheduleAssignments = draft.scheduleAssignments.map((assignment, index) => normalizeScheduleAssignment({ ...assignment, order: index + 1 }, index));
    Object.assign(plan, {
      title,
      startDate: draft.startDate,
      endDate: draft.endDate,
      scheduleAssignments,
      plannedHours: Math.round(scheduleAssignments.reduce((sum, assignment) => sum + scheduleAssignmentPlannedHours(assignment), 0) * 10) / 10,
      savedRevision: (plan.savedRevision ?? 0) + 1,
      hasUnpublishedChanges: true,
      publishStatus: "有未发布修改",
      status: "有未发布修改",
    });
    scheduleAssignments.forEach((assignment) => {
      const task = taskById(assignment.taskId);
      if (task) {
        task.status = "已排期";
        task.assignedStation = assignment.station;
        task.scheduledDate = assignment.date;
      }
    });
    state.editingScheduleId = "";
    state.scheduleDraft = null;
    state.scheduleBulkDraft = null;
    state.scheduleCancelConfirmPending = false;
    state.selectedScheduleAssignmentId = "";
    state.scheduleConflictReport = null;
    log(`已保存排期计划：${plan.title}，当前 revision ${plan.savedRevision} 待发布。`);
    return;
  }

  const title = draft.title.trim();
  const executor = draft.executor.trim();
  const estimate = estimateScheduleDraft(draft);
  if (!title || !draft.startDate || !draft.endDate || !executor) {
    log("计划名称、日期和执行对象都要填写。");
    return;
  }
  if (!estimate.dayCount) {
    log("结束日期不能早于开始日期。");
    return;
  }
  if (!estimate.dailyQuota) {
    log("日计划量要大于 0。");
    return;
  }
  if (!estimate.selectedTaskCount) {
    log("每周计划至少要选择一个任务包。");
    return;
  }

  const projectMaterials = state.materials.filter((item) => item.projectId === plan.projectId);
  const taskItems = draft.taskItems.map(normalizeScheduleTaskItem);
  Object.assign(plan, {
    title,
    startDate: draft.startDate,
    endDate: draft.endDate,
    dailyQuota: estimate.dailyQuota,
    plannedQuota: estimate.plannedQuota,
    plannedHours: estimate.plannedHours,
    executor,
    taskItems,
    status: displayScheduleStatus(plan, projectMaterials),
  });
  syncReleaseReadinessForProject(plan.projectId);
  state.editingScheduleId = "";
  state.scheduleDraft = null;
  state.scheduleCancelConfirmPending = false;
  log(`已保存排期计划：${plan.title}，已按 ${taskItems.length} 个任务包生成物料需求。`);
}

function publishSchedulePlan(id) {
  const plan = state.schedulePlans.find((item) => item.id === id);
  if (!plan || !isVnSchedulePlan(plan)) return;
  if (!canPublishSchedulePlan(plan)) {
    log("当前没有未发布的保存版本。");
    return;
  }
  Object.assign(plan, {
    publishedRevision: plan.savedRevision ?? 0,
    hasUnpublishedChanges: false,
    publishStatus: "已发布",
    status: "已发布",
  });
  log(`已发布排期计划：${plan.title}，revision ${plan.publishedRevision}。`);
}

function badgeClass(value) {
  if (["已关闭", "已验收", "已确认", "已入库", "链接可用", "可发布", "通过", "已提交", "可用", "已发布", "已下发", "可提前", "已提入本周", "已完成", "可采集", "空闲", "已通过"].includes(value)) return "badge success";
  if (["物料未就绪", "质检不通过", "驳回", "不可发布", "退回", "有问题", "待补采/返工", "需补充", "不可用", "已拒绝"].includes(value)) return "badge danger";
  if (["待处理", "待分派", "处理中", "待复核", "质检中", "质检审核中", "审核中", "待采购", "采购中", "待验收", "标注中", "待标注", "采集中", "待提交", "待拖入视频", "部分可发布", "下周候补", "待物料", "未完成", "未达目标时长", "待排期", "缺SOP", "待审核", "有未发布修改", "已规划", "使用中", "需复核", "需购买", "草稿"].includes(value)) return "badge warning";
  return "badge";
}

function render() {
  ensureModuleForRole();
  const ctx = projectContext();
  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar()}
      <main>
        ${renderHeader(ctx)}
        ${isVnTabletopProject(ctx) ? "" : renderRoleJourney(ctx)}
        ${isVnTabletopProject(ctx) ? "" : renderActivityLog()}
        ${renderModule(ctx)}
        ${renderJourneyLibrary(ctx)}
      </main>
    </div>
  `;
}

function renderActivityLog() {
  return `
    <section class="activity-log" aria-label="操作反馈">
      <strong>操作反馈</strong>
      <div>${state.activityLog.slice(0, 3).map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
    </section>
  `;
}

function renderSidebar() {
  const availableModules = accessibleModulesForRole(state.roleId);
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">ψ</div>
        <div>
          <h1>数据采集运营台</h1>
          <p>采集运营工作台</p>
        </div>
      </div>
      <div class="side-label">当前角色可用功能</div>
      <nav class="module-nav" aria-label="系统功能模块">
        ${availableModules.map((module) => `
          <button class="${module.id === state.moduleId ? "active" : ""}" data-action="select-module" data-id="${module.id}">
            <strong>${moduleDisplayName(module)}</strong>
          </button>
        `).join("")}
      </nav>
    </aside>
  `;
}

function renderHeader(ctx) {
  const module = currentModule();
  return `
    <header class="command-header ${isVnTabletopProject(ctx) ? "vn-command-header" : ""}">
      <div>
        <h2>${moduleDisplayName(module)}</h2>
      </div>
      <label class="control-field">
        项目
        <select data-action="select-project">
          ${projects.map((project) => `<option value="${project.id}" ${project.id === state.projectId ? "selected" : ""}>${project.name}</option>`).join("")}
        </select>
      </label>
      <label class="control-field">
        角色视角
        <select data-action="select-role-view">
          ${roles.map((role) => `<option value="${role.id}" ${role.id === state.roleId ? "selected" : ""}>${role.name}</option>`).join("")}
        </select>
      </label>
      ${isVnTabletopProject(ctx) ? "" : `<div class="header-metric">
        <span>完成</span>
        <strong>${projectProgress(ctx.project)}%</strong>
      </div>`}
    </header>
  `;
}

function renderRoleJourney(ctx) {
  const role = currentRole();
  const steps = roleJourneys[role.id] ?? [];
  const vnTabletop = isVnTabletopProject(ctx);
  return `
    <section class="journey-router ${vnTabletop ? "current-only" : ""}" aria-label="当前角色流程">
      <div class="journey-copy">
        <span>当前视角</span>
        <strong>${role.name}</strong>
        ${vnTabletop ? "" : `<small>${role.doneWhen}</small>`}
      </div>
      ${vnTabletop ? "" : `<div class="journey-steps">
        ${steps.map(([label, moduleId, description], index) => `
          <button class="${moduleId === state.moduleId ? "active" : ""}" data-action="select-module" data-id="${moduleId}">
            <b>${index + 1}</b>
            <span>${label}</span>
            <small>${description}</small>
          </button>
        `).join("")}
      </div>`}
    </section>
  `;
}

function renderModule(ctx) {
  const showModuleIntro = !(isVnTabletopProject(ctx) && state.moduleId === "task-intake");
  return `
    <section class="module-page">
      <div class="module-main">
        ${showModuleIntro ? renderModuleIntro(ctx) : ""}
        ${renderModuleBody(ctx)}
      </div>
    </section>
  `;
}

function renderModuleIntro(ctx) {
  if (state.roleId === "ops-lead" && state.moduleId === "execution") return renderOpsExecutionCountdownIntro(ctx);
  return `
    <div class="module-intro">
      <h3>${moduleWorkTitle()}</h3>
    </div>
  `;
}

function renderOpsExecutionCountdownIntro(ctx) {
  const model = ensureExecutionFilters(ctx);
  const timing = executionShiftTiming(model.date, model.shift);
  return `
    <div class="module-intro ops-execution-countdown-banner">
      <div>
        <span>当前班次倒计时</span>
        <strong>距离当前班次结束还有 <b>${formatExecutionRemainingHours(timing.remainingHours)}</b> 小时</strong>
      </div>
      <small>${escapeHtml(model.date || "未选择日期")} · ${escapeHtml(model.shift || "未选择班次")}</small>
    </div>
  `;
}

function moduleWorkTitle() {
  if (state.moduleId === "task-intake") return "任务管理";
  if (state.moduleId === "materials") return "物料台账";
  if (state.moduleId === "material-station-check") return "每日物料盘点";
  if (state.moduleId === "material-purchase") return "待采购需求";
  if (state.moduleId === "material-inbound") return "拍照入库";
  if (state.moduleId === "annotation-review") {
    return {
      all: "任务标注",
      annotation: "待标注",
      review: "审核看板",
      issues: "问题回流",
    }[state.annotationMode] ?? "标注与质检";
  }
  return currentModule().name;
}

function renderModuleBody(ctx) {
  if (state.moduleId === "dashboard") return renderDashboard(ctx);
  if (state.moduleId === "task-intake") return renderTaskIntake(ctx);
  if (state.moduleId === "schedule-dispatch") return renderScheduleDispatch(ctx);
  if (state.moduleId === "execution") return renderExecution(ctx);
  if (state.moduleId === "materials") return renderMaterials(ctx);
  if (state.moduleId === "material-station-check") return renderMaterialStationCheckPage(ctx);
  if (state.moduleId === "material-purchase") return renderMaterialPurchasePage(ctx);
  if (state.moduleId === "material-inbound") return renderMaterialInboundPage(ctx);
  if (state.moduleId === "submissions") return renderSubmissions(ctx);
  if (state.moduleId === "annotation-review") return renderAnnotationReview(ctx);
  if (state.moduleId === "issues") return renderIssues(ctx);
  if (state.moduleId === "system") return renderSystem(ctx);
  return "";
}

function renderDashboard() {
  const blocked = state.materials.filter((item) => materialRisk(item) === "blocked").length;
  const openIssueCount = state.issues.filter((issue) => issue.status !== "已关闭").length;
  return `
    <div class="kpi-grid">
      ${metricCard("总需求", projects.reduce((sum, item) => sum + item.target, 0), "跨项目目标量")}
      ${metricCard("已采集", projects.reduce((sum, item) => sum + item.collected, 0), "进入生产统计")}
      ${metricCard("待审核", projects.reduce((sum, item) => sum + item.pendingReview, 0), "需要质检处理")}
      ${metricCard("物料未就绪", blocked, "影响工单发布", blocked ? "attention" : "")}
      ${metricCard("开放问题", openIssueCount, "关闭前必须有结论", openIssueCount ? "attention" : "")}
    </div>
    <div class="content-grid two">
      <article class="panel-card">
        <h3>项目健康</h3>
        ${projects.map((project) => `
          <div class="project-row">
            <div>
              <strong>${project.name}</strong>
              <small>${project.kind === "station" ? "工位和物料型" : "外采场景型"} · 日产 ${project.dailyOutput}</small>
            </div>
            <div class="progress-cell">
              ${progressBar(projectProgress(project))}
              <span>${projectProgress(project)}%</span>
            </div>
            <button class="secondary" data-action="jump" data-project="${project.id}" data-module="schedule-dispatch">查看排期</button>
          </div>
        `).join("")}
      </article>
      <article class="panel-card">
        <h3>待处理风险</h3>
        ${riskRow("物料未就绪", blocked, "material", "materials", "物料管理员处理拍照入库、可用数量和异常说明")}
        ${riskRow("待审核积压", projects.filter((project) => project.pendingReview > 100).length, "task-admin", "issues", "任务管理员处理审核积压分流")}
        ${riskRow("开放问题", openIssueCount, "task-admin", "issues", "任务管理员做补采、返工、暂停或关闭")}
      </article>
    </div>
  `;
}

function taskImportStageCounts(ctx) {
  return {
    extracted: ctx.projectCandidates.filter((candidate) => candidate.extractionStatus !== "失败").length,
    failed: ctx.projectCandidates.filter((candidate) => candidate.extractionStatus === "失败" || candidate.validationErrors.length).length,
    review: ctx.projectCandidates.filter((candidate) => candidate.status === "pending" && candidate.decisionBand !== "不能做").length,
    blocked: ctx.projectCandidates.filter((candidate) => candidate.decisionBand === "不能做" || candidate.status === "duplicate").length,
  };
}

function resetSingleTaskDraft() {
  state.singleTaskDraft = {
    id: "",
    title: "",
    description: "",
    targetEffectiveHours: "0.5",
    materialSelections: [],
    sop: "",
  };
  state.singleTaskMaterialQuery = "";
  state.singleTaskSubmitted = false;
}

function singleTaskDraftHasContent(draft = state.singleTaskDraft) {
  return Boolean(
    draft.id.trim()
    || draft.title.trim()
    || draft.description.trim()
    || String(draft.targetEffectiveHours ?? "").trim() !== "0.5"
    || draft.sop.trim()
    || singleTaskMaterialSelections(draft).length
    || state.singleTaskMaterialQuery.trim()
  );
}

function shouldConfirmLeavingTaskManagement(nextModuleId) {
  return state.moduleId === "task-intake"
    && nextModuleId !== "task-intake"
    && singleTaskDraftHasContent();
}

function confirmLeaveSingleTaskDraft(nextModuleId) {
  if (!shouldConfirmLeavingTaskManagement(nextModuleId)) return true;
  const confirmed = window.confirm(SINGLE_TASK_DRAFT_LEAVE_MESSAGE);
  if (!confirmed) log("已留在任务管理，单个任务录入草稿仍保留。");
  return confirmed;
}

function singleTaskMaterialSelections(draft = state.singleTaskDraft) {
  if (!Array.isArray(draft.materialSelections)) draft.materialSelections = [];
  return draft.materialSelections;
}

function singleTaskErrors(draft = state.singleTaskDraft) {
  const selections = singleTaskMaterialSelections(draft);
  const hasMaterialSelection = selections.length > 0;
  const invalidQuantity = selections.some((selection) => {
    const value = Number.parseInt(selection.quantity, 10);
    return !Number.isFinite(value) || value <= 0;
  });
  const invalidRequestName = selections.some((selection) => selection.type === "new" && !selection.name.trim());
  const invalidNeededBy = selections.some((selection) => selection.type === "new" && !selection.neededBy);
  const targetEffectiveHours = Number.parseFloat(draft.targetEffectiveHours);
  return {
    id: draft.id.trim() ? "" : "请填写任务 ID",
    title: draft.title.trim() ? "" : "请填写任务名称",
    description: draft.description.trim() ? "" : "请填写任务描述",
    targetEffectiveHours: Number.isFinite(targetEffectiveHours) && targetEffectiveHours > 0 ? "" : "请填写大于 0 的目标有效时长",
    materialId: hasMaterialSelection ? "" : "请选择已有物料或创建新物料需求",
    requestedMaterialName: invalidRequestName ? "请填写需求物料名称" : "",
    requestedMaterialQuantity: invalidQuantity ? "请填写大于 0 的任务所需数量" : "",
    materialNeededBy: invalidNeededBy ? "请填写需要入库时间" : "",
  };
}

function requiredLabel(label) {
  return `${escapeHtml(label)} <span class="required-star">*</span>`;
}

function singleTaskFieldError(errors, field) {
  return state.singleTaskSubmitted && errors[field] ? `<small class="field-error">${escapeHtml(errors[field])}</small>` : "";
}

function materialSelectionFieldError(errors, field, submitted = state.singleTaskSubmitted) {
  return submitted && errors[field] ? `<small class="field-error">${escapeHtml(errors[field])}</small>` : "";
}

function updateSingleTaskDraft(field, value) {
  state.singleTaskDraft[field] = value;
}

function updateSingleTaskMaterialSelection(key, field, value) {
  const selection = singleTaskMaterialSelections().find((item) => item.key === key);
  if (selection) selection[field] = value;
}

function materialSearchResults(ctx, options = {}) {
  const draft = options.draft ?? state.singleTaskDraft;
  const queryText = options.query ?? state.singleTaskMaterialQuery;
  const query = queryText.trim().toLowerCase();
  const selectedMaterialIds = new Set(singleTaskMaterialSelections(draft)
    .filter((selection) => selection.type === "existing")
    .map((selection) => selection.materialId));
  return ctx.projectMaterials
    .filter((material) => {
      if (!query) return false;
      if (selectedMaterialIds.has(material.id)) return false;
      return [material.id, material.name, material.specification, material.reuseRule]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    })
    .sort((a, b) => {
      const readyWeight = (material) => materialRisk(material) === "clear" ? 1 : 0;
      return readyWeight(b) - readyWeight(a)
        || a.name.localeCompare(b.name, "zh-Hans-CN");
    })
    .slice(0, 8);
}

function materialSearchHasExactMatch(ctx, query = state.singleTaskMaterialQuery) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return ctx.projectMaterials.some((material) => [material.id, material.name]
    .filter(Boolean)
    .some((value) => String(value).trim().toLowerCase() === normalized));
}

function renderExistingSingleTaskMaterialCard(ctx, selection, errors, options = {}) {
  const selectionAction = options.selectionAction ?? "single-task-material-selection";
  const removeAction = options.removeAction ?? "remove-single-task-material-selection";
  const submitted = options.submitted ?? state.singleTaskSubmitted;
  const material = ctx.projectMaterials.find((item) => item.id === selection.materialId);
  if (!material) return "";
  return `
    <div class="selected-material selected-material-detail" data-single-task-material-key="${escapeAttr(selection.key)}">
      <figure class="selected-material-image ${material.imageUrl ? "has-image" : ""}">
        <div>${material.imageUrl ? "物料图片" : "物料图片待补充"}</div>
        <figcaption>${escapeHtml(material.imageUrl ? material.imageUrl.replace("mock://materials/", "") : "暂无图片")}</figcaption>
      </figure>
      <div class="selected-material-body">
        <div class="selected-material-title">
          <span class="${badgeClass(materialRisk(material) === "clear" ? "可用" : "待处理")}">${materialRisk(material) === "clear" ? "可用" : "未就绪"}</span>
          <strong>${escapeHtml(material.name)}</strong>
        </div>
        <div class="selected-material-facts">
          <div>
            <span>物料 ID</span>
            <strong>${escapeHtml(material.id)}</strong>
          </div>
          <div>
            <span>库存数量</span>
            <strong>${material.stockQuantity ?? 0}${escapeHtml(material.unit ?? "件")}</strong>
          </div>
          <label class="selected-material-quantity">
            <span>任务所需数量</span>
            <input type="number" min="1" data-action="${escapeAttr(selectionAction)}" data-key="${escapeAttr(selection.key)}" data-field="quantity" value="${escapeAttr(selection.quantity ?? "1")}" />
            ${materialSelectionFieldError(errors, "requestedMaterialQuantity", submitted)}
          </label>
        </div>
      </div>
      <button class="secondary selected-material-remove" data-action="${escapeAttr(removeAction)}" data-key="${escapeAttr(selection.key)}">移除</button>
    </div>
  `;
}

function renderNewSingleTaskMaterialRequest(selection, errors, options = {}) {
  const selectionAction = options.selectionAction ?? "single-task-material-selection";
  const removeAction = options.removeAction ?? "remove-single-task-material-selection";
  const submitted = options.submitted ?? state.singleTaskSubmitted;
  return `
    <div class="new-material-request active single-task-new-material-request" data-single-task-material-key="${escapeAttr(selection.key)}">
      <div class="material-search-head">
        <div>
          <span>提交物料需求</span>
          <small>任务可以先入池；物料管理员会在物料台账看到采购和入库截止时间。</small>
        </div>
        <button class="secondary" data-action="${escapeAttr(removeAction)}" data-key="${escapeAttr(selection.key)}">移除</button>
      </div>
      <div class="new-material-request-grid">
        <label>需求物料名称
          <input data-action="${escapeAttr(selectionAction)}" data-key="${escapeAttr(selection.key)}" data-field="name" value="${escapeAttr(selection.name)}" placeholder="例如 浅口陶瓷碗" />
          ${materialSelectionFieldError(errors, "requestedMaterialName", submitted)}
        </label>
        <label>需求数量
          <input type="number" min="1" data-action="${escapeAttr(selectionAction)}" data-key="${escapeAttr(selection.key)}" data-field="quantity" value="${escapeAttr(selection.quantity ?? "1")}" />
          ${materialSelectionFieldError(errors, "requestedMaterialQuantity", submitted)}
        </label>
        <label>需要入库时间
          <input type="datetime-local" data-action="${escapeAttr(selectionAction)}" data-key="${escapeAttr(selection.key)}" data-field="neededBy" value="${escapeAttr(selection.neededBy ?? "2026-05-23T10:00")}" />
          ${materialSelectionFieldError(errors, "materialNeededBy", submitted)}
        </label>
        <label class="wide">规格或备注
          <input data-action="${escapeAttr(selectionAction)}" data-key="${escapeAttr(selection.key)}" data-field="spec" value="${escapeAttr(selection.spec ?? "")}" placeholder="颜色、尺寸、禁用材质、是否可替代" />
        </label>
      </div>
      <div class="handoff-note">保存后生成“待采购物料”需求，物料管理员负责采购和拍照入库。</div>
    </div>
`;
}

function renderMaterialSearchPicker(ctx, errors, options = {}) {
  const draft = options.draft ?? state.singleTaskDraft;
  const queryValue = options.query ?? state.singleTaskMaterialQuery;
  const queryAction = options.queryAction ?? "single-task-material-query";
  const selectAction = options.selectAction ?? "select-single-task-material";
  const createAction = options.createAction ?? "select-new-single-task-material";
  const selectionAction = options.selectionAction ?? "single-task-material-selection";
  const removeAction = options.removeAction ?? "remove-single-task-material-selection";
  const submitted = options.submitted ?? state.singleTaskSubmitted;
  const label = options.label ?? requiredLabel("任务物料");
  const results = materialSearchResults(ctx, { draft, query: queryValue });
  const selections = singleTaskMaterialSelections(draft);
  const query = queryValue.trim();
  const canCreateMaterial = Boolean(query) && !materialSearchHasExactMatch(ctx, query);
  const canShowResults = Boolean(query);
  return `
    <div class="material-search-picker ${submitted && errors.materialId ? "invalid" : ""}">
      <div class="material-search-head">
        <span>${label}</span>
      </div>
      ${options.currentSummary ?? ""}
      <input data-action="${escapeAttr(queryAction)}" value="${escapeAttr(queryValue)}" placeholder="输入物料名称搜索或创建，例如 浅口陶瓷碗" />
      ${selections.length ? `
        <div class="single-task-material-stack">
          ${selections.map((selection) => selection.type === "existing"
            ? renderExistingSingleTaskMaterialCard(ctx, selection, errors, { selectionAction, removeAction, submitted })
            : renderNewSingleTaskMaterialRequest(selection, errors, { selectionAction, removeAction, submitted })).join("")}
        </div>
      ` : ""}
      ${materialSelectionFieldError(errors, "materialId", submitted)}
      ${canShowResults ? `
        <div class="material-search-results">
          ${results.map((material) => `
            <button data-action="${escapeAttr(selectAction)}" data-id="${escapeAttr(material.id)}">
              <span class="${badgeClass(materialRisk(material) === "clear" ? "可用" : "待处理")}">${materialRisk(material) === "clear" ? "可用" : "未就绪"}</span>
              <strong>${escapeHtml(material.name)}</strong>
              <small>${escapeHtml(material.id)} · ${escapeHtml(material.specification)}</small>
            </button>
          `).join("")}
          ${canCreateMaterial ? `
            <button class="create-material-option" data-action="${escapeAttr(createAction)}" data-name="${escapeAttr(query)}">
              <span class="${badgeClass("待处理")}">创建新物料</span>
              <strong>${escapeHtml(query)}</strong>
              <small>提交物料需求</small>
            </button>
          ` : ""}
          ${results.length || canCreateMaterial ? "" : `<div class="empty-state">输入物料名称后显示可选物料。</div>`}
        </div>
      ` : ""}
    </div>
  `;
}

function renderTaskManagementHome(ctx) {
  return `
    <section class="task-management-home" aria-label="桌面工位采集任务管理入口">
      <div class="task-entry-grid">
        <button class="task-entry-button" data-action="set-task-management-page" data-page="single">
          <span>单个任务录入</span>
        </button>
        <button class="task-entry-button" data-action="set-task-management-page" data-page="batch">
          <span>批量任务导入</span>
        </button>
      </div>
      ${renderTaskPoolLedger()}
    </section>
  `;
}

function renderSingleTaskEntry(ctx) {
  const draft = state.singleTaskDraft;
  const errors = singleTaskErrors(draft);
  return `
    <section class="single-task-entry" aria-label="单个任务录入">
      <div class="task-page-toolbar">
        <button class="secondary" data-action="set-task-management-page" data-page="home">返回</button>
        <div>
          <span class="section-kicker">单个任务录入</span>
          <h3>新增桌面工位采集任务</h3>
        </div>
      </div>
      <article class="task-form-panel">
        <div class="task-form-grid">
          <label class="${state.singleTaskSubmitted && errors.id ? "invalid" : ""}"><span>${requiredLabel("任务 ID")}</span><input data-action="single-task-draft" data-field="id" value="${escapeAttr(draft.id)}" placeholder="例如 task-vn-new-001" />${singleTaskFieldError(errors, "id")}</label>
          <label class="${state.singleTaskSubmitted && errors.title ? "invalid" : ""}"><span>${requiredLabel("任务名称")}</span><input data-action="single-task-draft" data-field="title" value="${escapeAttr(draft.title)}" placeholder="例如 打开面霜罐外盖" />${singleTaskFieldError(errors, "title")}</label>
          <label class="${state.singleTaskSubmitted && errors.targetEffectiveHours ? "invalid" : ""}"><span>${requiredLabel("目标有效时长")}</span><input type="number" min="0.1" step="0.1" data-action="single-task-draft" data-field="targetEffectiveHours" value="${escapeAttr(draft.targetEffectiveHours)}" placeholder="例如 0.5" />${singleTaskFieldError(errors, "targetEffectiveHours")}</label>
          <label class="wide ${state.singleTaskSubmitted && errors.description ? "invalid" : ""}"><span>${requiredLabel("任务描述")}</span><textarea data-action="single-task-draft" data-field="description" placeholder="描述动作、起止状态、采集目标和注意事项">${escapeHtml(draft.description)}</textarea>${singleTaskFieldError(errors, "description")}</label>
          <div class="wide">
            ${renderMaterialSearchPicker(ctx, errors)}
          </div>
          <label>SOP
            <textarea data-action="single-task-draft" data-field="sop" placeholder="选填：采集步骤、镜头要求、失败判定等">${escapeHtml(draft.sop)}</textarea>
          </label>
        </div>
        <div class="action-row">
          ${actionButton({ label: "保存任务", action: "save-single-task", permission: "decideCandidate" })}
          <button class="secondary" data-action="reset-single-task-draft">清空</button>
        </div>
      </article>
    </section>
  `;
}

function renderBatchTaskImportPage(ctx) {
  const selectedSheet = taskWorkbookImportSheets.find((sheet) => sheet.name === state.batchImportSheet) ?? taskWorkbookImportSheets.find((sheet) => sheet.type === "task");
  const rows = batchImportFilteredRows();
  const pageInfo = paginatedRows(rows, state.batchImportPage);
  const selectedRow = rows.find((row) => row.id === state.selectedBatchImportRowId) ?? rows[0] ?? null;
  const sheetRows = batchImportRowsForSheet();
  const counts = batchImportGroupCounts(sheetRows);
  const totalTaskRows = taskWorkbookImportSheets.filter((sheet) => sheet.type === "task").reduce((sum, sheet) => sum + sheet.rows, 0);
  const importBlocker = counts.ready ? "" : "当前没有可直接导入的任务。";
  return `
    <section class="batch-import-workbench">
      <div class="task-page-toolbar">
        <button class="secondary" data-action="return-batch-task-import">返回</button>
        <div>
          <span class="section-kicker">批量任务导入</span>
          <h3>任务表抽取预览</h3>
        </div>
      </div>
      <label class="upload-dropzone batch-import-dropzone" data-dropzone="batch-task-import">
        <input type="file" accept=".xlsx,.xls,.csv" data-action="task-import-input" />
        <span>拖拽 Excel 文件到这里，或点击选择文件</span>
      </label>
      <div class="batch-import-layout">
        <article class="batch-preview-panel" data-batch-preview-panel tabindex="0">
          <div class="batch-preview-topbar">
            <div class="batch-preview-title">
              <span class="section-kicker">抽取预览</span>
              <h4>任务明细</h4>
            </div>
            <div class="batch-import-context" aria-label="导入概览">
              <div><span>导入文件</span><strong>${escapeHtml(state.taskImportFileName || "未选择文件")}</strong></div>
              <div><span>任务明细</span><strong>${totalTaskRows}</strong></div>
              <div><span>当前 Sheet</span><strong>${escapeHtml(selectedSheet?.name ?? "未选择")} · ${selectedSheet?.rows ?? 0} 行</strong></div>
              <div><span>当前筛选</span><strong>${rows.length} / ${sheetRows.length} 行</strong></div>
            </div>
            <div class="batch-group-tabs" aria-label="导入结果分组">
              ${renderBatchGroupButton("all", "全部", counts.all)}
              ${renderBatchGroupButton("ready", "可导入", counts.ready)}
              ${renderBatchGroupButton("material", "待人工匹配物料", counts.material)}
              ${renderBatchGroupButton("review", "需人工确认", counts.review)}
              ${renderBatchGroupButton("duplicate", "疑似重复", counts.duplicate)}
            </div>
          </div>
          <div class="batch-preview-table" role="table" aria-label="批量导入预览">
            <div class="batch-preview-head" role="row">
              <span>状态</span>
              <span>任务</span>
              <span>目标有效时长</span>
              <span>描述</span>
              <span>物料</span>
            </div>
            ${pageInfo.rows.map((row) => renderBatchPreviewRow(row, selectedRow?.id)).join("") || empty("当前分组没有任务")}
          </div>
          ${renderListPagination("batch-import", pageInfo, "任务明细")}
          <div class="action-row">
            ${actionButton({ label: "确认导入可导入任务", action: "confirm-batch-import", permission: "decideCandidate", disabledReason: importBlocker })}
          </div>
          ${renderBatchImportLogs()}
        </article>
        <aside class="batch-side-panel" aria-label="批量导入辅助信息">
          <article class="batch-sheet-panel">
            <div class="task-subhead">
              <strong>Sheet 识别</strong>
            </div>
            <div class="batch-sheet-list">
              ${taskWorkbookImportSheets.map((sheet) => renderBatchSheetCard(sheet)).join("")}
            </div>
          </article>
          ${renderTaskPoolDetail(selectedRow ? batchImportTaskPoolRow(selectedRow) : null, { showActions: false })}
        </aside>
      </div>
    </section>
  `;
}

function batchImportRowsForSheet() {
  return taskWorkbookImportRows.filter((row) => row.sourceSheet === state.batchImportSheet);
}

function batchImportFilteredRows() {
  return batchImportRowsForSheet().filter((row) => state.batchImportGroup === "all" || batchRowGroup(row) === state.batchImportGroup);
}

function batchImportGroupCounts(rows) {
  return {
    all: rows.length,
    ready: rows.filter((row) => batchRowGroup(row) === "ready").length,
    material: rows.filter((row) => batchRowGroup(row) === "material").length,
    review: rows.filter((row) => batchRowGroup(row) === "review").length,
    duplicate: rows.filter((row) => batchRowGroup(row) === "duplicate").length,
  };
}

function batchImportLogStats(rows = batchImportRowsForSheet()) {
  const counts = batchImportGroupCounts(rows);
  const forced = rows.filter((row) => batchImportDecision(row) === "force").length;
  const rejected = rows.filter((row) => batchImportDecision(row) === "reject").length;
  return {
    imported: counts.ready,
    forced,
    material: counts.material,
    review: counts.review,
    duplicate: counts.duplicate,
    rejected,
  };
}

function addBatchImportLog() {
  const rows = batchImportRowsForSheet();
  const selectedSheet = taskWorkbookImportSheets.find((sheet) => sheet.name === state.batchImportSheet);
  const stats = batchImportLogStats(rows);
  const fileName = state.taskImportFileName || "演示任务表";
  const logEntry = {
    id: `batch-import-log-${Date.now()}`,
    fileName,
    sheetName: selectedSheet?.name ?? state.batchImportSheet,
    totalRows: rows.length,
    stats,
  };
  state.batchImportLogs = [logEntry, ...state.batchImportLogs].slice(0, 5);
  state.taskManagementPage = "batch";
  log(`批量导入成功：${fileName} / ${logEntry.sheetName} 导入 ${stats.imported} 条任务。`);
}

function renderBatchImportLogs() {
  if (!state.batchImportLogs.length) return "";
  return `
    <article class="batch-import-log-panel" aria-label="导入日志">
      <div class="task-subhead">
        <strong>导入日志</strong>
        <small>最近 ${state.batchImportLogs.length} 次确认导入</small>
      </div>
      <div class="batch-import-log-list">
        ${state.batchImportLogs.map((entry) => `
          <div class="batch-import-log-entry">
            <div>
              <span class="${badgeClass("可用")}">导入成功</span>
              <strong>${escapeHtml(entry.fileName)} / ${escapeHtml(entry.sheetName)}</strong>
              <small>${entry.totalRows} 行任务明细</small>
            </div>
            <dl>
              <div><dt>成功导入</dt><dd>${entry.stats.imported}</dd></div>
              <div><dt>人工导入</dt><dd>${entry.stats.forced}</dd></div>
              <div><dt>待物料处理</dt><dd>${entry.stats.material}</dd></div>
              <div><dt>需确认</dt><dd>${entry.stats.review}</dd></div>
              <div><dt>疑似重复</dt><dd>${entry.stats.duplicate}</dd></div>
              <div><dt>已拒绝跳过</dt><dd>${entry.stats.rejected}</dd></div>
            </dl>
          </div>
        `).join("")}
      </div>
    </article>
  `;
}

const BATCH_IMPORT_EFFECTIVE_HOURS = 0.5;

function batchRowTargetEffectiveHours(row) {
  return BATCH_IMPORT_EFFECTIVE_HOURS;
}

function batchRowGroup(row) {
  const decision = batchImportDecision(row);
  if (decision === "force") return "ready";
  if (decision === "reject") return "rejected";
  const materialStatus = batchImportMaterialStatus(row);
  if (row.group === "material" && materialStatus === "已匹配") return "ready";
  if (row.group === "ready" && materialStatus !== "已匹配") return "material";
  return row.group;
}

function batchSheetComputedStatus(sheet) {
  if (sheet.type !== "task") {
    return { label: "不导入", badgeValue: "不可发布" };
  }
  const rows = taskWorkbookImportRows.filter((row) => row.sourceSheet === sheet.name);
  const counts = batchImportGroupCounts(rows);
  if (!rows.length) return { label: "无任务", badgeValue: "待处理" };
  if (counts.ready === rows.length) return { label: "全部通过", badgeValue: "可用" };
  if (counts.ready > 0) return { label: "部分需处理", badgeValue: "待处理" };
  if (counts.review > 0) return { label: "需确认", badgeValue: "待处理" };
  if (counts.material > 0) return { label: "待匹配", badgeValue: "待处理" };
  if (counts.duplicate > 0) return { label: "疑似重复", badgeValue: "不可发布" };
  return { label: "不可导入", badgeValue: "不可发布" };
}

function batchGroupLabel(group) {
  return {
    ready: "可导入",
    material: "待人工匹配物料",
    review: "需人工确认",
    duplicate: "疑似重复",
    rejected: "已拒绝导入",
  }[group] ?? "待处理";
}

function batchGroupBadgeValue(group) {
  return {
    ready: "可用",
    material: "待处理",
    review: "待处理",
    duplicate: "不可发布",
    rejected: "不可发布",
  }[group] ?? "待处理";
}

function batchImportDecision(row) {
  return batchImportOverride(row).importDecision ?? "";
}

function batchImportRowLabel(row) {
  const decision = batchImportDecision(row);
  if (decision === "force") return "人工导入";
  if (decision === "reject") return "已拒绝导入";
  return batchGroupLabel(batchRowGroup(row));
}

function batchImportRowBadgeValue(row) {
  const decision = batchImportDecision(row);
  if (decision === "force") return "可用";
  if (decision === "reject") return "不可发布";
  return batchGroupBadgeValue(batchRowGroup(row));
}

function renderBatchSheetCard(sheet) {
  const active = sheet.name === state.batchImportSheet;
  const selectable = sheet.type === "task";
  const status = batchSheetComputedStatus(sheet);
  const content = `
    <span class="${badgeClass(status.badgeValue)}">${escapeHtml(status.label)}</span>
    <strong>${escapeHtml(sheet.name)}</strong>
    <small>${sheet.rows} 行 · ${escapeHtml(sheet.note)}</small>
  `;
  return selectable
    ? `<button class="batch-sheet-card ${active ? "active" : ""}" data-action="set-batch-import-sheet" data-id="${escapeAttr(sheet.name)}">${content}</button>`
    : `<div class="batch-sheet-card disabled">${content}</div>`;
}

function renderBatchGroupButton(id, label, count) {
  return `
    <button class="${state.batchImportGroup === id ? "active" : ""}" data-action="set-batch-import-group" data-id="${escapeAttr(id)}">
      <span>${escapeHtml(label)}</span>
      <strong>${count}</strong>
    </button>
  `;
}

function batchTaskEditDraftDefaults() {
  return {
    rowId: "",
    title: "",
    description: "",
    sceneL1: "家庭",
    sceneL2: "",
    sop: "",
    materialSelections: [],
  };
}

function batchImportOverride(row) {
  return state.batchImportRowOverrides[row.id] ?? {};
}

function batchImportTitle(row) {
  return batchImportOverride(row).title ?? row.normalized.title;
}

function batchImportDescription(row) {
  return batchImportOverride(row).description ?? row.normalized.description;
}

function batchImportSceneL1(row) {
  return batchImportOverride(row).sceneL1 ?? "家庭";
}

function batchImportSceneL2(row) {
  return batchImportOverride(row).sceneL2 ?? row.space ?? row.sourceSheet ?? "待确认";
}

function batchImportSop(row) {
  return batchImportOverride(row).sop ?? row.normalized.sop ?? "";
}

function batchImportMaterialSelections(row) {
  const overrideSelections = batchImportOverride(row).materialSelections;
  if (Array.isArray(overrideSelections)) return overrideSelections;
  const materialName = row.normalized.material || row.materialCandidates[0] || "";
  return materialName
    ? [{
      key: `import-existing-text-${row.id}`,
      type: "text",
      name: materialName,
      quantity: "1",
      ready: row.materialStatus === "已匹配",
    }]
    : [];
}

function batchImportSelectionLabel(selection) {
  const material = state.materials.find((item) => item.id === selection.materialId);
  const name = selection.name || material?.name || "";
  const quantity = Math.max(1, Number.parseInt(selection.quantity, 10) || 1);
  const suffix = quantity > 1 || selection.type !== "text" ? `×${quantity}` : "";
  return selection.type === "new" ? `${name}${suffix}（待采购）` : `${name}${suffix}`;
}

function batchImportMaterialList(row) {
  return batchImportMaterialSelections(row)
    .map(batchImportSelectionLabel)
    .filter(Boolean)
    .join("、");
}

function batchImportMaterialStatus(row) {
  const selections = batchImportMaterialSelections(row);
  if (!selections.length) return "待匹配";
  if (selections.some((selection) => selection.type === "new")) return "待采购";
  if (selections.some((selection) => selection.ready === false)) return "待匹配";
  return "已匹配";
}

function batchImportTaskPoolRow(row) {
  const materialStatus = batchImportMaterialStatus(row);
  const importDecision = batchImportDecision(row);
  return {
    id: row.normalized.taskId,
    name: batchImportTitle(row),
    summaryName: batchImportTitle(row),
    standardDescription: batchImportDescription(row),
    materialList: batchImportMaterialList(row),
    materialStatus: materialStatus === "已匹配" ? "物料 ready" : materialStatus,
    sop: batchImportSop(row),
    collectionStatus: "未完成",
    keepRecommendation: true,
    sceneL1: batchImportSceneL1(row),
    sceneL2: batchImportSceneL2(row),
    targetEffectiveHours: BATCH_IMPORT_EFFECTIVE_HOURS,
    batchImportPreview: true,
    importDecision,
    importGroup: batchRowGroup(row),
    importRowId: row.id,
    hasMaterialImage: false,
  };
}

function batchImportRowById(rowId) {
  return taskWorkbookImportRows.find((row) => row.id === rowId || row.normalized.taskId === rowId) ?? null;
}

function batchTaskProjectMaterials() {
  return state.materials.filter((material) => material.projectId === state.projectId);
}

function cloneBatchMaterialSelections(row) {
  return batchImportMaterialSelections(row).map((selection, index) => ({
    key: selection.key || `${selection.type || "text"}-${row.id}-${index}`,
    type: selection.type || "text",
    materialId: selection.materialId || "",
    name: selection.name || "",
    quantity: String(selection.quantity ?? "1"),
    neededBy: selection.neededBy || "2026-05-23T10:00",
    spec: selection.spec || "",
    ready: selection.ready ?? selection.type === "existing",
  }));
}

function batchTaskMaterialSelections(draft = state.batchTaskEditDraft) {
  if (!Array.isArray(draft.materialSelections)) draft.materialSelections = [];
  return draft.materialSelections;
}

function comparableBatchTaskMaterialSelection(selection) {
  return {
    type: selection.type || "text",
    materialId: selection.materialId || "",
    name: String(selection.name || "").trim(),
    quantity: String(Math.max(1, Number.parseInt(selection.quantity, 10) || 1)),
    neededBy: selection.neededBy || "2026-05-23T10:00",
    spec: String(selection.spec || "").trim(),
    ready: selection.type === "existing" ? true : selection.ready === true,
  };
}

function comparableBatchTaskEditDraft(draft = state.batchTaskEditDraft) {
  return {
    title: String(draft.title || "").trim(),
    description: String(draft.description || "").trim(),
    sceneL1: String(draft.sceneL1 || "").trim() || "家庭",
    sceneL2: String(draft.sceneL2 || "").trim() || "待确认",
    sop: String(draft.sop || "").trim(),
    materialSelections: batchTaskMaterialSelections(draft).map(comparableBatchTaskMaterialSelection),
  };
}

function baselineBatchTaskEditDraft(row) {
  return comparableBatchTaskEditDraft({
    rowId: row.id,
    title: batchImportTitle(row),
    description: batchImportDescription(row),
    sceneL1: batchImportSceneL1(row),
    sceneL2: batchImportSceneL2(row),
    sop: batchImportSop(row),
    materialSelections: cloneBatchMaterialSelections(row),
  });
}

function batchTaskEditDraftHasUnsavedChanges() {
  const row = batchImportRowById(state.batchTaskEditDraft.rowId);
  if (!row) return false;
  return JSON.stringify(comparableBatchTaskEditDraft()) !== JSON.stringify(baselineBatchTaskEditDraft(row));
}

function discardBatchTaskEditDraft() {
  state.batchTaskEditDraft = batchTaskEditDraftDefaults();
  state.batchTaskMaterialQuery = "";
  state.batchTaskEditSubmitted = false;
}

function returnFromBatchTaskImport() {
  if (state.batchTaskEditDraft.rowId && batchTaskEditDraftHasUnsavedChanges()) {
    const confirmed = window.confirm(BATCH_TASK_EDIT_RETURN_MESSAGE);
    if (!confirmed) {
      log("已留在批量导入，当前编辑草稿仍保留。");
      return;
    }
  }
  discardBatchTaskEditDraft();
  state.taskManagementPage = "home";
}

function batchTaskEditErrors(draft = state.batchTaskEditDraft) {
  const selections = batchTaskMaterialSelections(draft);
  const invalidQuantity = selections.some((selection) => {
    const value = Number.parseInt(selection.quantity, 10);
    return !Number.isFinite(value) || value <= 0;
  });
  const invalidRequestName = selections.some((selection) => selection.type === "new" && !selection.name.trim());
  const invalidNeededBy = selections.some((selection) => selection.type === "new" && !selection.neededBy);
  return {
    title: draft.title.trim() ? "" : "请填写任务名称",
    description: draft.description.trim() ? "" : "请填写任务描述",
    materialId: selections.length ? "" : "请选择已有物料或创建新物料需求",
    requestedMaterialName: invalidRequestName ? "请填写需求物料名称" : "",
    requestedMaterialQuantity: invalidQuantity ? "请填写大于 0 的任务所需数量" : "",
    materialNeededBy: invalidNeededBy ? "请填写需要入库时间" : "",
  };
}

function batchTaskFieldError(errors, field) {
  return state.batchTaskEditSubmitted && errors[field] ? `<small class="field-error">${escapeHtml(errors[field])}</small>` : "";
}

function updateBatchTaskEditDraft(field, value) {
  state.batchTaskEditDraft[field] = value;
}

function updateBatchTaskMaterialSelection(key, field, value) {
  const selection = batchTaskMaterialSelections().find((item) => item.key === key);
  if (selection) selection[field] = value;
}

function batchTaskMaterialSearchResults() {
  const query = state.batchTaskMaterialQuery.trim().toLowerCase();
  const selectedMaterialIds = new Set(batchTaskMaterialSelections()
    .filter((selection) => selection.type === "existing")
    .map((selection) => selection.materialId));
  return batchTaskProjectMaterials()
    .filter((material) => {
      if (!query) return false;
      if (selectedMaterialIds.has(material.id)) return false;
      return [material.id, material.name, material.specification, material.reuseRule]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    })
    .sort((a, b) => {
      const readyWeight = (material) => materialRisk(material) === "clear" ? 1 : 0;
      return readyWeight(b) - readyWeight(a)
        || a.name.localeCompare(b.name, "zh-Hans-CN");
    })
    .slice(0, 8);
}

function batchTaskMaterialSearchHasExactMatch(query = state.batchTaskMaterialQuery) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return batchTaskProjectMaterials().some((material) => [material.id, material.name]
    .filter(Boolean)
    .some((value) => String(value).trim().toLowerCase() === normalized));
}

function renderBatchTaskMaterialCard(selection, errors) {
  const material = selection.type === "existing" ? batchTaskProjectMaterials().find((item) => item.id === selection.materialId) : null;
  const title = material?.name ?? selection.name;
  const imageCaption = material?.imageUrl ? material.imageUrl.replace("mock://materials/", "") : "暂无图片";
  const statusLabel = selection.type === "new" ? "待采购" : selection.ready === false ? "待匹配" : "可用";
  const statusClass = selection.type === "new" || selection.ready === false ? "待处理" : "可用";
  return `
    <div class="selected-material selected-material-detail" data-batch-task-material-key="${escapeAttr(selection.key)}">
      <figure class="selected-material-image ${material?.imageUrl ? "has-image" : ""}">
        <div>${material?.imageUrl ? "物料图片" : "物料图片待补充"}</div>
        <figcaption>${escapeHtml(imageCaption)}</figcaption>
      </figure>
      <div class="selected-material-body">
        <div class="selected-material-title">
          <span class="${badgeClass(statusClass)}">${escapeHtml(statusLabel)}</span>
          <strong>${escapeHtml(title)}</strong>
        </div>
        <div class="selected-material-facts">
          <div>
            <span>物料 ID</span>
            <strong>${escapeHtml(material?.id ?? "待生成")}</strong>
          </div>
          <div>
            <span>库存数量</span>
            <strong>${material ? `${material.stockQuantity ?? 0}${material.unit ?? "件"}` : "待采购"}</strong>
          </div>
          <label class="selected-material-quantity">
            <span>任务所需数量</span>
            <input type="number" min="1" data-action="batch-task-material-selection" data-key="${escapeAttr(selection.key)}" data-field="quantity" value="${escapeAttr(selection.quantity ?? "1")}" />
            ${batchTaskFieldError(errors, "requestedMaterialQuantity")}
          </label>
        </div>
      </div>
      <button class="secondary selected-material-remove" data-action="remove-batch-task-material-selection" data-key="${escapeAttr(selection.key)}">移除</button>
    </div>
  `;
}

function renderBatchTaskNewMaterialRequest(selection, errors) {
  return `
    <div class="new-material-request active single-task-new-material-request" data-batch-task-material-key="${escapeAttr(selection.key)}">
      <div class="material-search-head">
        <div>
          <span>提交物料需求</span>
          <small>保存后这条导入任务会带待采购物料，确认导入后交给物料管理员处理。</small>
        </div>
        <button class="secondary" data-action="remove-batch-task-material-selection" data-key="${escapeAttr(selection.key)}">移除</button>
      </div>
      <div class="new-material-request-grid">
        <label>需求物料名称
          <input data-action="batch-task-material-selection" data-key="${escapeAttr(selection.key)}" data-field="name" value="${escapeAttr(selection.name)}" placeholder="例如 浅口陶瓷碗" />
          ${batchTaskFieldError(errors, "requestedMaterialName")}
        </label>
        <label>需求数量
          <input type="number" min="1" data-action="batch-task-material-selection" data-key="${escapeAttr(selection.key)}" data-field="quantity" value="${escapeAttr(selection.quantity ?? "1")}" />
          ${batchTaskFieldError(errors, "requestedMaterialQuantity")}
        </label>
        <label>需要入库时间
          <input type="datetime-local" data-action="batch-task-material-selection" data-key="${escapeAttr(selection.key)}" data-field="neededBy" value="${escapeAttr(selection.neededBy ?? "2026-05-23T10:00")}" />
          ${batchTaskFieldError(errors, "materialNeededBy")}
        </label>
        <label class="wide">规格或备注
          <input data-action="batch-task-material-selection" data-key="${escapeAttr(selection.key)}" data-field="spec" value="${escapeAttr(selection.spec ?? "")}" placeholder="颜色、尺寸、禁用材质、是否可替代" />
        </label>
      </div>
    </div>
  `;
}

function renderBatchTaskMaterialPicker(errors) {
  const results = batchTaskMaterialSearchResults();
  const selections = batchTaskMaterialSelections();
  const query = state.batchTaskMaterialQuery.trim();
  const canCreateMaterial = Boolean(query) && !batchTaskMaterialSearchHasExactMatch(query);
  return `
    <div class="material-search-picker ${state.batchTaskEditSubmitted && errors.materialId ? "invalid" : ""}">
      <div class="material-search-head">
        <span>${requiredLabel("任务物料")}</span>
      </div>
      <input data-action="batch-task-material-query" value="${escapeAttr(state.batchTaskMaterialQuery)}" placeholder="输入物料名称搜索或创建，例如 浅口陶瓷碗" />
      ${selections.length ? `
        <div class="single-task-material-stack">
          ${selections.map((selection) => selection.type === "new"
            ? renderBatchTaskNewMaterialRequest(selection, errors)
            : renderBatchTaskMaterialCard(selection, errors)).join("")}
        </div>
      ` : ""}
      ${batchTaskFieldError(errors, "materialId")}
      ${query ? `
        <div class="material-search-results">
          ${results.map((material) => `
            <button data-action="select-batch-task-material" data-id="${escapeAttr(material.id)}">
              <span class="${badgeClass(materialRisk(material) === "clear" ? "可用" : "待处理")}">${materialRisk(material) === "clear" ? "可用" : "未就绪"}</span>
              <strong>${escapeHtml(material.name)}</strong>
              <small>${escapeHtml(material.id)} · ${escapeHtml(material.specification)}</small>
            </button>
          `).join("")}
          ${canCreateMaterial ? `
            <button class="create-material-option" data-action="select-new-batch-task-material" data-name="${escapeAttr(query)}">
              <span class="${badgeClass("待处理")}">创建新物料</span>
              <strong>${escapeHtml(query)}</strong>
              <small>提交物料需求</small>
            </button>
          ` : ""}
          ${results.length || canCreateMaterial ? "" : `<div class="empty-state">输入物料名称后显示可选物料。</div>`}
        </div>
      ` : ""}
    </div>
  `;
}

function renderBatchPreviewRow(row, selectedId) {
  const targetEffectiveHours = batchRowTargetEffectiveHours(row);
  return `
    <div class="batch-preview-row ${row.id === selectedId ? "selected" : ""}" role="row" data-batch-import-row-id="${escapeAttr(row.id)}">
      <span class="${badgeClass(batchImportRowBadgeValue(row))}">${escapeHtml(batchImportRowLabel(row))}</span>
      <div class="task-row-main">
        <small class="task-pool-task-id">${escapeHtml(row.normalized.taskId)}</small>
        <strong>${escapeHtml(batchImportTitle(row))}</strong>
      </div>
      <small>${targetEffectiveHours}h</small>
      <small>${escapeHtml(batchImportDescription(row))}</small>
      <div class="task-row-main">
        <span class="${badgeClass(batchImportMaterialStatus(row) === "已匹配" ? "可用" : "待处理")}">${escapeHtml(batchImportMaterialStatus(row))}</span>
        <small>${escapeHtml(batchImportMaterialList(row) || "未抽取")}</small>
      </div>
    </div>
  `;
}

function openBatchTaskEdit(row) {
  state.batchTaskEditDraft = {
    rowId: row.id,
    title: batchImportTitle(row),
    description: batchImportDescription(row),
    sceneL1: batchImportSceneL1(row),
    sceneL2: batchImportSceneL2(row),
    sop: batchImportSop(row),
    materialSelections: cloneBatchMaterialSelections(row),
  };
  state.batchTaskMaterialQuery = "";
  state.batchTaskEditSubmitted = false;
}

function saveBatchTaskEdit(rowId) {
  const row = batchImportRowById(rowId);
  if (!row) return;
  state.batchTaskEditSubmitted = true;
  const errors = batchTaskEditErrors();
  if (Object.values(errors).some(Boolean)) {
    return;
  }
  state.batchImportRowOverrides[row.id] = {
    ...batchImportOverride(row),
    title: state.batchTaskEditDraft.title.trim(),
    description: state.batchTaskEditDraft.description.trim(),
    sceneL1: state.batchTaskEditDraft.sceneL1.trim() || "家庭",
    sceneL2: state.batchTaskEditDraft.sceneL2.trim() || "待确认",
    sop: state.batchTaskEditDraft.sop.trim(),
    materialSelections: batchTaskMaterialSelections().map((selection) => ({
      key: selection.key,
      type: selection.type,
      materialId: selection.materialId || "",
      name: selection.name || "",
      quantity: String(Math.max(1, Number.parseInt(selection.quantity, 10) || 1)),
      neededBy: selection.neededBy || "2026-05-23T10:00",
      spec: selection.spec || "",
      ready: selection.type === "existing" ? true : selection.ready === true,
    })),
  };
  discardBatchTaskEditDraft();
  log(`${batchImportTitle(row)} 已更新，任务明细表已同步。`);
}

function setBatchImportDecision(rowId, decision) {
  const row = batchImportRowById(rowId);
  if (!row) return;
  state.batchImportRowOverrides[row.id] = {
    ...batchImportOverride(row),
    importDecision: decision === "reject" ? "reject" : "force",
  };
  state.selectedBatchImportRowId = row.id;
  const title = batchImportTitle(row);
  log(decision === "reject"
    ? `${title} 已拒绝导入。`
    : `${title} 已标记为仍要导入。`);
}

function renderBatchTaskEditPanel(row) {
  const draft = state.batchTaskEditDraft;
  const errors = batchTaskEditErrors(draft);
  return `
    <aside class="task-pool-detail-panel task-edit-panel batch-task-edit-panel" aria-label="编辑导入任务">
      <div class="task-pool-detail-head">
        <span class="${badgeClass("待处理")}">编辑导入任务</span>
        <h4>${escapeHtml(batchImportTitle(batchImportRowById(row.id) ?? row))}</h4>
        <small>#${escapeHtml(row.id)}</small>
      </div>
      <div class="task-form-grid batch-task-edit-grid">
        <label class="${state.batchTaskEditSubmitted && errors.title ? "invalid" : ""}"><span>${requiredLabel("任务名称")}</span>
          <input data-action="batch-task-edit-field" data-field="title" value="${escapeAttr(draft.title)}" />
          ${batchTaskFieldError(errors, "title")}
        </label>
        <label><span>一级域</span>
          <input data-action="batch-task-edit-field" data-field="sceneL1" value="${escapeAttr(draft.sceneL1)}" />
        </label>
        <label><span>二级域</span>
          <input data-action="batch-task-edit-field" data-field="sceneL2" value="${escapeAttr(draft.sceneL2)}" />
        </label>
        <label class="wide ${state.batchTaskEditSubmitted && errors.description ? "invalid" : ""}"><span>${requiredLabel("任务描述")}</span>
          <textarea data-action="batch-task-edit-field" data-field="description">${escapeHtml(draft.description)}</textarea>
          ${batchTaskFieldError(errors, "description")}
        </label>
        <div class="wide">
          ${renderBatchTaskMaterialPicker(errors)}
        </div>
        <label class="wide">SOP
          <textarea data-action="batch-task-edit-field" data-field="sop" placeholder="选填：采集步骤、镜头要求、失败判定等">${escapeHtml(draft.sop)}</textarea>
        </label>
      </div>
      <div class="action-row">
        <button data-action="save-batch-task-edit" data-id="${escapeAttr(row.id)}">保存任务</button>
        <button class="secondary" data-action="cancel-batch-task-edit">取消</button>
      </div>
    </aside>
  `;
}

function taskPoolCounts(rows) {
  return {
    total: rows.length,
    completed: rows.filter((row) => taskPoolCompletionStatus(row) === "已完成").length,
    pending: rows.filter((row) => taskPoolCompletionStatus(row) !== "已完成").length,
    belowTarget: rows.filter((row) => taskPoolDisplayStatus(row) === "未达目标时长").length,
    missingSop: rows.filter((row) => !taskPoolSop(row)).length,
    missingMaterial: rows.filter((row) => !taskPoolMaterialReady(row)).length,
    assignedStation: rows.filter((row) => row.workstation).length,
  };
}

function taskPoolReadiness(row) {
  return taskPoolDisplayStatus(row);
}

function taskPoolDisplayStatus(row) {
  if (taskPoolCompletionStatus(row) === "已完成") return "已完成";
  return taskPoolIncompleteReason(row);
}

function taskPoolIncompleteReason(row) {
  if (taskPoolTaskStatus(row) === "不可用") return "不可用";
  if (!row.keepRecommendation) return "待审核";
  if (!taskPoolMaterialReady(row)) return "待物料";
  if (!taskPoolSop(row)) return "缺SOP";
  if (row.workstation) return "未达目标时长";
  return "待排期";
}

function taskPoolOverride(row) {
  return state.taskMaterialOverrides[row.id] ?? {};
}

function taskPoolTaskName(row) {
  return taskPoolOverride(row).name ?? row.name ?? row.summaryName ?? "";
}

function taskPoolDescription(row) {
  return taskPoolOverride(row).description ?? row.standardDescription ?? "";
}

function taskPoolSop(row) {
  return taskPoolOverride(row).sop ?? row.sop ?? "";
}

function taskPoolCollectionStatus(row) {
  return taskPoolCompletionStatus(row);
}

function normalizeTaskCompletionStatus(status) {
  if (["已完成", "已采集", "已提交", "结果已回流"].includes(status)) return "已完成";
  return "未完成";
}

function taskPoolRawCompletionStatus(row) {
  return taskPoolOverride(row).collectionStatus ?? row.collectionStatus ?? "";
}

function taskPoolCompletionStatus(row) {
  const overrideStatus = taskPoolOverride(row).collectionStatus;
  if (overrideStatus) return normalizeTaskCompletionStatus(overrideStatus);
  if (taskPoolTaskStatus(row) === "不可用") return "未完成";
  const metrics = taskPoolEffectiveMetrics(row);
  if (metrics.current >= metrics.target) return "已完成";
  const rawStatus = taskPoolRawCompletionStatus(row);
  return rawStatus === "已完成" ? "已完成" : "未完成";
}

function taskPoolTaskStatus(row) {
  return taskPoolOverride(row).taskStatus ?? "可用";
}

function taskPoolMaterialList(row) {
  return taskPoolOverride(row).materialList ?? row.materialList ?? "";
}

function taskPoolMaterialStatus(row) {
  return taskPoolOverride(row).status ?? row.materialStatus ?? (taskPoolMaterialList(row) ? "物料 ready" : "物料未 ready");
}

function taskPoolMaterialReady(row) {
  const status = taskPoolMaterialStatus(row);
  return Boolean(taskPoolMaterialList(row)) && !status.includes("待") && !status.includes("未") && !status.includes("缺");
}

function taskPoolEffectiveMetrics(row) {
  if (row.batchImportPreview) {
    const target = Number.parseFloat(row.targetEffectiveHours) || BATCH_IMPORT_EFFECTIVE_HOURS;
    return { current: 0, target, progress: 0 };
  }
  const explicitTarget = Number.parseFloat(row.targetEffectiveHours);
  const { currentEffectiveHours, targetEffectiveHours } = excelTaskEffectiveHours(row);
  const target = Math.max(0.1, explicitTarget || Number(targetEffectiveHours) || 0.1);
  const current = Math.max(0, Number(currentEffectiveHours) || 0);
  const progress = Math.min(100, Math.round((current / Math.max(target, 0.1)) * 100));
  return { current, target, progress };
}

function taskPoolMaterialItems(row) {
  const materialList = taskPoolMaterialList(row).replace(/（待采购）$/, "");
  return materialList
    .split(/[、,，;；]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function renderTaskPoolEffectiveProgress(row) {
  const metrics = taskPoolEffectiveMetrics(row);
  return `
    <div class="task-pool-effective-progress" aria-label="已采集有效时长">
      <div class="effective-progress-label">
        <span>已采集 / 目标</span>
        <b>${formatHours(metrics.current)}h / ${formatHours(metrics.target)}h</b>
      </div>
      <div class="progress-line"><span style="width: ${metrics.progress}%"></span></div>
    </div>
  `;
}

function renderTaskPoolMaterialPlaceholders(row) {
  const items = taskPoolMaterialItems(row);
  if (!items.length) return `<div class="media-placeholder-grid"><div class="media-placeholder">物料图片待补充</div></div>`;
  return `
    <div class="media-placeholder-grid">
      ${items.map((item) => `<figure class="media-placeholder material-media-placeholder"><div>${row.hasMaterialImage ? "物料图" : "物料图片待补充"}</div><figcaption>${escapeHtml(item)}</figcaption></figure>`).join("")}
    </div>
  `;
}

function renderTaskPoolVideoPlaceholder(row) {
  return `
    <div class="task-video-placeholder">
      <div>操作视频 placeholder</div>
      <small>${escapeHtml(taskPoolTaskName(row))}</small>
    </div>
  `;
}

function taskPoolEditVideoFiles(rowId) {
  return state.taskMaterialOverrides[rowId]?.videoFiles ?? [];
}

function handleTaskEditVideoFiles(rowId, files) {
  const row = excelTaskPoolRows.find((item) => item.id === rowId);
  if (!row || !files?.length) return;
  const allFiles = Array.from(files);
  const incoming = allFiles
    .filter(isVideoFile)
    .map((file) => ({
      name: file.name || `task-video-${Date.now()}.mp4`,
      size: file.size || 0,
      type: file.type || "video",
    }));
  if (!incoming.length) {
    log("任务操作视频只接收 MP4、MOV、MKV、M4V、AVI 或 WEBM。");
    return;
  }
  state.taskMaterialOverrides[rowId] = {
    ...taskPoolOverride(row),
    videoFiles: incoming,
  };
  const rejected = allFiles.length - incoming.length;
  log(`${taskPoolTaskName(row)} 已重新上传 ${incoming.length} 个任务操作视频${rejected ? `，跳过 ${rejected} 个非视频文件` : ""}。`);
}

function openTaskMaterialEdit(row) {
  state.taskMaterialEditDraft = {
    rowId: row.id,
    name: taskPoolTaskName(row),
    description: taskPoolDescription(row),
    materialName: taskPoolMaterialList(row),
    materialSelections: taskEditSelectionsFromRow(row),
    requestedQuantity: "1",
    neededBy: "2026-05-23T10:00",
    sop: taskPoolSop(row),
    collectionStatus: taskPoolCollectionStatus(row),
    taskStatus: taskPoolTaskStatus(row),
  };
  state.taskMaterialEditQuery = "";
}

function materialNameWithoutQuantity(value = "") {
  return String(value)
    .replace(/（待采购）$/, "")
    .replace(/[×x*]\s*\d+.*$/, "")
    .trim();
}

function materialQuantityFromText(value = "") {
  const match = String(value).match(/[×x*]\s*(\d+)/);
  return match ? String(Math.max(1, Number.parseInt(match[1], 10) || 1)) : "1";
}

function taskEditSelectionsFromRow(row) {
  const linkTaskId = taskPoolLinkTaskId(row);
  const linkedSelections = taskMaterialLinksForTask(linkTaskId)
    .map((link) => {
      const material = state.materials.find((item) => item.id === link.materialId);
      if (!material) return null;
      return {
        key: `task-edit-existing-${material.id}`,
        type: "existing",
        materialId: material.id,
        quantity: String(Math.max(1, Number.parseInt(link.requiredQuantity ?? link.quantityPer100 ?? 1, 10) || 1)),
      };
    })
    .filter(Boolean);
  if (linkedSelections.length) return linkedSelections;
  return taskPoolMaterialItems(row).map((item, index) => {
    const name = materialNameWithoutQuantity(item);
    const quantity = materialQuantityFromText(item);
    const material = state.materials.find((candidate) => (
      candidate.projectId === state.projectId
      && [candidate.name, candidate.id].some((value) => value?.trim().toLowerCase() === name.toLowerCase())
    ));
    if (material) {
      return {
        key: `task-edit-existing-${material.id}-${index}`,
        type: "existing",
        materialId: material.id,
        quantity,
      };
    }
    return {
      key: `task-edit-new-existing-${Date.now()}-${index}`,
      type: "new",
      name,
      quantity,
      neededBy: "2026-05-23T10:00",
      spec: "",
    };
  });
}

function taskMaterialEditSelections(draft = state.taskMaterialEditDraft) {
  return singleTaskMaterialSelections(draft);
}

function updateTaskMaterialEditSelection(key, field, value) {
  const selection = taskMaterialEditSelections().find((item) => item.key === key);
  if (selection) selection[field] = value;
}

function taskMaterialEditErrors(draft = state.taskMaterialEditDraft) {
  const selections = taskMaterialEditSelections(draft);
  const invalidQuantity = selections.some((selection) => {
    const value = Number.parseInt(selection.quantity, 10);
    return !Number.isFinite(value) || value <= 0;
  });
  return {
    requestedMaterialName: selections.some((selection) => selection.type === "new" && !selection.name.trim()) ? "请填写需求物料名称" : "",
    requestedMaterialQuantity: invalidQuantity ? "请填写大于 0 的任务所需数量" : "",
    materialNeededBy: selections.some((selection) => selection.type === "new" && !selection.neededBy) ? "请填写需要入库时间" : "",
  };
}

function taskPoolLinkTaskId(row) {
  if (tasks.some((task) => task.id === row.id)) return row.id;
  if (String(row.id).startsWith(excelScheduleTaskPrefix)) return row.id;
  return `${excelScheduleTaskPrefix}${row.id}`;
}

function selectedTaskEditMaterialList(row, selections) {
  if (!selections.length) return taskPoolMaterialList(row);
  return selections.map((selection) => {
    const quantity = Math.max(1, Number.parseInt(selection.quantity, 10) || 1);
    if (selection.type === "existing") {
      const material = state.materials.find((item) => item.id === selection.materialId);
      return `${material?.name ?? selection.materialId}×${quantity}`;
    }
    return `${selection.name.trim()}×${quantity}（待采购）`;
  }).join("、");
}

function syncTaskEditMaterialLinks(row, existingSelections) {
  if (!existingSelections.length) return;
  const linkTaskId = taskPoolLinkTaskId(row);
  for (let index = taskMaterialLinks.length - 1; index >= 0; index -= 1) {
    if (taskMaterialLinks[index].taskId === linkTaskId) taskMaterialLinks.splice(index, 1);
  }
  existingSelections.forEach((selection) => {
    const requiredQuantity = Math.max(1, Number.parseInt(selection.quantity, 10) || 1);
    taskMaterialLinks.push({
      taskId: linkTaskId,
      materialId: selection.materialId,
      requiredQuantity,
      quantityPer100: requiredQuantity,
      lossFactor: 1,
      reviewStatus: "approved",
      bindingVersion: 1,
      reviewReason: "任务台账编辑时选择已有物料，系统自动更新关系。",
    });
  });
}

function saveTaskMaterialEdit(rowId) {
  const row = excelTaskPoolRows.find((item) => item.id === rowId);
  if (!row) return;
  const selections = taskMaterialEditSelections();
  const existingSelections = selections.filter((selection) => selection.type === "existing");
  const newMaterialRequests = selections.filter((selection) => selection.type === "new");
  const errors = taskMaterialEditErrors();
  const requiredMissing = Object.values(errors).filter(Boolean);
  if (requiredMissing.length) {
    log(`任务物料编辑缺少必填字段：${requiredMissing.join("、")}。`);
    return;
  }
  const hasMaterialSelection = selections.length > 0;
  const currentMaterialList = taskPoolMaterialList(row);
  const override = {
    ...taskPoolOverride(row),
    name: state.taskMaterialEditDraft.name.trim() || row.name,
    description: state.taskMaterialEditDraft.description.trim(),
    sop: state.taskMaterialEditDraft.sop.trim(),
    collectionStatus: normalizeTaskCompletionStatus(state.taskMaterialEditDraft.collectionStatus),
    taskStatus: state.taskMaterialEditDraft.taskStatus || "可用",
  };
  if (hasMaterialSelection) {
    const materialList = selectedTaskEditMaterialList(row, selections);
    syncTaskEditMaterialLinks(row, existingSelections);
    state.taskMaterialOverrides[rowId] = {
      ...override,
      materialList,
      status: newMaterialRequests.length ? "待采购物料" : "物料已确认",
    };
    newMaterialRequests.forEach((selection) => {
      createMaterialPurchaseRequest({
        materialName: selection.name,
        specification: selection.spec,
        requestedQuantity: selection.quantity,
        neededBy: selection.neededBy,
        taskId: rowId,
        source: "任务台账编辑",
      });
    });
    log(`${taskPoolTaskName(row)} 已更新物料：${materialList}。`);
  } else if (currentMaterialList) {
    state.taskMaterialOverrides[rowId] = {
      ...override,
      materialList: currentMaterialList,
      status: taskPoolMaterialStatus(row),
    };
    log(`${taskPoolTaskName(row)} 已更新。`);
  } else {
    state.taskMaterialOverrides[rowId] = { ...override, materialList: "", status: "物料未 ready" };
    log(`${taskPoolTaskName(row)} 已更新，当前没有绑定物料。`);
  }
  state.taskMaterialEditDraft = taskEditDraftDefaults();
  state.taskMaterialEditQuery = "";
}

function taskEditDraftDefaults() {
  return {
    rowId: "",
    name: "",
    description: "",
    materialName: "",
    materialSelections: [],
    requestedQuantity: "1",
    neededBy: "2026-05-23T10:00",
    sop: "",
    collectionStatus: "未完成",
    taskStatus: "可用",
  };
}

function markTaskPoolRowUnavailable(rowId) {
  const row = excelTaskPoolRows.find((item) => item.id === rowId);
  if (!row) return;
  state.taskMaterialOverrides[rowId] = {
    ...taskPoolOverride(row),
    taskStatus: "不可用",
    collectionStatus: "未完成",
  };
  log(`${taskPoolTaskName(row)} 已标记为不可用，不能继续采集或排期。`);
}

function taskPoolStatusOptions() {
  const detailStatuses = Array.from(new Set(excelTaskPoolRows.map((row) => taskPoolDisplayStatus(row))))
    .filter((status) => !["已完成", "未完成"].includes(status))
    .sort((a, b) => a.localeCompare(b, "zh-Hans-CN"));
  return [
    { value: "all", label: "全部状态" },
    { value: "已完成", label: "已完成" },
    { value: "未完成", label: "未完成" },
    ...detailStatuses.map((status) => ({ value: status, label: status })),
  ];
}

function taskPoolStationOptions() {
  return [
    { value: "all", label: "全部工位" },
    { value: "unassigned", label: "未排工位" },
    ...Array.from(new Set(excelTaskPoolRows.map((row) => row.workstation).filter(Boolean)))
      .sort((a, b) => a.localeCompare(b, "zh-Hans-CN"))
      .map((station) => ({ value: station, label: station })),
  ];
}

function taskPoolMaterialOptions() {
  return [
    { value: "all", label: "全部物料" },
    { value: "with-material", label: "有物料" },
    { value: "missing-material", label: "缺物料" },
  ];
}

function taskPoolSopOptions() {
  return [
    { value: "all", label: "全部 SOP" },
    { value: "with-sop", label: "有 SOP" },
    { value: "missing-sop", label: "缺 SOP" },
  ];
}

function taskPoolSortValue(row, key) {
  if (key === "id") return Number.parseInt(row.id, 10) || row.id;
  if (key === "status") return taskPoolDisplayStatus(row);
  if (key === "task") return Number.parseInt(row.id, 10) || row.id;
  if (key === "description") return taskPoolDescription(row);
  if (key === "material") return taskPoolMaterialList(row);
  if (key === "sop") return taskPoolSop(row) ? 1 : 0;
  if (key === "station") return row.workstation || "";
  if (key === "collectedHours") return taskPoolEffectiveMetrics(row).current;
  if (key === "effectiveProgress") return taskPoolEffectiveMetrics(row).progress;
  return row.id;
}

function compareTaskPoolRows(a, b) {
  const direction = state.taskPoolSortDir === "desc" ? -1 : 1;
  const left = taskPoolSortValue(a, state.taskPoolSortKey);
  const right = taskPoolSortValue(b, state.taskPoolSortKey);
  if (typeof left === "number" && typeof right === "number") return (left - right) * direction;
  return String(left).localeCompare(String(right), "zh-Hans-CN", { numeric: true }) * direction;
}

function taskPoolFilteredRows() {
  const query = state.taskPoolQuery.trim().toLowerCase();
  return excelTaskPoolRows
    .filter((row) => {
      if (query) {
        const haystack = [row.id, taskPoolTaskName(row), row.summaryName, taskPoolDescription(row), taskPoolMaterialList(row), taskPoolSop(row)]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (state.taskPoolStatusFilter !== "all") {
        if (["已完成", "未完成"].includes(state.taskPoolStatusFilter)) {
          if (taskPoolCompletionStatus(row) !== state.taskPoolStatusFilter) return false;
        } else if (taskPoolDisplayStatus(row) !== state.taskPoolStatusFilter) {
          return false;
        }
      }
      if (state.taskPoolStationFilter !== "all") {
        const stationKey = row.workstation || "unassigned";
        if (stationKey !== state.taskPoolStationFilter) return false;
      }
      if (state.taskPoolMaterialFilter === "with-material" && !taskPoolMaterialReady(row)) return false;
      if (state.taskPoolMaterialFilter === "missing-material" && taskPoolMaterialReady(row)) return false;
      if (state.taskPoolSopFilter === "with-sop" && !taskPoolSop(row)) return false;
      if (state.taskPoolSopFilter === "missing-sop" && taskPoolSop(row)) return false;
      return true;
    })
    .sort(compareTaskPoolRows);
}

function setTaskPoolSort(key) {
  if (state.taskPoolSortKey === key) {
    state.taskPoolSortDir = state.taskPoolSortDir === "asc" ? "desc" : "asc";
  } else {
    state.taskPoolSortKey = key;
    state.taskPoolSortDir = "asc";
  }
  state.taskPoolPage = 1;
}

function resetTaskPoolFilters() {
  state.taskPoolQuery = "";
  state.taskPoolStatusFilter = "all";
  state.taskPoolStationFilter = "all";
  state.taskPoolMaterialFilter = "all";
  state.taskPoolSopFilter = "all";
  state.taskPoolPage = 1;
}

function renderPreservingMainScroll(afterRestore) {
  const scrollTop = app.querySelector("main")?.scrollTop ?? 0;
  render();
  const restore = () => {
    const main = app.querySelector("main");
    if (main) main.scrollTop = scrollTop;
  };
  restore();
  requestAnimationFrame(() => {
    restore();
    if (typeof afterRestore === "function") afterRestore();
  });
}

function moveSelectedTaskPoolRow(offset) {
  const rows = taskPoolFilteredRows();
  if (!rows.length) return false;
  const currentIndex = rows.findIndex((row) => row.id === state.selectedTaskPoolRowId);
  const nextIndex = currentIndex === -1
    ? 0
    : Math.max(0, Math.min(rows.length - 1, currentIndex + offset));
  if (nextIndex === currentIndex) return false;
  state.selectedTaskPoolRowId = rows[nextIndex].id;
  state.taskMaterialEditDraft = taskEditDraftDefaults();
  return true;
}

function scrollSelectedTaskPoolRowIntoView() {
  requestAnimationFrame(() => {
    const selectedRow = Array.from(app.querySelectorAll("[data-task-pool-row-id]"))
      .find((row) => row.dataset.taskPoolRowId === state.selectedTaskPoolRowId);
    selectedRow?.scrollIntoView({ block: "nearest" });
  });
}

function moveSelectedBatchImportRow(offset) {
  const rows = batchImportFilteredRows();
  if (!rows.length) return false;
  const currentIndex = rows.findIndex((row) => row.id === state.selectedBatchImportRowId);
  const nextIndex = currentIndex === -1
    ? 0
    : Math.max(0, Math.min(rows.length - 1, currentIndex + offset));
  if (nextIndex === currentIndex) return false;
  state.selectedBatchImportRowId = rows[nextIndex].id;
  state.batchTaskEditDraft = batchTaskEditDraftDefaults();
  state.batchTaskMaterialQuery = "";
  state.batchTaskEditSubmitted = false;
  state.batchImportPage = Math.floor(nextIndex / TASK_LIST_PAGE_SIZE) + 1;
  return true;
}

function scrollSelectedBatchImportRowIntoView() {
  const selectedRow = Array.from(app.querySelectorAll("[data-batch-import-row-id]"))
    .find((row) => row.dataset.batchImportRowId === state.selectedBatchImportRowId);
  selectedRow?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function focusBatchPreviewPanel() {
  const panel = app.querySelector("[data-batch-preview-panel]");
  if (!panel) return;
  try {
    panel.focus({ preventScroll: true });
  } catch {
    panel.focus();
  }
}

function renderBatchImportDecisionAction(row) {
  const importRowId = row.importRowId ?? row.id;
  const isImportable = row.importGroup === "ready";
  return actionButton({
    label: isImportable ? "拒绝导入该任务" : "仍要导入该任务",
    action: "set-batch-import-decision",
    permission: "decideCandidate",
    className: isImportable ? "danger-action" : "secondary",
    attrs: {
      id: importRowId,
      decision: isImportable ? "reject" : "force",
    },
  });
}

function renderTaskPoolHeader(key, label, control = "") {
  const active = state.taskPoolSortKey === key;
  const sortLabel = active ? (state.taskPoolSortDir === "asc" ? "升序" : "降序") : "排序";
  return `
    <div class="task-pool-th-stack">
      <button class="${active ? "active" : ""}" data-action="set-task-pool-sort" data-key="${escapeAttr(key)}">
        <span>${escapeHtml(label)}</span>
        <small>${sortLabel}</small>
      </button>
      ${control}
    </div>
  `;
}

function renderTaskPoolFilterSelect(field, options, selectedValue) {
  return `<select data-action="task-pool-filter" data-field="${escapeAttr(field)}">${selectOptions(options, selectedValue)}</select>`;
}

function renderTaskPoolLedger() {
  const rows = taskPoolFilteredRows();
  const pageInfo = paginatedRows(rows, state.taskPoolPage);
  const visibleRows = pageInfo.rows;
  const counts = taskPoolCounts(excelTaskPoolRows);
  const selected = visibleRows.find((row) => row.id === state.selectedTaskPoolRowId) ?? visibleRows[0] ?? rows[0] ?? null;
  return `
    <section class="task-pool-standalone task-pool-main" aria-label="任务池">
      <div class="task-pool-ledger-summary">
        ${metricCard("全部任务", counts.total, "")}
        ${metricCard("已完成", counts.completed, "")}
        ${metricCard("未完成", counts.pending, "", counts.pending ? "attention" : "")}
        ${metricCard("未达目标时长", counts.belowTarget, "", counts.belowTarget ? "attention" : "")}
        ${metricCard("缺物料", counts.missingMaterial, "", counts.missingMaterial ? "attention" : "")}
        ${metricCard("缺SOP", counts.missingSop, "", counts.missingSop ? "attention" : "")}
      </div>
      <div class="task-pool-ledger-layout">
        <article class="task-pool-ledger-panel">
          <div class="task-pool-ledger-meta">
            <strong>正式任务台账</strong>
            <button class="secondary" data-action="reset-task-pool-filters">清空筛选</button>
          </div>
          <div class="task-pool-ledger-scroll">
            <table class="task-pool-ledger-table">
              <thead>
                <tr>
                  <th>${renderTaskPoolHeader("status", "状态", renderTaskPoolFilterSelect("taskPoolStatusFilter", taskPoolStatusOptions(), state.taskPoolStatusFilter))}</th>
                  <th>${renderTaskPoolHeader("task", "任务", `<input data-action="task-pool-query" value="${escapeAttr(state.taskPoolQuery)}" placeholder="搜任务ID、任务名称、物料、SOP" />`)}</th>
                  <th>${renderTaskPoolHeader("description", "标准描述")}</th>
                  <th>${renderTaskPoolHeader("material", "物料", renderTaskPoolFilterSelect("taskPoolMaterialFilter", taskPoolMaterialOptions(), state.taskPoolMaterialFilter))}</th>
                  <th>${renderTaskPoolHeader("sop", "SOP", renderTaskPoolFilterSelect("taskPoolSopFilter", taskPoolSopOptions(), state.taskPoolSopFilter))}</th>
                  <th>${renderTaskPoolHeader("collectedHours", "已采集小时数")}</th>
                  <th>${renderTaskPoolHeader("effectiveProgress", "已采集有效时长")}</th>
                </tr>
              </thead>
              <tbody>
                ${visibleRows.map((row) => renderTaskPoolLedgerRow(row, selected?.id)).join("") || `<tr><td colspan="7">${empty("没有符合当前筛选条件的任务")}</td></tr>`}
              </tbody>
            </table>
          </div>
          ${renderListPagination("task-pool", pageInfo, "正式任务")}
        </article>
        ${renderTaskPoolDetail(selected)}
      </div>
    </section>
  `;
}

function renderTaskPoolLedgerRow(row, selectedId) {
  const readiness = taskPoolReadiness(row);
  const materialReady = taskPoolMaterialReady(row);
  const materialText = taskPoolMaterialList(row) || "缺物料";
  const materialStatus = materialReady ? "物料 ready" : "物料未 ready";
  const collectionStatus = taskPoolCompletionStatus(row);
  const effectiveMetrics = taskPoolEffectiveMetrics(row);
  return `
    <tr class="${row.id === selectedId ? "selected" : ""}" data-task-pool-row-id="${escapeAttr(row.id)}">
      <td>
        <span class="${badgeClass(readiness)}">${escapeHtml(readiness)}</span>
        ${readiness !== collectionStatus ? `<small>${escapeHtml(collectionStatus)}</small>` : ""}
      </td>
      <td class="task-pool-task-cell">
        <small class="task-pool-task-id">#${escapeHtml(row.id)}</small>
        <strong>${escapeHtml(taskPoolTaskName(row))}</strong>
      </td>
      <td class="task-pool-desc-cell">${escapeHtml(taskPoolDescription(row) || "未填写标准描述")}</td>
      <td class="task-pool-material-cell">
        <div class="task-pool-material-inline">
          <span class="material-ready-dot ${materialReady ? "ready" : "not-ready"}" title="${escapeAttr(materialStatus)}" aria-label="${escapeAttr(materialStatus)}"></span>
          <strong>${escapeHtml(materialText)}</strong>
        </div>
      </td>
      <td><span class="${badgeClass(taskPoolSop(row) ? "可用" : "待处理")}">${taskPoolSop(row) ? "有 SOP" : "缺 SOP"}</span></td>
      <td class="task-pool-hours-cell">${formatHours(effectiveMetrics.current)}h</td>
      <td class="task-pool-progress-cell">${renderTaskPoolEffectiveProgress(row)}</td>
    </tr>
  `;
}

function renderTaskPoolDetail(row, options = {}) {
  const showActions = options.showActions ?? true;
  if (!row) {
    return `
      <aside class="task-pool-detail-panel">
        ${empty("选择一条任务查看详情")}
      </aside>
    `;
  }
  if (row.batchImportPreview && state.batchTaskEditDraft.rowId === row.id) return renderBatchTaskEditPanel(row);
  const materialEditOpen = state.taskMaterialEditDraft.rowId === row.id;
  if (materialEditOpen) return renderTaskEditPanel(row);
  const readiness = taskPoolReadiness(row);
  const collectionStatus = taskPoolCompletionStatus(row);
  const materialReady = taskPoolMaterialReady(row);
  const metrics = taskPoolEffectiveMetrics(row);
  const taskUnavailable = taskPoolTaskStatus(row) === "不可用";
  const batchPreviewActions = row.batchImportPreview
    ? `<div class="action-row">
        ${renderBatchImportDecisionAction(row)}
        <button class="secondary" data-action="open-batch-task-edit" data-id="${escapeAttr(row.id)}">编辑任务</button>
      </div>`
    : "";
  const metaItems = row.batchImportPreview
    ? [
      ["一级域", row.sceneL1 || "家庭"],
      ["二级域", row.sceneL2 || "待确认"],
      ["有效时长", `${formatHours(metrics.current)}h / ${formatHours(metrics.target)}h`],
    ]
    : [
      ["任务状态", taskPoolTaskStatus(row)],
      ["已采集小时数", `${formatHours(metrics.current)}h`],
      ["有效时长", `${formatHours(metrics.current)}h / ${formatHours(metrics.target)}h`],
    ];
  return `
    <aside class="task-pool-detail-panel ${row.batchImportPreview ? "batch-task-detail-card" : ""}" aria-label="任务详情">
      <div class="task-pool-detail-head">
        <span class="${badgeClass(readiness)}">${escapeHtml(readiness)}</span>
        ${collectionStatus !== readiness ? `<span class="${badgeClass(collectionStatus)}">${escapeHtml(collectionStatus)}</span>` : ""}
        <h4>${escapeHtml(taskPoolTaskName(row))}</h4>
        <small>#${escapeHtml(row.id)}</small>
      </div>
      <dl class="compact-dl task-pool-detail-dl">
        ${metaItems.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
      </dl>
      <div class="task-pool-detail-block">
        <strong>标准描述</strong>
        <p>${escapeHtml(taskPoolDescription(row) || "未填写标准描述")}</p>
      </div>
      <div class="task-pool-detail-block">
        <strong>物料清单</strong>
        <p class="task-pool-material-summary">
          <span>${escapeHtml(taskPoolMaterialList(row) || "缺物料")}</span>
          <span class="material-ready-dot ${materialReady ? "ready" : "not-ready"}" title="${escapeAttr(materialReady ? "物料 ready" : "物料未 ready")}" aria-label="${escapeAttr(materialReady ? "物料 ready" : "物料未 ready")}"></span>
        </p>
        ${renderTaskPoolMaterialPlaceholders(row)}
      </div>
      <div class="task-pool-detail-block">
        <strong>SOP</strong>
        <p>${escapeHtml(taskPoolSop(row) || "缺 SOP，发布前需要补齐采集步骤和失败判定。")}</p>
        ${renderTaskPoolVideoPlaceholder(row)}
      </div>
      ${showActions ? `<div class="action-row">
        <button class="secondary" data-action="open-task-material-edit" data-id="${escapeAttr(row.id)}">编辑任务</button>
        <button class="danger-action" data-action="mark-task-unavailable" data-id="${escapeAttr(row.id)}" ${taskUnavailable ? "disabled" : ""}>${taskUnavailable ? "已标记不可用" : "标记为不可用"}</button>
      </div>` : batchPreviewActions}
    </aside>
  `;
}

function renderTaskEditPanel(row) {
  const draft = state.taskMaterialEditDraft;
  const videoFiles = taskPoolEditVideoFiles(row.id);
  const totalVideoSize = videoFiles.reduce((sum, file) => sum + file.size, 0);
  const materialErrors = taskMaterialEditErrors(draft);
  return `
    <aside class="task-pool-detail-panel task-edit-panel" aria-label="编辑任务">
      <div class="task-pool-detail-head">
        <span class="${badgeClass(taskPoolTaskStatus(row))}">${escapeHtml(taskPoolTaskStatus(row))}</span>
        <h4>编辑任务</h4>
        <small>#${escapeHtml(row.id)} · ${escapeHtml(taskPoolTaskName(row))}</small>
      </div>
      <p class="task-edit-panel-note">可调整任务名称、描述、物料、SOP 和状态；未命中物料会生成待采购需求。</p>
      <div class="new-material-request-grid">
        <label>任务名称
          <input data-action="task-material-edit-input" data-field="name" value="${escapeAttr(draft.name || taskPoolTaskName(row))}" placeholder="输入任务名称" />
        </label>
        <label>任务状态
          <select data-action="task-material-edit-input" data-field="taskStatus">${selectOptions([
            { value: "可用", label: "可用" },
            { value: "不可用", label: "不可用" },
          ], draft.taskStatus || taskPoolTaskStatus(row))}</select>
        </label>
        <label>完成状态
          <select data-action="task-material-edit-input" data-field="collectionStatus">${selectOptions([
            { value: "未完成", label: "未完成" },
            { value: "已完成", label: "已完成" },
          ], draft.collectionStatus || taskPoolCollectionStatus(row))}</select>
        </label>
        <label class="wide">标准描述
          <textarea data-action="task-material-edit-input" data-field="description" placeholder="输入任务标准描述">${escapeHtml(draft.description || taskPoolDescription(row))}</textarea>
        </label>
        <div class="wide">
          ${renderMaterialSearchPicker(projectContext(), materialErrors, {
            draft,
            query: state.taskMaterialEditQuery,
            queryAction: "task-material-edit-query",
            selectAction: "select-task-edit-material",
            createAction: "select-new-task-edit-material",
            selectionAction: "task-edit-material-selection",
            removeAction: "remove-task-edit-material-selection",
            submitted: false,
            label: "任务物料",
          })}
        </div>
        <label class="wide">SOP
          <textarea data-action="task-material-edit-input" data-field="sop" placeholder="输入任务 SOP">${escapeHtml(draft.sop || taskPoolSop(row))}</textarea>
        </label>
        <label class="upload-dropzone task-edit-video-dropzone wide" data-dropzone="task-edit-video" data-row-id="${escapeAttr(row.id)}">
          <input type="file" accept="video/*,.mp4,.mov,.mkv,.m4v,.avi,.webm" multiple data-action="task-edit-video-input" data-row-id="${escapeAttr(row.id)}" />
          <span>${videoFiles.length ? "继续拖拽或点击重新上传任务操作视频" : "重新上传任务操作视频"}</span>
          <small>${videoFiles.length ? `${videoFiles.length} 个视频 · ${formatFileSize(totalVideoSize)}` : "支持 MP4、MOV、MKV、M4V、AVI、WEBM"}</small>
        </label>
      </div>
      ${videoFiles.length ? `
        <div class="submission-file-list task-edit-video-list">
          ${videoFiles.map((file) => `
            <span>
              <b>${escapeHtml(file.name)}</b>
              <small>${escapeHtml(file.type)} · ${formatFileSize(file.size)}</small>
            </span>
          `).join("")}
        </div>
      ` : ""}
      <div class="action-row">
        <button data-action="save-task-material-edit" data-id="${escapeAttr(row.id)}">保存任务</button>
        <button class="secondary" data-action="cancel-task-material-edit">取消</button>
      </div>
    </aside>
  `;
}

function decisionBadgeLabel(value) {
  return value === "能做" ? "可用" : value === "不能做" ? "不可发布" : "待处理";
}

function candidateDecision(candidate) {
  if (candidate.decisionBand) return candidate.decisionBand;
  if (candidate.extractionStatus === "失败" || candidate.validationErrors.length) return "不能做";
  if (candidate.duplicateRisk === "高" || candidate.similarity >= 90) return "不能做";
  if (candidate.duplicateRisk === "中" || (candidate.constraintScore ?? 0) < 75) return "需人工审核";
  return "能做";
}

function candidateCanEnterReview(candidate) {
  return candidate.extractionStatus !== "失败"
    && !candidate.validationErrors.length
    && candidateDecision(candidate) !== "不能做";
}

function hasTaskMaterialMatch(task) {
  if (task.materialMatchStatus === "未匹配") return false;
  return taskMaterialLinksForTask(task.id).length > 0;
}

function taskReadinessCheck(task, projectMaterials) {
  if (task.status === "不可用" || (task.collectionReadiness === "不可采集" && task.readinessReason === "任务已标记不可用")) {
    return { readiness: "不可采集", reason: "任务已标记不可用" };
  }
  if (!hasTaskMaterialMatch(task)) {
    return { readiness: "不可采集", reason: "未匹配物料" };
  }
  const pendingBinding = taskMaterialLinksForTask(task.id).find((link) => link.reviewStatus && link.reviewStatus !== "approved" && link.reviewStatus !== "已通过");
  if (pendingBinding) {
    return { readiness: "不可采集", reason: `任务物料 v${pendingBinding.bindingVersion ?? 1} ${bindingStatusLabel(pendingBinding.reviewStatus)}` };
  }
  if ((task.constraintStatus ?? "通过") !== "通过") {
    return { readiness: "不可采集", reason: task.constraintStatus ?? "constraint 未通过" };
  }
  if (task.isVirtualExcelTask) {
    const blockedLink = taskMaterialLinksForTask(task.id).find((link) => {
      const material = projectMaterials.find((item) => item.id === link.materialId);
      return !material || materialRisk(material) === "blocked";
    });
    if (blockedLink) {
      const material = projectMaterials.find((item) => item.id === blockedLink.materialId);
      return { readiness: "不可采集", reason: `${material?.name ?? blockedLink.materialId} 不可用或未入库` };
    }
    return { readiness: "可采集", reason: task.readinessReason };
  }
  const plan = { projectId: task.projectId, taskItems: [defaultScheduleTaskItem(task)] };
  const demandRows = materialDemandForPlan(plan, projectMaterials, taskMaterialLinks);
  const blockedRow = demandRows.find((row) => row.shortageQuantity > 0 || materialRisk(row.material) === "blocked");
  if (blockedRow) {
    const status = materialRisk(blockedRow.material) === "blocked" ? materialStatusLabel(blockedRow.material.status) : `缺口 ${blockedRow.shortageQuantity}${blockedRow.unit}`;
    return { readiness: "不可采集", reason: `${blockedRow.name}${status ? `：${status}` : ""}` };
  }
  return { readiness: "可采集", reason: "constraint 和物料可用性均通过" };
}

function refreshTaskReadiness(task, projectMaterials) {
  const check = taskReadinessCheck(task, projectMaterials);
  task.collectionReadiness = check.readiness;
  task.readinessReason = check.reason;
  return check;
}

function projectWorkstations() {
  return Array.from({ length: 12 }, (_, index) => `工位 ${String(index + 1).padStart(2, "0")}`);
}

function scheduleDates(ctx) {
  const plan = primarySchedulePlan(ctx);
  return Array.from({ length: 7 }, (_, index) => {
    return formatInputDate(dateFromInputAtOffset(plan?.startDate ?? "2026-05-22", index));
  });
}

function taskStationNumber(task) {
  const match = task.assignedStation?.match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : 999;
}

function scheduledTasksForCell(ctx, station, date) {
  return ctx.projectTasks
    .filter((task) => task.assignedStation === station && task.scheduledDate === date)
    .sort((a, b) => a.title.localeCompare(b.title, "zh-Hans-CN"));
}

function renderTaskManagementImport(ctx) {
  const counts = taskImportStageCounts(ctx);
  return `
    <article class="task-management-section import-workbench" aria-labelledby="task-import-title">
      <div class="task-section-head">
        <div>
          <span class="section-kicker">Section 1</span>
          <h3 id="task-import-title">批量导入</h3>
          <p>上传 Excel 后自动抽取任务字段，先预览抽取结果，再进入查重、项目 constraint 和物料匹配。</p>
        </div>
        <label class="excel-upload-control">
          <input type="file" accept=".xlsx,.xls,.csv" data-action="task-import-input" />
          <span>上传 Excel</span>
        </label>
      </div>
      <div class="task-management-kpis">
        ${metricCard("抽取成功", counts.extracted, state.taskImportFileName || "最近批次")}
        ${metricCard("抽取失败", counts.failed, "必要字段缺失", counts.failed ? "attention" : "")}
        ${metricCard("待人工审核", counts.review, "查重或 constraint 需确认", counts.review ? "attention" : "")}
        ${metricCard("不能做", counts.blocked, "失败、重复或约束不通过", counts.blocked ? "attention" : "")}
      </div>
      <div class="import-layout">
        <div class="import-batch-list">
          <div class="task-subhead">
            <strong>最近导入批次</strong>
            <small>${state.taskImportFileName ? `当前上传：${escapeHtml(state.taskImportFileName)}` : "当前使用演示批次"}</small>
          </div>
          ${ctx.projectImportBatches.map((batch) => `
            <div class="compact-card">
              <span class="${badgeClass(batch.status)}">${escapeHtml(batch.status)}</span>
              <strong>${escapeHtml(importBatchLabel(batch))}</strong>
              <small>${escapeHtml(batch.source)} · ${escapeHtml(batch.submittedBy)} · ${escapeHtml(batch.receivedAt)}</small>
              <dl class="compact-dl">
                <div><dt>总数</dt><dd>${batch.total}</dd></div>
                <div><dt>候选</dt><dd>${batch.candidateCount}</dd></div>
                <div><dt>重复</dt><dd>${batch.duplicateCount}</dd></div>
                <div><dt>失败</dt><dd>${batch.errorCount}</dd></div>
              </dl>
            </div>
          `).join("") || empty("当前项目暂无导入批次")}
        </div>
        <div class="extraction-preview-table" role="table" aria-label="抽取预览">
          <div class="task-subhead">
            <strong>抽取预览</strong>
            <small>必要字段缺失视为抽取失败；人工修正后才能进入审核。</small>
          </div>
          <div class="extraction-preview-head" role="row">
            <span>抽取</span>
            <span>任务内容</span>
            <span>查重</span>
            <span>Constraint / Score</span>
            <span>物料</span>
            <span>审核</span>
          </div>
          ${ctx.projectCandidates.map((candidate) => renderExtractionPreviewRow(candidate)).join("") || empty("暂无抽取结果")}
        </div>
      </div>
    </article>
  `;
}

function renderExtractionPreviewRow(candidate) {
  const extractionFailed = candidate.extractionStatus === "失败" || candidate.validationErrors.length > 0;
  const decision = candidateDecision(candidate);
  const reviewDisabled = extractionFailed
    ? "必要字段缺失，先人工修正。"
    : decision === "不能做"
      ? "查重或项目 constraint 判定不能做。"
      : "";
  return `
    <div class="extraction-preview-row ${extractionFailed ? "failed" : ""}" role="row">
      <span class="${badgeClass(extractionFailed ? "不可发布" : "可用")}">${extractionFailed ? "失败" : "成功"}</span>
      <div class="task-row-main">
        <strong>${escapeHtml(candidate.title)}</strong>
        <small>${escapeHtml(candidate.externalTaskId || "无外部编号")} · ${escapeHtml(candidate.sceneL1 || "待补充")} / ${escapeHtml(candidate.sceneL2 || "待补充")} · 需求 ${candidate.requiredQuota || "待补充"}</small>
        <small>${candidate.validationErrors.length ? candidate.validationErrors.map(escapeHtml).join("、") : escapeHtml(candidate.requiredFieldStatus ?? "必要字段通过")}</small>
      </div>
      <div>
        <span class="${badgeClass(candidate.duplicateRisk === "高" ? "不可发布" : candidate.duplicateRisk === "中" ? "待处理" : "可用")}">${escapeHtml(candidate.duplicateRisk)}风险</span>
        <small>${candidate.similarity}%${candidate.matchedTaskId ? ` · ${escapeHtml(matchedTaskLabel(candidate.matchedTaskId))}` : ""}</small>
      </div>
      <div>
        <span class="${badgeClass(decisionBadgeLabel(decision))}">${escapeHtml(decision)}</span>
        <small>${escapeHtml(candidate.constraintStatus ?? "未运行")} · ${candidate.constraintScore ?? 0}</small>
      </div>
      <div>
        <span class="${badgeClass(candidate.materialMatchStatus === "已匹配" ? "可用" : "不可发布")}">${escapeHtml(candidate.materialMatchStatus ?? "未匹配")}</span>
        <small>${candidate.materialMatchStatus === "已匹配" ? "可进入物料可用性检查" : "入池前打待人工匹配物料 tag"}</small>
      </div>
      <div class="row-actions">
        ${actionButton({ label: extractionFailed ? "人工修正" : "确认", action: "confirm-candidate-extraction", permission: "decideCandidate", className: "secondary", attrs: { id: candidate.id } })}
        ${actionButton({ label: "通过入池", action: "decide-candidate", permission: "decideCandidate", attrs: { id: candidate.id, decision: "approved" }, disabledReason: reviewDisabled })}
        ${actionButton({ label: "拒绝", action: "decide-candidate", permission: "decideCandidate", className: "danger-action", attrs: { id: candidate.id, decision: decision === "不能做" ? "rejected" : "needs_fix" } })}
      </div>
    </div>
  `;
}

function renderTaskPoolSection(ctx, options = {}) {
  const kicker = options.standalone ? "正式任务池" : "Section 2";
  return `
    <article class="task-management-section" aria-labelledby="task-pool-title">
      <div class="task-section-head">
        <div>
          <span class="section-kicker">${kicker}</span>
          <h3 id="task-pool-title">任务池</h3>
          <p>审核通过后进入任务池；保存状态前重新运行 constraint check 和物料 availability check。</p>
        </div>
        <div class="action-row">
          ${actionButton({ label: "刷新状态", action: "refresh-task-pool", permission: "editSchedule", className: "secondary" })}
        </div>
      </div>
      <div class="task-pool-table" role="table" aria-label="任务池">
        <div class="task-pool-head" role="row">
          <span>完成状态</span>
          <span>任务</span>
          <span>Constraint</span>
          <span>物料匹配</span>
          <span>任务状态</span>
          <span>操作</span>
        </div>
        ${ctx.projectTasks.map((task) => renderTaskPoolRow(task, ctx.projectMaterials)).join("") || empty("当前项目暂无正式任务")}
      </div>
    </article>
  `;
}

function renderTaskPoolRow(task, projectMaterials) {
  const check = taskReadinessCheck(task, projectMaterials);
  const editing = state.editingTaskId === task.id;
  const statusDraft = state.taskStatusDrafts[task.id] ?? task.status;
  const materialStatus = hasTaskMaterialMatch(task) ? "已匹配" : "未匹配";
  return `
    <div class="task-pool-row ${check.readiness === "不可采集" ? "blocked" : ""}" role="row">
      <span class="${badgeClass(check.readiness === "可采集" ? "可用" : "不可发布")}">${check.readiness}</span>
      <div class="task-row-main">
        <strong>${escapeHtml(task.title)}</strong>
        <small>${escapeHtml(taskSourceLabel(task))} · ${escapeHtml(task.sceneL1)} / ${escapeHtml(task.sceneL2)} · ${escapeHtml(task.action)} · 需求 ${task.requiredQuota}</small>
        <small>${escapeHtml(check.reason)}</small>
      </div>
      <div>
        <span class="${badgeClass((task.constraintStatus ?? "通过") === "通过" ? "可用" : "待处理")}">${escapeHtml(task.constraintStatus ?? "通过")}</span>
        <small>Score ${task.constraintScore ?? 80} · ${escapeHtml(task.decisionBand ?? "能做")}</small>
      </div>
      <div>
        <span class="${badgeClass(materialStatus === "已匹配" ? "可用" : "不可发布")}">${materialStatus}</span>
        <small>${escapeHtml(scheduleTaskMaterialNames(task.id, projectMaterials))}</small>
      </div>
      <div>
        ${editing
          ? `<select data-action="task-status-draft" data-id="${escapeAttr(task.id)}">${selectOptions(["可排期", "已排期", "待物料", "下周候补", "暂停"].map((status) => ({ value: status, label: status })), statusDraft)}</select>`
          : `<span class="${badgeClass(task.status)}">${escapeHtml(task.status)}</span>`}
      </div>
      <div class="row-actions">
        ${editing
          ? `${actionButton({ label: "保存", action: "save-task-status", permission: "editSchedule", attrs: { id: task.id } })}<button class="secondary" data-action="cancel-task-status-edit" data-id="${escapeAttr(task.id)}">取消</button>`
          : actionButton({ label: "编辑状态", action: "edit-task-status", permission: "editSchedule", className: "secondary", attrs: { id: task.id } })}
      </div>
    </div>
  `;
}

function renderTaskScheduleSection(ctx) {
  const dates = scheduleDates(ctx);
  const stations = projectWorkstations();
  const readyCount = ctx.projectTasks.filter((task) => taskReadinessCheck(task, ctx.projectMaterials).readiness === "可采集").length;
  return `
    <article class="task-management-section schedule-calendar-section" aria-labelledby="task-schedule-title">
      <div class="task-section-head">
        <div>
          <span class="section-kicker">Section 3</span>
          <h3 id="task-schedule-title">排期</h3>
          <p>按工位和日期批量排期；同一天同一工位可放多个任务，任务块可直接拖动到其他日期或工位。</p>
        </div>
        <div class="action-row">
          ${actionButton({ label: "批量排期", action: "batch-schedule-ready-tasks", permission: "editSchedule" })}
          <span class="handoff-note">${readyCount} 个可采集任务可排入工位</span>
        </div>
      </div>
      <div class="schedule-calendar-wrap" aria-label="工位日历">
        <div class="station-calendar-grid" style="--station-count: ${stations.length}">
          <div class="station-calendar-corner">日期 / 工位</div>
          ${stations.map((station) => `<div class="station-calendar-head">${escapeHtml(station)}</div>`).join("")}
          ${dates.map((date) => `
            <div class="station-date-cell">${escapeHtml(date.slice(5))}</div>
            ${stations.map((station) => renderScheduleCalendarCell(ctx, station, date)).join("")}
          `).join("")}
        </div>
      </div>
      <div class="unscheduled-task-strip">
        <div class="task-subhead">
          <strong>不可排入日历的任务</strong>
          <small>未匹配物料、constraint 未通过或物料不可用时保持不可采集。</small>
        </div>
        ${ctx.projectTasks
          .filter((task) => taskReadinessCheck(task, ctx.projectMaterials).readiness !== "可采集")
          .map((task) => {
            const check = taskReadinessCheck(task, ctx.projectMaterials);
            return `<span>${escapeHtml(task.title)} · ${escapeHtml(check.reason)}</span>`;
          }).join("") || empty("当前没有阻塞任务")}
      </div>
    </article>
  `;
}

function renderScheduleCalendarCell(ctx, station, date) {
  const cellTasks = scheduledTasksForCell(ctx, station, date);
  return `
    <div class="station-calendar-cell" data-schedule-drop="true" data-station="${escapeAttr(station)}" data-date="${escapeAttr(date)}">
      ${cellTasks.map((task) => `
        <div class="scheduled-task-pill" draggable="true" data-schedule-task-id="${escapeAttr(task.id)}" title="拖动到其他日期或工位">
          <strong>${escapeHtml(task.title)}</strong>
          <small>${escapeHtml(task.status)} · ${task.requiredQuota}</small>
          <div class="calendar-adjust-actions" aria-label="局部调整">
            <button class="icon-action" title="前一天" data-action="move-scheduled-task" data-id="${escapeAttr(task.id)}" data-move="prev-day">&lt;</button>
            <button class="icon-action" title="后一天" data-action="move-scheduled-task" data-id="${escapeAttr(task.id)}" data-move="next-day">&gt;</button>
            <button class="icon-action" title="换到上一工位" data-action="move-scheduled-task" data-id="${escapeAttr(task.id)}" data-move="prev-station">^</button>
            <button class="icon-action" title="换到下一工位" data-action="move-scheduled-task" data-id="${escapeAttr(task.id)}" data-move="next-station">v</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderTaskIntake(ctx) {
  if (ctx.project.id !== "vn-tabletop") {
    ensureTaskOpsTabForRole();
    const availableTabs = accessibleTaskOpsTabs();
    return `
      <section class="task-ops-center">
        <div class="task-ops-tabs" aria-label="任务运营中心">
          ${availableTabs.map((tab) => `
            <button class="${state.taskOpsTab === tab.id ? "active" : "secondary"}" data-action="set-task-ops-tab" data-id="${tab.id}">${tab.label}</button>
          `).join("")}
        </div>
        ${renderTaskOpsBody(ctx)}
      </section>
    `;
  }
  if (state.taskManagementPage === "single") return renderSingleTaskEntry(ctx);
  if (state.taskManagementPage === "batch") return renderBatchTaskImportPage(ctx);
  return `
    ${renderTaskManagementHome(ctx)}
  `;
}

function renderTaskOpsBody(ctx) {
  if (state.taskOpsTab === "overview") return renderTaskOpsOverview(ctx);
  if (state.taskOpsTab === "pool") return renderTaskOpsPool(ctx);
  if (state.taskOpsTab === "import") return renderTaskOpsImport(ctx);
  if (state.taskOpsTab === "task-review") return renderTaskOpsReview(ctx);
  if (state.taskOpsTab === "dispatch") return renderTaskOpsDispatch(ctx);
  if (state.taskOpsTab === "uploads") return renderTaskOpsUploads(ctx);
  if (state.taskOpsTab === "quality-review") return renderTaskOpsQuality(ctx);
  if (state.taskOpsTab === "exceptions") return renderTaskOpsExceptions(ctx);
  return "";
}

function taskOpsCounts(ctx) {
  return {
    formalTasks: ctx.projectTasks.length,
    candidates: ctx.projectCandidates.length,
    pendingCandidates: ctx.projectCandidates.filter((item) => item.status === "pending").length,
    duplicateCandidates: ctx.projectCandidates.filter((item) => item.duplicateRisk === "高" || item.status === "duplicate").length,
    dispatches: ctx.projectDispatches.length,
    uploads: ctx.projectSubmissions.length,
    pendingReviews: ctx.projectReviews.filter((review) => ["审核中", "待处理", "驳回"].includes(review.status)).length,
    openIssues: ctx.openIssues.length,
  };
}

function renderTaskOpsOverview(ctx) {
  const counts = taskOpsCounts(ctx);
  const pipeline = [
    { label: "导入查重", count: counts.candidates, tab: "import" },
    { label: "任务审核", count: counts.pendingCandidates, tab: "task-review" },
    { label: "正式任务", count: counts.formalTasks, tab: "pool" },
    { label: "下发工单", count: counts.dispatches, tab: "dispatch" },
    { label: "上传回传", count: counts.uploads, tab: "uploads" },
    { label: "质检审核", count: counts.pendingReviews, tab: "quality-review" },
    { label: "异常闭环", count: counts.openIssues, tab: "exceptions" },
  ];
  return `
    <div class="task-ops-kpis">
      ${metricCard("正式任务", counts.formalTasks, "已进入任务池")}
      ${metricCard("待审核候选", counts.pendingCandidates, "需要任务管理员决策", counts.pendingCandidates ? "attention" : "")}
      ${metricCard("重复风险", counts.duplicateCandidates, "导入查重命中", counts.duplicateCandidates ? "attention" : "")}
      ${metricCard("待质检", counts.pendingReviews, "上传和审核队列")}
      ${metricCard("开放异常", counts.openIssues, "需闭环处理", counts.openIssues ? "attention" : "")}
    </div>
    <article class="panel-card task-ops-flow-panel">
      <h3>任务运营流转</h3>
      <div class="task-ops-flow">
        ${pipeline.map(({ label, count, tab }, index) => `
          <button class="${state.taskOpsTab === tab ? "active" : "secondary"}" ${taskOpsJumpAttrs(tab)}>
            <b>${index + 1}</b>
            <span>${label}<small>${taskOpsStageHint(tab)}</small></span>
            <strong>${count}</strong>
          </button>
        `).join("")}
      </div>
    </article>
    <div class="content-grid two">
      <article class="panel-card">
        <h3>任务管理员待审核</h3>
        ${ctx.projectCandidates.filter((item) => item.status === "pending").slice(0, 3).map((candidate) => renderCandidateMini(candidate)).join("") || empty("任务管理员当前没有待审核候选任务")}
      </article>
      <article class="panel-card">
        <h3>异常来源</h3>
        ${ctx.openIssues.slice(0, 3).map((issue) => `
          <div class="work-card">
            <span class="${badgeClass(issueStatusDisplay(issue.status))}">${issueStatusDisplay(issue.status)}</span>
            <strong>${escapeHtml(issue.summary)}</strong>
            <small>${escapeHtml(issue.source)} · ${escapeHtml(issue.owner)} · ${relatedEntityLabel(issue.relatedId)}</small>
          </div>
        `).join("") || empty("当前项目没有开放异常")}
      </article>
    </div>
  `;
}

function renderCandidateMini(candidate) {
  return `
    <div class="work-card">
      <span class="${badgeClass(candidate.status === "pending" ? "待处理" : candidateStatusLabel(candidate.status))}">${candidateStatusLabel(candidate.status)}</span>
      <strong>${escapeHtml(candidate.title)}</strong>
      <small>${escapeHtml(candidateSourceLabel(candidate))} · ${escapeHtml(candidate.sceneL1)} - ${escapeHtml(candidate.sceneL2 || "待补充")} · 相似度 ${candidate.similarity}%</small>
    </div>
  `;
}

function candidateStatusLabel(status) {
  return {
    pending: "待审核",
    approved: "已批准",
    rejected: "已拒绝",
    duplicate: "重复任务",
    needs_fix: "需修正",
  }[status] ?? status;
}

function renderTaskOpsPool(ctx) {
  return `
    <div class="content-grid two">
      <article class="panel-card">
        <h3>正式任务池</h3>
        ${ctx.projectTasks.map((task) => `
          <div class="work-card">
            <span class="${badgeClass(task.status)}">${task.status}</span>
            <strong>${escapeHtml(task.title)}</strong>
            <small>${escapeHtml(taskSourceLabel(task))} · ${escapeHtml(task.sceneL1)} - ${escapeHtml(task.sceneL2)} · 需求 ${task.requiredQuota}</small>
            <div class="action-row">
              ${actionButton({ label: "设为可排期", action: "approve-task", permission: "approveTask", attrs: { id: task.id } })}
              <button class="secondary" data-action="jump" data-module="schedule-dispatch">去排期</button>
            </div>
          </div>
        `).join("") || empty("当前项目暂无正式任务")}
      </article>
      <article class="panel-card">
        <h3>候选任务池</h3>
        ${ctx.projectCandidates.map((candidate) => renderCandidateMini(candidate)).join("") || empty("当前项目暂无候选任务")}
        <div class="form-mock">
          <label>提交方<input value="${state.roleId === "ops-lead" ? "运营组长" : "产品/运营/供应商"}" readonly /></label>
          <label>外部任务编号<input value="供应商任务示例" readonly /></label>
          <label>入池状态<input value="字段校验、查重和候选审核后才能发布" readonly /></label>
          ${actionButton({ label: "提交任务清单", action: "mock-log", permission: "submitTaskList", attrs: { message: "已提交外部任务申请，等待任务管理员审核" } })}
        </div>
      </article>
    </div>
  `;
}

function renderTaskOpsImport(ctx) {
  return `
    <div class="content-grid two">
      <article class="panel-card">
        <h3>导入批次</h3>
        ${ctx.projectImportBatches.map((batch) => `
          <div class="work-card">
            <span class="${badgeClass(batch.status)}">${batch.status}</span>
            <strong>${escapeHtml(importBatchLabel(batch))}</strong>
            <small>${escapeHtml(batch.source)} · ${escapeHtml(batch.submittedBy)} · ${batch.receivedAt}</small>
            <dl class="compact-dl">
              <div><dt>总数</dt><dd>${batch.total}</dd></div>
              <div><dt>候选</dt><dd>${batch.candidateCount}</dd></div>
              <div><dt>重复</dt><dd>${batch.duplicateCount}</dd></div>
              <div><dt>错误</dt><dd>${batch.errorCount}</dd></div>
            </dl>
            <button class="secondary" ${taskOpsJumpAttrs("task-review", "task-admin")}>查看候选审核</button>
          </div>
        `).join("") || empty("当前项目暂无导入批次")}
      </article>
      <article class="panel-card">
        <h3>查重与校验结果</h3>
        ${ctx.projectCandidates.map((candidate) => `
          <div class="dedupe-row risk-${candidate.duplicateRisk}">
            <div>
              <span class="${badgeClass(candidate.duplicateRisk === "高" ? "不可发布" : candidate.duplicateRisk === "中" ? "待处理" : "可用")}">${candidate.duplicateRisk}风险</span>
              <strong>${escapeHtml(candidate.title)}</strong>
              <small>${escapeHtml(candidateSourceLabel(candidate))} · 相似度 ${candidate.similarity}%${candidate.matchedTaskId ? ` · ${escapeHtml(matchedTaskLabel(candidate.matchedTaskId))}` : ""}</small>
            </div>
            <small>${candidate.validationErrors.length ? candidate.validationErrors.map(escapeHtml).join("、") : "字段校验通过"}</small>
          </div>
        `).join("") || empty("暂无查重结果")}
      </article>
    </div>
  `;
}

function renderTaskOpsReview(ctx) {
  return `
    <div class="task-review-list">
      ${ctx.projectCandidates.map((candidate) => `
        <article class="review-candidate-card">
          <div>
            <span class="${badgeClass(candidate.status === "approved" ? "通过" : candidate.status === "duplicate" || candidate.status === "rejected" ? "驳回" : "待处理")}">${candidateStatusLabel(candidate.status)}</span>
            <strong>${escapeHtml(candidate.title)}</strong>
            <small>${escapeHtml(candidateSourceLabel(candidate))} · ${escapeHtml(candidate.sceneL1)} - ${escapeHtml(candidate.sceneL2 || "待补充")} · 需求 ${candidate.requiredQuota || "待补充"}</small>
          </div>
          <dl class="compact-dl">
            <div><dt>导入批次</dt><dd>${escapeHtml(candidateImportLabel(candidate))}</dd></div>
            <div><dt>重复风险</dt><dd>${candidate.duplicateRisk}</dd></div>
            <div><dt>相似度</dt><dd>${candidate.similarity}%</dd></div>
            <div><dt>校验错误</dt><dd>${candidate.validationErrors.length}</dd></div>
          </dl>
          <div class="candidate-errors">
            ${candidate.validationErrors.length ? candidate.validationErrors.map((error) => `<span>${escapeHtml(error)}</span>`).join("") : "<span>字段校验通过</span>"}
          </div>
          <div class="action-row">
            ${actionButton({ label: "批准入池", action: "decide-candidate", permission: "decideCandidate", attrs: { id: candidate.id, decision: "approved" }, disabledReason: candidate.validationErrors.length ? "校验错误修正后才能批准。" : "" })}
            ${actionButton({ label: "标记重复", action: "decide-candidate", permission: "decideCandidate", className: "secondary", attrs: { id: candidate.id, decision: "duplicate" } })}
            ${actionButton({ label: "退回修正", action: "decide-candidate", permission: "decideCandidate", className: "secondary", attrs: { id: candidate.id, decision: "needs_fix" } })}
            ${actionButton({ label: "拒绝", action: "decide-candidate", permission: "decideCandidate", className: "danger-action", attrs: { id: candidate.id, decision: "rejected" } })}
          </div>
        </article>
      `).join("") || empty("当前项目没有候选任务")}
    </div>
  `;
}

function renderTaskOpsDispatch(ctx) {
  return `
    <div class="content-grid two">
      <article class="panel-card">
        <h3>工单下发</h3>
        ${ctx.projectOrders.map((order) => {
          const canRelease = canReleaseWorkOrder(order, ctx.projectMaterials, taskMaterialLinks, ctx.projectSchedules);
          const dispatchCount = dispatchesForOrder(order.id).length;
          return `
          <div class="work-card">
            <span class="${badgeClass(order.status)}">${order.status}</span>
            <strong>${escapeHtml(order.title)}</strong>
            <small>${escapeHtml(order.target)} · 计划 ${order.plannedQuota} · 完成 ${order.completedQuota} · 派工 ${dispatchCount}</small>
            <div class="action-row">
              ${actionButton({ label: order.status === "待发布" ? "发布工单" : "更新发布状态", action: "publish-work-order", permission: "publishWorkOrder", attrs: { id: order.id }, disabledReason: canRelease ? "" : "发布前检查未通过，先处理物料或阻塞项。" })}
              ${actionButton({ label: "生成派工任务", action: "release-dispatches", permission: "releaseDispatches", className: "secondary", attrs: { id: order.id }, disabledReason: canRelease ? "" : "发布前检查未通过，派工任务暂不生成。" })}
              ${dispatchCount ? `<button class="secondary" data-action="jump" data-role="ops-lead" data-module="execution">进入现场执行</button>` : ""}
            </div>
          </div>
        `;
        }).join("") || empty("当前项目没有工单")}
      </article>
      <article class="panel-card">
        <h3>派工任务进度</h3>
        <div class="action-row">
          ${actionButton({ label: "批量重派异常", action: "bulk-dispatch-action", permission: "bulkDispatchAction", attrs: { kind: "requeue" } })}
          ${actionButton({ label: "批量取消待生成", action: "bulk-dispatch-action", permission: "bulkDispatchAction", className: "secondary", attrs: { kind: "cancel" } })}
        </div>
        ${ctx.projectDispatches.map((dispatch, index) => `
          <div class="dispatch-row">
            <div>
              <span class="${badgeClass(dispatch.status === "异常" ? "驳回" : dispatch.status === "执行中" ? "采集中" : "待处理")}">${escapeHtml(dispatch.status)}</span>
              <strong>${escapeHtml(formatDispatchTitle(dispatch, index))}</strong>
              <small>${escapeHtml(relatedEntityLabel(dispatch.taskId))} · ${escapeHtml(dispatch.team)} · ${escapeHtml(dispatch.assignee)}</small>
            </div>
            <div class="progress-cell">
              ${progressBar(Math.round((dispatch.completedQuota / Math.max(dispatch.targetQuota, 1)) * 100))}
              <span>${dispatch.completedQuota}/${dispatch.targetQuota}</span>
            </div>
            <button class="secondary" data-action="jump" data-role="ops-lead" data-module="execution">查看现场执行</button>
          </div>
        `).join("") || empty("当前项目没有派工任务")}
      </article>
    </div>
  `;
}

function selectedSubmissionTask(ctx) {
  const fallbackTask = ctx.projectTasks[0];
  if (!fallbackTask) {
    state.selectedSubmissionTaskId = "";
    return null;
  }
  const selectedTask = ctx.projectTasks.find((task) => task.id === state.selectedSubmissionTaskId) ?? fallbackTask;
  if (state.selectedSubmissionTaskId !== selectedTask.id) state.selectedSubmissionTaskId = selectedTask.id;
  return selectedTask;
}

function submissionUploadKey(taskId, projectId = state.projectId) {
  return `${projectId}:${taskId}`;
}

function submissionFilesForTask(taskId) {
  return state.submissionFiles[submissionUploadKey(taskId)] ?? [];
}

function submissionTaskStats(ctx, task) {
  const taskSubmissions = ctx.projectSubmissions.filter((submission) => submission.taskId === task.id);
  const latestSubmission = taskSubmissions[0];
  const pendingReviews = ctx.projectReviews.filter((review) => review.taskId === task.id && ["审核中", "待处理", "驳回"].includes(review.status));
  return {
    batchCount: taskSubmissions.length,
    submittedFiles: taskSubmissions.reduce((sum, submission) => sum + submission.fileCount, 0),
    pendingReviews: pendingReviews.length,
    latestStatus: latestSubmission?.status ?? task.status,
  };
}

function formatFileSize(bytes = 0) {
  if (!bytes) return "大小未知";
  if (bytes < 1024 * 1024) return `${Math.max(Math.round(bytes / 1024), 1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(bytes >= 10 * 1024 * 1024 ? 0 : 1)} MB`;
}

function renderSubmissionTaskOption(ctx, task, selectedTaskId) {
  const stats = submissionTaskStats(ctx, task);
  const pendingFiles = submissionFilesForTask(task.id);
  const selected = task.id === selectedTaskId;
  return `
    <button class="submission-task-item ${selected ? "active" : ""}" data-action="select-submission-task" data-id="${escapeAttr(task.id)}">
      <div>
        <span class="${badgeClass(stats.latestStatus)}">${escapeHtml(stats.latestStatus)}</span>
        <strong>${escapeHtml(task.title)}</strong>
        <small>${escapeHtml(task.sceneL1)} · ${escapeHtml(task.sceneL2)} · 需求 ${task.requiredQuota}</small>
      </div>
      <small>${pendingFiles.length ? `待提交 ${pendingFiles.length} 个视频` : `已提交 ${stats.submittedFiles} 文件 · ${stats.pendingReviews} 待审`}</small>
    </button>
  `;
}

function renderSubmissionUploadWorkbench(ctx) {
  const selectedTask = selectedSubmissionTask(ctx);
  if (!selectedTask) {
    return `
      <article class="panel-card submission-upload-panel">
        <h3>按项目-任务提交</h3>
        ${empty("当前项目还没有可提交的任务")}
      </article>
    `;
  }
  const selectedFiles = submissionFilesForTask(selectedTask.id);
  const selectedStats = submissionTaskStats(ctx, selectedTask);
  const totalSize = selectedFiles.reduce((sum, file) => sum + file.size, 0);
  const canSubmit = selectedFiles.length > 0;
  return `
    <article class="panel-card submission-upload-panel">
      <div class="submission-panel-head">
        <div>
          <h3>按项目-任务提交</h3>
          <small>${escapeHtml(ctx.project.name)} · 按项目和任务提交到质检</small>
        </div>
        <span class="${badgeClass(canSubmit ? "待处理" : "采集中")}">${canSubmit ? "待提交" : "待拖入视频"}</span>
      </div>
      <div class="submission-workspace">
        <div class="submission-task-list" aria-label="项目任务提交列表">
          ${ctx.projectTasks.map((task) => renderSubmissionTaskOption(ctx, task, selectedTask.id)).join("")}
        </div>
        <div class="submission-detail-card">
          <div>
            <span class="${badgeClass(selectedStats.latestStatus)}">${escapeHtml(selectedStats.latestStatus)}</span>
            <strong>${escapeHtml(selectedTask.title)}</strong>
            <small>任务名称/编号：${escapeHtml(selectedTask.externalTaskId || selectedTask.id)} · ${escapeHtml(selectedTask.action)}</small>
          </div>
          <dl class="compact-dl submission-meta">
            <div><dt>项目</dt><dd>${escapeHtml(ctx.project.name)}</dd></div>
            <div><dt>已提交</dt><dd>${selectedStats.batchCount} 批</dd></div>
            <div><dt>文件</dt><dd>${selectedStats.submittedFiles}</dd></div>
            <div><dt>待审</dt><dd>${selectedStats.pendingReviews}</dd></div>
          </dl>
          <div class="submission-checks" aria-label="提交前校验">
            <span class="done">项目已选择</span>
            <span class="done">任务已选择</span>
            <span class="${selectedFiles.length ? "done" : ""}">视频文件</span>
            <span class="${selectedFiles.length ? "done" : ""}">可入质检</span>
          </div>
          <label class="upload-dropzone submission-dropzone" data-dropzone="submission-video" data-task-id="${escapeAttr(selectedTask.id)}">
            <input type="file" accept="video/*,.mp4,.mov,.mkv,.m4v,.avi,.webm" multiple data-action="submission-video-input" data-task-id="${escapeAttr(selectedTask.id)}" />
            <span>${selectedFiles.length ? "继续拖拽视频或点击添加" : "拖拽视频到这里，或点击选择文件"}</span>
            <small>${selectedFiles.length ? `${selectedFiles.length} 个视频 · ${formatFileSize(totalSize)}` : "支持 MP4、MOV、MKV、M4V、AVI、WEBM"}</small>
          </label>
          ${selectedFiles.length ? `
            <div class="submission-file-list">
              ${selectedFiles.map((file) => `
                <span>
                  <b>${escapeHtml(file.name)}</b>
                  <small>${escapeHtml(file.type)} · ${formatFileSize(file.size)}</small>
                </span>
              `).join("")}
            </div>
          ` : ""}
          <div class="action-row">
            ${actionButton({
              label: "提交到质检",
              action: "submit-task-video-batch",
              permission: "submitTaskVideoBatch",
              attrs: { "task-id": selectedTask.id },
              disabledReason: canSubmit ? "" : "先拖入本任务的视频文件。",
            })}
            ${currentProject().kind === "field"
              ? actionButton({ label: "登记外部链接", action: "submit-external-batch", permission: "submitExternalBatch", className: "secondary" })
              : ""}
            <button class="secondary" ${moduleJumpAttrs("issues", "task-admin")}>查看问题处理</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderSubmissionStatusPanel(ctx) {
  const title = state.roleId === "collector" ? "我的提交回执" : "批次回传状态";
  const hint = state.roleId === "collector"
    ? "采集员只查看自己已提交批次的回执和补传状态，提交动作在采集任务卡内完成。"
    : "只查看批次、文件状态和审核入口，不处理上传动作。";
  const reviewStatusAction = state.roleId === "collector"
    ? `<small class="handoff-note">已流转给质检审核员，采集员不进入质检页。</small>`
    : `<button class="secondary" ${moduleJumpAttrs("issues", "task-admin")}>查看问题处理</button>`;
  return `
    <article class="panel-card submission-upload-panel">
      <div class="submission-panel-head">
        <div>
          <h3>${title}</h3>
          <small>${hint}</small>
        </div>
        <span class="${badgeClass(ctx.projectSubmissions.length ? "质检中" : "待提交")}">${ctx.projectSubmissions.length} 批</span>
      </div>
      ${ctx.projectSubmissions.map((submission) => `
        <div class="work-card">
          <span class="${badgeClass(submission.status)}">${escapeHtml(submission.status)}</span>
          <strong>${escapeHtml(submissionBatchLabel(submission))}</strong>
          <small>${escapeHtml(relatedEntityLabel(submission.taskId))} · ${escapeHtml(submission.method)} · ${submission.fileCount} 文件 · 预计 ${submission.expectedHours} 小时</small>
          <div class="action-row">
            ${reviewStatusAction}
          </div>
        </div>
      `).join("") || empty("当前项目还没有提交批次")}
    </article>
  `;
}

function renderTaskOpsUploads(ctx) {
  return `
    <div class="submission-page">
      ${state.roleId === "collector" ? renderSubmissionUploadWorkbench(ctx) : renderSubmissionStatusPanel(ctx)}
      <div class="content-grid two">
      <article class="panel-card">
        <h3>上传回传</h3>
        ${ctx.projectSubmissions.map((submission) => `
          <div class="work-card">
            <span class="${badgeClass(submission.status)}">${submission.status}</span>
            <strong>${escapeHtml(submissionBatchLabel(submission))}</strong>
            <small>${escapeHtml(relatedEntityLabel(submission.taskId))} · ${escapeHtml(submission.method)} · ${submission.fileCount} 文件 · 预计 ${submission.expectedHours} 小时</small>
            ${submission.link ? `<small>${escapeHtml(submission.link)} · 提取码 ${escapeHtml(submission.accessCode)}</small>` : ""}
            <div class="action-row">
              ${actionButton({ label: "重新校验", action: "retry-upload-verify", permission: "retryUploadVerify", attrs: { id: submission.id } })}
              <button class="secondary" ${taskOpsJumpAttrs("quality-review", "reviewer")}>进入质检审核</button>
            </div>
          </div>
        `).join("") || empty("当前项目还没有上传批次")}
      </article>
      <article class="panel-card">
        <h3>回传校验队列</h3>
        ${ctx.projectSubmissions.map((submission) => `
          <div class="work-card">
            <span class="${badgeClass(submission.status === "质检不通过" ? "驳回" : "审核中")}">${submission.status === "质检不通过" ? "校验异常" : "等待质检"}</span>
            <strong>${escapeHtml(submissionBatchLabel(submission))}</strong>
            <small>文件数 ${submission.fileCount} · 状态会同步到质检审核和异常闭环</small>
          </div>
        `).join("") || empty("暂无校验队列")}
      </article>
      </div>
    </div>
  `;
}

function renderTaskOpsQuality(ctx) {
  return `
    <div class="quality-review-list">
      ${ctx.projectReviews.map((review) => {
        const submission = state.submissions.find((item) => item.id === review.submissionId);
        const rejectReason = state.reviewRejectDrafts[review.id] ?? "";
        return `
          <article class="review-candidate-card">
            <div>
              <span class="${badgeClass(review.status)}">${escapeHtml(review.status)}</span>
              <strong>${escapeHtml(reviewRecordLabel(review))}</strong>
              <small>${escapeHtml(review.reviewer)} · ${escapeHtml(review.decision || "待决策")} · ${escapeHtml(relatedEntityLabel(review.taskId))}</small>
            </div>
            <div class="candidate-errors">
              <span>${review.reason ? escapeHtml(review.reason) : "抽样中，驳回时必须填写原因"}</span>
            </div>
            <label class="review-reason-field compact">
              驳回原因
              <textarea data-action="review-reason-input" data-id="${escapeAttr(review.id)}" placeholder="驳回前填写原因、样本或证据">${escapeHtml(rejectReason)}</textarea>
            </label>
            <div class="action-row">
              ${actionButton({ label: "通过", action: "approve-review", permission: "reviewSubmission", attrs: { id: review.id } })}
              ${actionButton({ label: "驳回并回流", action: "reject-review", permission: "reviewSubmission", className: "danger-action", attrs: { id: review.id }, disabledReason: rejectReason.trim() ? "" : "驳回前必须填写原因。" })}
              ${actionButton({ label: "重开审核", action: "reopen-review", permission: "reopenReview", className: "secondary", attrs: { id: review.id } })}
              <button class="secondary" ${taskOpsJumpAttrs("exceptions", "task-admin")}>看异常</button>
            </div>
          </article>
        `;
      }).join("") || empty("当前项目没有质检记录")}
    </div>
  `;
}

function renderTaskOpsExceptions(ctx) {
  return `
    <div class="issue-workspace task-ops-issues">
      <div class="issue-kpis">
        ${issueStatusFlow.map((status) => `
          <div>
            <span>${status}</span>
            <strong>${state.issues.filter((issue) => issue.projectId === ctx.project.id && issueStatusDisplay(issue.status) === status).length}</strong>
          </div>
        `).join("")}
      </div>
      ${renderIssueIntake(ctx)}
      <article class="panel-card issue-list-panel">
        <div class="issue-panel-head">
          <div>
            <h3>任务异常池</h3>
            <small>导入、下发、上传、质检、标注都回到这里处理。</small>
          </div>
          <span class="${badgeClass(ctx.openIssues.length ? "待分派" : "已关闭")}">${ctx.openIssues.length} 个开放</span>
        </div>
        ${ctx.openIssues.map((issue) => issueRow(issue)).join("") || empty("当前项目没有开放异常")}
      </article>
    </div>
  `;
}

function defaultScheduleTaskItem(task) {
  return {
    taskId: task.id,
    weeklyQuota: task.requiredQuota || 1,
    priority: task.status === "下周候补" ? "中" : "高",
    plannedHours: estimatePlanItemHours(task.requiredQuota || 1),
    status: task.status,
  };
}

function scheduleTaskReadinessLabel(taskId, plan, projectMaterials) {
  return taskMaterialReady(taskId, plan, projectMaterials, taskMaterialLinks) ? "可发布" : "待物料";
}

function scheduleTaskMaterialNames(taskId, projectMaterials) {
  const materialIds = taskMaterialLinksForTask(taskId).map((link) => link.materialId);
  return materialIds
    .map((materialId) => projectMaterials.find((material) => material.id === materialId)?.name ?? materialId)
    .join("、") || "无需物料";
}

function filteredScheduleTaskPickerTasks(plan, projectMaterials) {
  const query = state.scheduleTaskPickerQuery.trim().toLowerCase();
  return schedulableTasksForProject(plan.projectId).filter((task) => {
    if (!query) return true;
    const haystack = [
      task.id,
      task.title,
      task.externalTaskId,
      task.sceneL1,
      task.sceneL2,
      task.action,
      task.status,
      scheduleTaskMaterialNames(task.id, projectMaterials),
    ].filter(Boolean).join(" ").toLowerCase();
    return haystack.includes(query);
  });
}

function renderScheduleTaskPickerRow(task, draft, projectMaterials) {
  const selected = Boolean(draftTaskItem(draft, task.id));
  const item = draftTaskItem(draft, task.id) ?? defaultScheduleTaskItem(task);
  const hypotheticalPlan = {
    ...draft,
    taskItems: selected ? draft.taskItems : [...(draft.taskItems ?? []), item],
  };
  const readiness = scheduleTaskReadinessLabel(task.id, hypotheticalPlan, projectMaterials);
  return `
    <div class="schedule-task-row ${selected ? "selected" : ""}">
      <label class="schedule-task-check">
        <input type="checkbox" data-action="schedule-task-toggle" data-task-id="${escapeAttr(task.id)}" ${selected ? "checked" : ""} />
        <span>
          <strong>${escapeHtml(task.title)}</strong>
          <small>${escapeHtml(task.sceneL1)} · ${escapeHtml(task.sceneL2)} · ${escapeHtml(task.action)} · 物料 ${escapeHtml(scheduleTaskMaterialNames(task.id, projectMaterials))}</small>
        </span>
      </label>
      <span class="${badgeClass(readiness)}">${readiness}</span>
      <input class="schedule-task-quota-input" type="number" min="1" aria-label="本周目标：${escapeAttr(task.title)}" data-action="schedule-task-quota" data-task-id="${escapeAttr(task.id)}" value="${escapeAttr(item.weeklyQuota)}" ${selected ? "" : "disabled"} />
      <select class="schedule-task-priority-select" aria-label="优先级：${escapeAttr(task.title)}" data-action="schedule-task-priority" data-task-id="${escapeAttr(task.id)}" ${selected ? "" : "disabled"}>
        ${selectOptions(["高", "中", "低"].map((priority) => ({ value: priority, label: priority })), item.priority)}
      </select>
    </div>
  `;
}

function renderScheduleEditor(plan, ctx) {
  const draft = state.scheduleDraft?.id === plan.id ? state.scheduleDraft : scheduleDraftFromPlan(plan);
  const estimate = estimateScheduleDraft(draft);
  const projectMaterials = ctx.projectMaterials;
  const pickerTasks = filteredScheduleTaskPickerTasks(plan, projectMaterials);
  const pickerPage = paginatedRows(pickerTasks, state.scheduleTaskPickerPage);
  const selectedPlan = { ...plan, ...draft, taskItems: draft.taskItems };
  const release = releaseSummaryForPlan(selectedPlan, projectMaterials);
  const confirmCancel = state.scheduleCancelConfirmPending && scheduleDraftHasUnsavedChanges(plan, draft);
  return `
    <div class="schedule-editor">
      <label>计划名称<input data-action="schedule-draft-input" data-field="title" value="${escapeAttr(draft.title)}" /></label>
      <div class="schedule-editor-grid">
        <label>开始日期<input type="date" data-action="schedule-draft-input" data-field="startDate" value="${escapeAttr(draft.startDate)}" /></label>
        <label>结束日期<input type="date" data-action="schedule-draft-input" data-field="endDate" value="${escapeAttr(draft.endDate)}" /></label>
        <label>日可用产能<input type="number" min="1" data-action="schedule-draft-input" data-field="dailyQuota" value="${escapeAttr(draft.dailyQuota)}" /></label>
      </div>
      <label>默认执行对象<input data-action="schedule-draft-input" data-field="executor" value="${escapeAttr(draft.executor)}" /></label>
      <div class="schedule-task-picker">
        <div class="schedule-section-head">
          <div>
            <strong>任务包选择</strong>
            <small>先选本周 task，再由发布工单生成团队、工位和采集员派工。</small>
          </div>
          <label class="task-list-search">搜索任务<input data-action="schedule-task-picker-query" value="${escapeAttr(state.scheduleTaskPickerQuery)}" placeholder="任务名、ID、场景、物料" /></label>
        </div>
        <div class="schedule-task-picker-table" role="table" aria-label="任务包选择">
          <div class="schedule-task-picker-head" role="row">
            <span>任务</span>
            <span>状态</span>
            <span>本周</span>
            <span>优先级</span>
          </div>
          ${pickerPage.rows.map((task) => renderScheduleTaskPickerRow(task, draft, projectMaterials)).join("") || empty("没有匹配任务")}
        </div>
        ${renderListPagination("schedule-task-picker", pickerPage, "任务包")}
      </div>
      <div class="schedule-estimate" aria-label="排期估算">
        <span><b>${estimate.dayCount || "-"}</b>天</span>
        <span><b>${estimate.plannedQuota || "-"}</b>任务量</span>
        <span><b>${estimate.plannedHours || "-"}</b>预计小时</span>
        <span><b>${estimate.capacityRemaining}</b>产能余量</span>
        <span><b>${release.readyTaskCount}/${release.totalTaskCount}</b>可发布</span>
      </div>
      <div class="action-row">
        ${actionButton({ label: "保存计划", action: "save-schedule-plan", permission: "editSchedule", attrs: { id: plan.id } })}
        <button class="${confirmCancel ? "danger-action" : "secondary"}" data-action="cancel-schedule-edit" data-id="${escapeAttr(plan.id)}">${confirmCancel ? "确认放弃未保存改动" : "取消"}</button>
      </div>
      ${confirmCancel ? `<small class="action-reason">当前有未保存改动，再次点击将放弃改动并返回。</small>` : ""}
    </div>
  `;
}

function schedulePlanTaskRows(plan, projectMaterials) {
  return (plan.taskItems ?? [])
    .map((item) => {
      const task = taskById(item.taskId);
      const weeklyQuota = Number.parseInt(item.weeklyQuota, 10) || 0;
      const plannedHours = Number.parseInt(item.plannedHours, 10) || estimatePlanItemHours(weeklyQuota);
      const readiness = scheduleTaskReadinessLabel(item.taskId, plan, projectMaterials);
      return { item, task, weeklyQuota, plannedHours, readiness };
    })
    .sort((a, b) => {
      const readinessWeight = (row) => row.readiness === "待物料" ? 1 : 0;
      return readinessWeight(b) - readinessWeight(a)
        || priorityWeight(b.item.priority) - priorityWeight(a.item.priority)
        || b.weeklyQuota - a.weeklyQuota
        || (a.task?.title ?? a.item.taskId).localeCompare(b.task?.title ?? b.item.taskId, "zh-Hans-CN");
    });
}

function renderSchedulePlanMetrics(plan, release, taskRows) {
  const plannedHours = plan.plannedHours ?? taskRows.reduce((sum, row) => sum + row.plannedHours, 0);
  const highPriorityCount = taskRows.filter((row) => row.item.priority === "高").length;
  return `
    <div class="schedule-plan-metrics" aria-label="周计划概览">
      <div><span>Task</span><strong>${release.totalTaskCount}</strong></div>
      <div><span>可发布</span><strong>${release.readyTaskCount}</strong></div>
      <div><span>高优先级</span><strong>${highPriorityCount}</strong></div>
      <div><span>工时</span><strong>${plannedHours}</strong>${plan.capacityHours ? `<small>产能 ${plan.capacityHours}</small>` : ""}</div>
    </div>
  `;
}

function renderSchedulePlanTaskTable(plan, projectMaterials, taskRows = schedulePlanTaskRows(plan, projectMaterials)) {
  if (!taskRows.length) return empty("当前计划还没有任务包");
  return `
    <div class="plan-task-table" role="table" aria-label="周计划任务明细">
      <div class="plan-task-head" role="row">
        <span>状态</span>
        <span>任务</span>
        <span>优先级</span>
        <span>本周量</span>
        <span>工时</span>
      </div>
      ${taskRows.map(({ item, task, weeklyQuota, plannedHours, readiness }) => {
        const title = task?.title ?? item.taskId;
        const detail = task
          ? `${task.sceneL1} · ${task.sceneL2} · ${task.action} · 物料 ${scheduleTaskMaterialNames(task.id, projectMaterials)}`
          : item.taskId;
        return `
          <div class="plan-task-row priority-${escapeAttr(item.priority)}" role="row">
            <span class="${badgeClass(readiness)}">${readiness}</span>
            <div class="plan-task-name">
              <strong title="${escapeAttr(title)}">${escapeHtml(title)}</strong>
              <small title="${escapeAttr(detail)}">${escapeHtml(detail)}</small>
            </div>
            <span class="plan-task-priority">${escapeHtml(item.priority)}</span>
            <b class="plan-task-quota">${weeklyQuota}</b>
            <span class="plan-task-hours">${plannedHours}h</span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderSchedulePlanCard(plan, ctx) {
  const editing = state.editingScheduleId === plan.id && canUseAction("editSchedule");
  const status = displayScheduleStatus(plan, ctx.projectMaterials);
  const release = releaseSummaryForPlan(plan, ctx.projectMaterials);
  const taskRows = schedulePlanTaskRows(plan, ctx.projectMaterials);
  return `
    <div class="work-card schedule-card ${editing ? "editing" : ""}">
      <div class="schedule-card-head">
        <span class="${badgeClass(status)}">${status}</span>
        <strong>${escapeHtml(plan.title)}</strong>
        <small>${escapeHtml(plan.startDate)} 至 ${escapeHtml(plan.endDate)} · 计划 ${plan.plannedQuota} · ${escapeHtml(plan.executor)}</small>
      </div>
      ${renderSchedulePlanMetrics(plan, release, taskRows)}
      ${renderSchedulePlanTaskTable(plan, ctx.projectMaterials, taskRows)}
      ${editing
        ? renderScheduleEditor(plan, ctx)
        : actionButton({ label: "编辑计划", action: "edit-schedule-plan", permission: "editSchedule", className: "secondary", attrs: { id: plan.id } })}
    </div>
  `;
}

function renderMaterialDemandRows(plan, projectMaterials) {
  const rows = schedulePlanDemandRows(plan, projectMaterials).sort((a, b) => {
    const blockedWeight = (row) => row.shortageQuantity > 0 || materialRisk(row.material) === "blocked" ? 1 : 0;
    return blockedWeight(b) - blockedWeight(a)
      || b.shortageQuantity - a.shortageQuantity
      || b.requiredQuantity - a.requiredQuantity
      || a.name.localeCompare(b.name, "zh-Hans-CN");
  });
  if (!rows.length) return empty("当前计划还没有物料需求");
  return `
    <div class="material-demand-list material-demand-table" role="table" aria-label="发布前物料明细">
      <div class="material-demand-head" role="row">
        <span>状态</span>
        <span>物料</span>
        <span>需求</span>
        <span>库存</span>
        <span>占用</span>
      </div>
      ${rows.map((row) => {
        const blocked = row.shortageQuantity > 0 || materialRisk(row.material) === "blocked";
        const statusLabel = row.shortageQuantity ? `缺口 ${row.shortageQuantity}${row.unit}` : materialRisk(row.material) === "blocked" ? materialStatusLabel(row.material) : "已占用";
        const allocationText = row.allocations.map((allocation) => `${taskTitle(allocation.taskId)} ${allocation.requiredQuantity}${row.unit}`).join("、");
        const allocationPreview = row.allocations.length > 2
          ? `${row.allocations.slice(0, 2).map((allocation) => `${taskTitle(allocation.taskId)} ${allocation.requiredQuantity}${row.unit}`).join("、")} 等 ${row.allocations.length} 个 task`
          : allocationText;
        return `
          <div class="material-demand-row ${blocked ? "blocked" : ""}" role="row">
            <span class="${badgeClass(blocked ? "物料未就绪" : "可发布")}">${statusLabel}</span>
            <div class="material-demand-name">
              <strong title="${escapeAttr(row.name)}">${escapeHtml(row.name)}</strong>
              <small title="${escapeAttr(allocationText)}">${escapeHtml(allocationPreview)}</small>
            </div>
            <b>${row.requiredQuantity}${escapeHtml(row.unit)}</b>
            <span>${row.availableQuantity}${escapeHtml(row.unit)}</span>
            <span>${row.reservedQuantity}${escapeHtml(row.unit)}</span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderGateMetrics(release) {
  return `
    <div class="gate-metrics" aria-label="发布前检查概览">
      <div><span>可发布</span><strong>${release.readyTaskCount}/${release.totalTaskCount || 0}</strong></div>
      <div><span>待物料</span><strong>${release.blockedTaskCount}</strong></div>
      <div><span>缺口项</span><strong>${release.shortageCount}</strong></div>
    </div>
  `;
}

function renderMaterialGate(ctx) {
  const plan = primarySchedulePlan(ctx);
  const release = releaseSummaryForPlan(plan, ctx.projectMaterials);
  const blockedRows = release.materialRows.filter((row) => row.shortageQuantity > 0 || materialRisk(row.material) === "blocked");
  const blockedNames = blockedRows.map((row) => row.name).slice(0, 2).join("、");
  if (plan && release.totalTaskCount && !release.blockedTaskCount) {
    return `
      <div class="gate-card">
        <div class="gate-card-head">
          <span class="${badgeClass("可发布")}">可发布</span>
          <strong>准备条件已通过，可由任务管理员发布</strong>
          <small>${release.readyTaskCount}/${release.totalTaskCount} 个任务可发布，系统根据可用数量、占用和任务物料状态自动放行，物料管理员无需再回排期确认。</small>
        </div>
        ${renderGateMetrics(release)}
        <div class="gate-note">下一步只看右侧工单是否发布；物料模块继续保留入库照片、数量和绑定留痕。</div>
        ${renderMaterialDemandRows(plan, ctx.projectMaterials)}
      </div>
    `;
  }
  if (plan && release.readyTaskCount > 0) {
    return `
      <div class="gate-card partial">
        <div class="gate-card-head">
          <span class="${badgeClass("部分可发布")}">部分可发布</span>
          <strong>部分任务可发布，缺口异步入库</strong>
          <small>${release.readyTaskCount}/${release.totalTaskCount} 个任务已齐套；${release.blockedTaskCount} 个任务等待物料${blockedNames ? `：${escapeHtml(blockedNames)}` : ""}。</small>
        </div>
        ${renderGateMetrics(release)}
        <div class="gate-note">齐套 task 可以先生成工单；缺物料 task 留在计划中，拍照入库后自动刷新。</div>
        ${renderMaterialDemandRows(plan, ctx.projectMaterials)}
      </div>
    `;
  }
  return `
    <div class="gate-card blocked">
      <div class="gate-card-head">
        <span class="${badgeClass("物料未就绪")}">暂停发布</span>
        <strong>物料未齐套，系统暂停发布</strong>
        <small>${release.readyTaskCount}/${release.totalTaskCount || ctx.projectMaterials.length} 个任务可发布${blockedNames ? `；待处理：${escapeHtml(blockedNames)}` : ""}。</small>
      </div>
      ${renderGateMetrics(release)}
      ${canAccessModule("materials")
        ? `<button data-action="jump" data-module="materials">查看物料准备</button>`
        : actionButton({ label: "登记物料问题", action: "create-issue", permission: "reportIssue", className: "secondary", attrs: { type: "物料未就绪" } })}
      ${plan ? renderMaterialDemandRows(plan, ctx.projectMaterials) : ""}
    </div>
  `;
}

function renderAdvanceTaskPanel(ctx) {
  const plan = primarySchedulePlan(ctx);
  if (!plan) return empty("还没有可提前提单的周计划");
  const selectedTaskIds = new Set((plan.taskItems ?? []).map((item) => item.taskId));
  const fastEnough = isProjectFastEnough(ctx.project.id);
  const candidates = schedulableTasksForProject(ctx.project.id)
    .filter((task) => task.status === "下周候补" && !selectedTaskIds.has(task.id))
    .map((task) => {
      const candidatePlan = { ...plan, taskItems: [...(plan.taskItems ?? []), defaultScheduleTaskItem(task)] };
      const ready = taskMaterialReady(task.id, candidatePlan, ctx.projectMaterials, taskMaterialLinks);
      return { task, ready };
    })
    .sort((a, b) => Number(b.ready) - Number(a.ready) || b.task.requiredQuota - a.task.requiredQuota);

  return `
    <div class="advance-task-panel">
      <div class="schedule-section-head">
        <strong>下周候补 / 可提前任务</strong>
        <small>${fastEnough ? "本周进度快，可把 ready 的下周任务提上来。" : "先确认本周进度快，再提下周任务。"}</small>
      </div>
      <div class="action-row">
        ${actionButton({ label: "标记本周已提前完成", action: "complete-week-ahead", permission: "editSchedule", className: "secondary" })}
      </div>
      ${candidates.map(({ task, ready }) => `
        <div class="advance-task-card">
          <div>
            <span class="${badgeClass(ready ? "可提前" : "待物料")}">${ready ? "可提前" : "待物料"}</span>
            <strong>${escapeHtml(task.title)}</strong>
            <small>${escapeHtml(task.sceneL1)} · ${escapeHtml(task.sceneL2)} · 需求 ${task.requiredQuota} · 物料：${escapeHtml(scheduleTaskMaterialNames(task.id, ctx.projectMaterials))}</small>
          </div>
          ${actionButton({
            label: "提到本周",
            action: "advance-next-week-task",
            permission: "editSchedule",
            attrs: { id: task.id, "plan-id": plan.id },
            disabledReason: !fastEnough ? "本周完成较快后才能提前提单。" : !ready ? "物料未齐套，不能提前提单。" : "",
          })}
        </div>
      `).join("") || empty("当前没有未进入本周的下周候补任务")}
    </div>
  `;
}

function renderEffectiveHoursProgress(task, extraLabel = "") {
  const progress = taskEffectiveProgress(task);
  return `
    <div class="effective-progress" aria-label="目标有效小时进度">
      <div class="effective-progress-label">
        <span>已有有效小时 / 目标小时</span>
        <b>${formatHours(taskCurrentEffectiveHours(task))}h / ${formatHours(taskTargetEffectiveHours(task))}h${extraLabel ? ` · ${escapeHtml(extraLabel)}` : ""}</b>
      </div>
      <div class="progress-line"><span style="width: ${progress}%"></span></div>
    </div>
  `;
}

function renderCollectionHoursProgress(task, compact = false) {
  if (!task) return "";
  const progress = taskEffectiveProgress(task);
  return `
    <div class="collection-hours-progress ${compact ? "compact" : ""}" aria-label="采集时长进度">
      <div class="collection-hours-label">
        <span>实际 / 目标采集时长</span>
        <b>${formatHours(taskCurrentEffectiveHours(task))}h / ${formatHours(taskTargetEffectiveHours(task))}h</b>
      </div>
      <div class="progress-line"><span style="width: ${progress}%"></span></div>
    </div>
  `;
}

function renderVnScheduleTaskRow(task, draft) {
  const assignments = (draft.scheduleAssignments ?? []).filter((assignment) => assignment.taskId === task.id);
  const plannedHours = assignments.reduce((sum, assignment) => sum + scheduleAssignmentPlannedHours(assignment), 0);
  const remaining = Math.max(0, taskTargetEffectiveHours(task) - taskCurrentEffectiveHours(task) - plannedHours);
  const check = taskReadinessCheck(task, projectContext().projectMaterials);
  const disabledReason = check.readiness !== "可采集" ? check.reason : remaining <= 0 ? "该任务已达到目标有效时长。" : "";
  return `
    <div class="schedule-task-row-v2" draggable="${disabledReason ? "false" : "true"}" data-schedule-task-id="${escapeAttr(task.id)}">
      <div class="task-row-main">
        <strong>${escapeHtml(task.title)}</strong>
        <small>${escapeHtml(task.sceneL1)} · ${escapeHtml(task.sceneL2)} · ${escapeHtml(task.action)}</small>
      </div>
      <span class="${badgeClass(task.status)}">${escapeHtml(task.status)}</span>
      ${renderEffectiveHoursProgress(task, `剩余 ${formatHours(remaining)}h`)}
      <small class="material-hint">${escapeHtml(check.reason)}</small>
      ${actionButton({
        label: assignments.length ? "继续安排" : "加入日历",
        action: "add-task-to-schedule",
        permission: "editSchedule",
        className: "secondary",
        attrs: { id: task.id },
        disabledReason,
      })}
    </div>
  `;
}

function renderVnBulkTaskRow(task, bulkDraft, draft, ctx) {
  const selected = (bulkDraft.selectedTaskIds ?? []).includes(task.id);
  const status = bulkTaskStatus(task);
  return `
    <label class="schedule-bulk-task-row ${selected ? "selected" : ""}">
      <input type="checkbox" data-action="schedule-bulk-task-toggle" data-task-id="${escapeAttr(task.id)}" ${selected ? "checked" : ""} />
      <div class="task-row-main">
        <small>${escapeHtml(task.externalTaskId || task.id)}</small>
        <strong>${escapeHtml(task.title)}</strong>
      </div>
      <span class="${badgeClass(status)}">${escapeHtml(status)}</span>
      <div class="effective-progress">
        <div class="effective-progress-label">
          <span>已有 / 目标</span>
          <b>${formatHours(taskCurrentEffectiveHours(task))}h / ${formatHours(taskTargetEffectiveHours(task))}h</b>
        </div>
        <div class="progress-line"><span style="width: ${taskEffectiveProgress(task)}%"></span></div>
      </div>
    </label>
  `;
}

function renderBulkSchedulePreview(plan, ctx, bulkDraft) {
  if (!(bulkDraft.selectedTaskIds ?? []).length) {
    return `<div class="schedule-bulk-preview muted">选择任务后会自动生成排入预览和保存前检测结果。</div>`;
  }
  const preview = bulkSchedulePreview(plan, ctx, bulkDraft);
  const firstBlockers = preview.report.blockers.slice(0, 3);
  return `
    <div class="schedule-bulk-preview ${preview.report.passed ? "passed" : "blocked"}">
      <div>
        <span>预览</span>
        <strong>${preview.assignments.length} 张任务卡 / ${preview.cellCount} 个格子</strong>
      </div>
      <div>
        <span>检测</span>
        <strong>${preview.report.passed ? "本次新增可加入" : "本次新增有阻塞"}</strong>
      </div>
      ${firstBlockers.length ? `
        <ul>
          ${firstBlockers.map((item) => `<li>${escapeHtml(item.type)}：${escapeHtml(item.message)}</li>`).join("")}
        </ul>
      ` : ""}
    </div>
  `;
}

function renderVnScheduleBulkEditor(plan, draft, ctx) {
  const bulkDraft = ensureVnScheduleBulkDraft(plan);
  const taskPool = vnScheduleBulkTaskPool(ctx);
  const filteredTasks = filteredVnScheduleBulkTasks(ctx, bulkDraft);
  const taskPage = paginatedRows(filteredTasks, bulkDraft.page);
  const visibleTasks = taskPage.rows;
  const selectedCount = (bulkDraft.selectedTaskIds ?? []).length;
  const stations = vnScheduleStations();
  const stationOptions = stations.map((station) => ({ value: station, label: station }));
  const statusOptions = [
    { value: "all", label: "全部任务状态" },
    ...Array.from(new Set(taskPool.map(bulkTaskStatus))).map((status) => ({ value: status, label: status })),
  ];
  const preview = bulkSchedulePreview(plan, ctx, bulkDraft);
  const addDisabledReason = !selectedCount
    ? "请先选择任务。"
    : preview.report.passed ? "" : "本次新增排期检测未通过。";
  return `
    <section class="schedule-bulk-editor" aria-label="批量排入任务">
      <div class="schedule-section-head">
        <div>
          <strong>批量排入任务</strong>
          <small>只展示可排期任务，默认按离目标有效小时最近排序；多选任务后选择日期、班次和单个工位，右侧自动预览。</small>
        </div>
        <div class="action-row">
          <button class="secondary" data-action="select-visible-bulk-schedule-tasks">全选当前页</button>
          <button class="secondary" data-action="clear-bulk-schedule-tasks">清空选择</button>
        </div>
      </div>
      <div class="schedule-bulk-grid">
        <div class="schedule-bulk-task-picker">
          <div class="schedule-bulk-filters">
            <label>搜索任务<input data-action="schedule-bulk-input" data-field="query" value="${escapeAttr(bulkDraft.query)}" placeholder="任务名、ID、动作" /></label>
            <label>状态
              <select data-action="schedule-bulk-input" data-field="status">
                ${selectOptions(statusOptions, bulkDraft.status)}
              </select>
            </label>
            <label>物料<input data-action="schedule-bulk-input" data-field="material" value="${escapeAttr(bulkDraft.material)}" placeholder="输入物料名" /></label>
          </div>
          <div class="schedule-bulk-list" aria-label="可批量选择任务">
            ${visibleTasks.map((task) => renderVnBulkTaskRow(task, bulkDraft, draft, ctx)).join("") || empty("没有匹配任务")}
          </div>
          ${renderListPagination("schedule-bulk", taskPage, "可排期任务")}
          <small class="schedule-bulk-footnote">已选 ${selectedCount} 个。</small>
        </div>
        <div class="schedule-bulk-settings">
          <div class="schedule-bulk-setting-grid">
            <label>开始日期<input type="date" data-action="schedule-bulk-input" data-field="startDate" value="${escapeAttr(bulkDraft.startDate)}" /></label>
            <label>结束日期<input type="date" data-action="schedule-bulk-input" data-field="endDate" value="${escapeAttr(bulkDraft.endDate)}" /></label>
            <label>班次
              <select data-action="schedule-bulk-input" data-field="shiftMode">
                ${selectOptions([
                  { value: "白+夜", label: "白+夜" },
                  { value: "白班", label: "白班" },
                  { value: "夜班", label: "夜班" },
                ], bulkDraft.shiftMode)}
              </select>
            </label>
            <label>工位<select data-action="schedule-bulk-input" data-field="station">${selectOptions(stationOptions, bulkDraft.station)}</select></label>
            <label>每任务目标时长<input type="number" min="0.5" step="0.5" data-action="schedule-bulk-input" data-field="plannedEffectiveHours" value="${escapeAttr(bulkDraft.plannedEffectiveHours)}" /></label>
            <label>分配方式
              <select data-action="schedule-bulk-input" data-field="distribution">
                ${selectOptions([
                  { value: "均匀分散", label: "均匀分散" },
                  { value: "顺序填充", label: "顺序填充" },
                  { value: "优先空格", label: "优先空格" },
                ], bulkDraft.distribution)}
              </select>
            </label>
          </div>
          ${renderBulkSchedulePreview(plan, ctx, bulkDraft)}
          <div class="action-row">
            ${actionButton({ label: "加入日历", action: "apply-bulk-schedule", permission: "editSchedule", disabledReason: addDisabledReason })}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderVnScheduleAssignmentCard(assignment, editable = false, selected = false, compact = false, selectable = false) {
  const task = taskById(assignment.taskId);
  const title = task?.title ?? assignment.taskId;
  const tag = editable || selectable ? "button" : "div";
  const attrs = editable
    ? `type="button" data-action="select-schedule-assignment" draggable="true" data-id="${escapeAttr(assignment.id)}"`
    : selectable
      ? `type="button" data-action="select-schedule-assignment" data-id="${escapeAttr(assignment.id)}"`
    : "";
  return `
    <${tag} class="schedule-assignment-card ${compact ? "compact" : ""} ${selected ? "selected" : ""}" ${attrs} data-schedule-assignment-id="${escapeAttr(assignment.id)}" data-schedule-task-id="${escapeAttr(assignment.taskId)}">
      <span class="${badgeClass(task?.status ?? "待排期")}">${compact ? formatHours(assignment.plannedEffectiveHours) + "h" : escapeHtml(task?.status ?? "待排期")}</span>
      <strong>${escapeHtml(title)}</strong>
      ${compact ? "" : `<small>当天目标 ${formatHours(assignment.plannedEffectiveHours)}h · ${escapeHtml(assignment.shift)}</small>`}
      ${compact ? "" : `<small>${escapeHtml(assignment.station)} · ${escapeHtml(assignment.date)}</small>`}
      ${renderCollectionHoursProgress(task, compact)}
    </${tag}>
  `;
}

function renderVnScheduleCalendarCell(assignments, station, date, shift, editable, compact = false, selectable = false) {
  const cellAssignments = assignments
    .filter((assignment) => assignment.station === station && assignment.date === date && assignment.shift === shift)
    .sort((a, b) => a.order - b.order || (taskById(a.taskId)?.title ?? a.taskId).localeCompare(taskById(b.taskId)?.title ?? b.taskId, "zh-Hans-CN"));
  const dropAttrs = editable ? `data-schedule-drop="true" data-station="${escapeAttr(station)}" data-date="${escapeAttr(date)}" data-shift="${escapeAttr(shift)}"` : "";
  return `
    <div class="schedule-calendar-cell ${compact ? "compact" : ""}" ${dropAttrs}>
      ${cellAssignments.map((assignment) => renderVnScheduleAssignmentCard(assignment, editable, state.selectedScheduleAssignmentId === assignment.id, compact, selectable)).join("")}
    </div>
  `;
}

function scheduleCalendarAllStations(model) {
  return isVnSchedulePlan(model) ? vnScheduleStations() : projectWorkstations();
}

function activeScheduleCalendarStations(model) {
  const allStations = scheduleCalendarAllStations(model);
  const selected = state.scheduleCalendarStationFilter.filter((station) => allStations.includes(station));
  return selected.length ? selected : allStations;
}

function activeScheduleCalendarShifts() {
  const selected = state.scheduleCalendarShiftFilter.filter((shift) => scheduleShifts.includes(shift));
  return selected.length ? selected : scheduleShifts;
}

function updateScheduleCalendarFilter(kind, value, checked) {
  const key = kind === "shift" ? "scheduleCalendarShiftFilter" : "scheduleCalendarStationFilter";
  const allowed = kind === "shift" ? scheduleShifts : vnScheduleStations();
  const current = state[key].filter((item) => allowed.includes(item));
  const next = checked
    ? [...new Set([...current, value])]
    : current.filter((item) => item !== value);
  state[key] = next.length ? next : current;
}

function applyScheduleCalendarPreset(kind, preset) {
  if (kind === "shift") {
    state.scheduleCalendarShiftFilter = preset === "day" ? ["白班"] : preset === "night" ? ["夜班"] : [...scheduleShifts];
    return;
  }
  const stations = vnScheduleStations();
  if (preset === "all") state.scheduleCalendarStationFilter = [...stations];
}

function renderScheduleCalendarFilters(model) {
  const allStations = scheduleCalendarAllStations(model);
  const activeStations = activeScheduleCalendarStations(model);
  const activeShifts = activeScheduleCalendarShifts();
  return `
    <div class="schedule-calendar-filters" aria-label="日历筛选">
      <div class="schedule-filter-head">
        <div>
          <strong>日历筛选</strong>
          <small>当前显示 ${activeStations.length} 个工位 / ${activeShifts.length} 个班次，每个工位独立成一张日历。</small>
        </div>
        <div class="action-row">
          <button class="secondary" data-action="schedule-calendar-preset" data-kind="station" data-preset="all">全部工位</button>
          <button class="secondary" data-action="schedule-calendar-preset" data-kind="shift" data-preset="all">全部班次</button>
        </div>
      </div>
      <div class="schedule-filter-grid">
        <fieldset class="schedule-filter-group">
          <legend>工位</legend>
          <div class="schedule-filter-chips station-filter-chips">
            ${allStations.map((station) => `
              <label class="${activeStations.includes(station) ? "checked" : ""}">
                <input type="checkbox" data-action="schedule-calendar-filter" data-kind="station" value="${escapeAttr(station)}" ${activeStations.includes(station) ? "checked" : ""} />
                <i aria-hidden="true"></i>
                <span>${escapeHtml(station)}</span>
              </label>
            `).join("")}
          </div>
        </fieldset>
        <fieldset class="schedule-filter-group">
          <legend>班次</legend>
          <div class="schedule-filter-chips shift-filter-chips">
            ${scheduleShifts.map((shift) => `
              <label class="${activeShifts.includes(shift) ? "checked" : ""}">
                <input type="checkbox" data-action="schedule-calendar-filter" data-kind="shift" value="${escapeAttr(shift)}" ${activeShifts.includes(shift) ? "checked" : ""} />
                <i aria-hidden="true"></i>
                <span>${escapeHtml(shift)}</span>
              </label>
            `).join("")}
          </div>
        </fieldset>
      </div>
    </div>
  `;
}

function renderStationScheduleCalendar(assignments, station, dates, shifts, { editable = false, compact = false, selectable = false } = {}) {
  const stationAssignments = assignments.filter((assignment) => assignment.station === station);
  const stationHours = stationAssignments.reduce((sum, assignment) => sum + scheduleAssignmentPlannedHours(assignment), 0);
  return `
    <section class="station-schedule-card">
      <div class="station-schedule-head">
        <div>
          <strong>${escapeHtml(station)}</strong>
          <small>${dates.length} 天 · ${shifts.length} 个班次 · ${stationAssignments.length} 张任务卡</small>
        </div>
        <span>${formatHours(stationHours)}h</span>
      </div>
      <div class="station-schedule-board" aria-label="${escapeAttr(`${station} 日历`)}">
        <div class="station-shift-calendar-grid ${compact ? "compact" : ""}" style="--shift-count: ${shifts.length}">
          <div class="station-shift-corner">日期 / 班次</div>
          ${shifts.map((shift) => `<div class="station-shift-head">${escapeHtml(shift)}</div>`).join("")}
          ${dates.map((date) => `
            <div class="station-date-head">${escapeHtml(date.slice(5))}</div>
            ${shifts.map((shift) => renderVnScheduleCalendarCell(assignments, station, date, shift, editable, compact, selectable)).join("")}
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderVnScheduleCalendar(model, ctx, { editable = false, compact = false, selectable = false } = {}) {
  const assignments = (model?.scheduleAssignments ?? []).map(normalizeScheduleAssignment);
  const dates = scheduleDatesForPlan(model);
  const stations = activeScheduleCalendarStations(model);
  const shifts = activeScheduleCalendarShifts();
  return `
    <div class="station-schedule-stack" aria-label="按工位分组日历">
      ${stations.map((station) => renderStationScheduleCalendar(assignments, station, dates, shifts, { editable, compact, selectable })).join("")}
    </div>
  `;
}

function renderScheduleConflictPanel(report) {
  const blockers = report?.blockers ?? [];
  const warnings = report?.warnings ?? [];
  if (!blockers.length && !warnings.length) {
    return `
      <section class="schedule-conflict-panel passed">
        <div class="schedule-section-head">
          <strong>排期限制检测</strong>
          <span class="${badgeClass("通过")}">检测通过</span>
        </div>
        <p>物料缺失、物料冲突和过度采集检测均已通过，可以保存计划。</p>
      </section>
    `;
  }
  return `
    <section class="schedule-conflict-panel ${blockers.length ? "blocked" : ""}">
      <div class="schedule-section-head">
        <strong>排期限制检测</strong>
        <span class="${badgeClass(blockers.length ? "物料未就绪" : "待处理")}">${blockers.length ? `${blockers.length} 个阻塞项` : `${warnings.length} 个提醒`}</span>
      </div>
      <div class="schedule-conflict-list">
        ${[...blockers, ...warnings].map((item) => `
          <div class="schedule-conflict-item">
            <span class="${badgeClass(item.type === "过度采集" ? "不可发布" : "物料未就绪")}">${escapeHtml(item.type)}</span>
            <p>${escapeHtml(item.message)}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderScheduleAssignmentDetail(draft) {
  const assignments = draft.scheduleAssignments ?? [];
  const selected = assignments.find((assignment) => assignment.id === state.selectedScheduleAssignmentId) ?? assignments[0];
  if (!selected) return `<aside class="schedule-detail-panel">${empty("点击任务卡片查看任务详情")}</aside>`;
  const task = taskById(selected.taskId);
  return `
    <aside class="schedule-detail-panel" aria-label="任务详情">
      <div class="schedule-section-head">
        <strong>任务详情</strong>
        <span class="${badgeClass(task?.status ?? "待排期")}">${escapeHtml(task?.status ?? "待排期")}</span>
      </div>
      <h3>${escapeHtml(task?.title ?? selected.taskId)}</h3>
      <dl class="schedule-detail-list">
        <div><dt>日期</dt><dd>${escapeHtml(selected.date)}</dd></div>
        <div><dt>班次</dt><dd>${escapeHtml(selected.shift)}</dd></div>
        <div><dt>工位</dt><dd>${escapeHtml(selected.station)}</dd></div>
        <div><dt>当天应完成采集目标时长</dt><dd>${formatHours(selected.plannedEffectiveHours)}h</dd></div>
        <div><dt>累计进度</dt><dd>${formatHours(taskCurrentEffectiveHours(task))}h / ${formatHours(taskTargetEffectiveHours(task))}h</dd></div>
        <div><dt>场景动作</dt><dd>${escapeHtml(task ? `${task.sceneL1} / ${task.sceneL2} / ${task.action}` : "-")}</dd></div>
      </dl>
      <label class="schedule-hours-editor">
        调整当天目标有效时长
        <input type="number" min="0.5" step="0.5" data-action="schedule-assignment-hours" data-id="${escapeAttr(selected.id)}" value="${escapeAttr(selected.plannedEffectiveHours)}" />
      </label>
      <div class="action-row">
        <button class="danger-action" data-action="remove-schedule-assignment" data-id="${escapeAttr(selected.id)}">移出当前排期</button>
      </div>
    </aside>
  `;
}

function renderVnScheduleEditor(plan, ctx) {
  const draft = state.scheduleDraft?.id === plan.id && state.scheduleDraft.mode === "vn-schedule" ? state.scheduleDraft : vnScheduleDraftFromPlan(plan);
  const report = state.scheduleConflictReport ?? validateScheduleDraft(draft, ctx);
  const plannedHours = draft.scheduleAssignments.reduce((sum, assignment) => sum + scheduleAssignmentPlannedHours(assignment), 0);
  const confirmCancel = state.scheduleCancelConfirmPending && scheduleDraftHasUnsavedChanges(plan, draft);
  return `
    <div class="vn-schedule-page schedule-editor-page">
      <section class="schedule-editor-toolbar">
        <div>
          <span class="section-kicker">编辑任务排期</span>
          <h3>${escapeHtml(draft.title)}</h3>
          <p>先批量选择任务并排入日期、班次和工位，再在下方日历里拖拽微调。</p>
        </div>
        <div class="action-row">
          ${actionButton({ label: "保存计划", action: "save-schedule-plan", permission: "editSchedule", attrs: { id: plan.id }, disabledReason: report.passed ? "" : "排期限制检测未通过，不能保存。" })}
          <button class="${confirmCancel ? "danger-action" : "secondary"}" data-action="cancel-schedule-edit" data-id="${escapeAttr(plan.id)}">${confirmCancel ? "确认放弃未保存改动" : "返回主页面"}</button>
        </div>
        ${confirmCancel ? `<small class="action-reason">当前有未保存改动，再次点击将放弃改动并返回主页面。</small>` : ""}
      </section>
      <section class="schedule-editor-fields">
        <label>计划名称<input data-action="schedule-draft-input" data-field="title" value="${escapeAttr(draft.title)}" /></label>
        <label>开始日期<input type="date" data-action="schedule-draft-input" data-field="startDate" value="${escapeAttr(draft.startDate)}" /></label>
        <label>结束日期<input type="date" data-action="schedule-draft-input" data-field="endDate" value="${escapeAttr(draft.endDate)}" /></label>
        <div><span>计划有效小时</span><strong>${formatHours(plannedHours)}h</strong></div>
      </section>
      ${renderVnScheduleBulkEditor(plan, draft, ctx)}
      <div class="schedule-editor-calendar-layout">
        <section class="schedule-calendar-panel">
          <div class="schedule-section-head">
            <strong>日期 x 白/夜班 x 工位</strong>
            <small>可按工位和班次筛选，日历按容器宽度展开，同格多任务可拖拽调整。</small>
          </div>
          ${renderScheduleCalendarFilters(draft)}
          ${renderVnScheduleCalendar(draft, ctx, { editable: true, compact: true })}
          ${renderScheduleConflictPanel(report)}
        </section>
        ${renderScheduleAssignmentDetail(draft)}
      </div>
    </div>
  `;
}

function renderVnScheduleDispatch(ctx) {
  const plan = primarySchedulePlan(ctx);
  if (!plan) return empty("还没有排期计划");
  if (state.roleId === "ops-lead") return renderOpsLeadScheduleDispatch(ctx, plan);
  if (state.editingScheduleId === plan.id && state.scheduleDraft?.mode === "vn-schedule") return renderVnScheduleEditor(plan, ctx);
  const assignments = scheduleAssignmentsForPlan(plan);
  const plannedHours = assignments.reduce((sum, assignment) => sum + scheduleAssignmentPlannedHours(assignment), 0);
  const publishStatus = schedulePublishStatus(plan);
  const savedModel = { ...plan, scheduleAssignments: assignments };
  return `
    <div class="vn-schedule-page vn-schedule-main-page">
      <section class="schedule-main-head">
        <div>
          <span class="section-kicker">排期与发布</span>
          <h3>${escapeHtml(plan.title)}</h3>
          <p>已保存的日期、班次和工位日历；有未发布修改时才允许发布计划。</p>
        </div>
        <div class="schedule-publish-state">
          <span class="${badgeClass(publishStatus)}">${escapeHtml(publishStatus)}</span>
        </div>
        <div class="action-row">
          ${actionButton({ label: "编辑计划", action: "edit-schedule-plan", permission: "editSchedule", className: "secondary", attrs: { id: plan.id } })}
          ${actionButton({
            label: "发布计划",
            action: "publish-schedule-plan",
            permission: "publishWorkOrder",
            attrs: { id: plan.id },
            disabledReason: canPublishSchedulePlan(plan) ? "" : "没有未发布的保存版本。",
          })}
        </div>
      </section>
      <section class="schedule-summary-strip">
        <div><span>已排任务</span><strong>${new Set(assignments.map((assignment) => assignment.taskId)).size}</strong></div>
        <div><span>任务卡片</span><strong>${assignments.length}</strong></div>
        <div><span>计划有效小时</span><strong>${formatHours(plannedHours)}h</strong></div>
        <div><span>发布状态</span><strong>${escapeHtml(publishStatus)}</strong></div>
      </section>
      <section class="schedule-calendar-panel">
        <div class="schedule-section-head">
          <strong>保存后的日历视图</strong>
        </div>
        ${renderScheduleCalendarFilters(savedModel)}
        ${renderVnScheduleCalendar(savedModel, ctx, { compact: true })}
      </section>
    </div>
  `;
}

function opsScheduleAddTaskOptions(ctx, draft) {
  const assignedTaskIds = new Set((draft?.scheduleAssignments ?? []).map((assignment) => assignment.taskId));
  const baseTasks = schedulableTasksForProject(ctx.project.id)
    .filter((task) => !assignedTaskIds.has(task.id))
    .slice(0, 40);
  return baseTasks.length ? baseTasks : schedulableTasksForProject(ctx.project.id).slice(0, 40);
}

function renderOpsScheduleRequestHistory(ctx) {
  const scheduleRequestPrefixes = ["任务内容编辑待确认", "调整排期待确认", "增加单个任务待确认", "移除排期待确认"];
  const requests = ctx.openIssues
    .filter((issue) => issue.owner === "任务管理员" && scheduleRequestPrefixes.some((prefix) => issue.summary.startsWith(prefix)))
    .slice(0, 5);
  return `
    <div class="ops-schedule-request-history">
      <div class="schedule-section-head">
        <strong>已提交给任务管理员的申请</strong>
        <span class="${badgeClass(requests.length ? "待处理" : "已关闭")}">${requests.length} 条</span>
      </div>
      ${requests.map((issue) => `
        <div class="approval-rule-summary-row">
          <span>${escapeHtml(issue.severity)}</span>
          <p>${escapeHtml(issue.summary)} · ${escapeHtml(issue.impact)}</p>
        </div>
      `).join("") || empty("当前还没有提交排期调整申请")}
    </div>
  `;
}

function renderOpsScheduleRequestTabs(activeTab) {
  return `
    <div class="ops-request-tabs" role="tablist" aria-label="申请类型">
      ${opsScheduleRequestTabs.map((tab) => `
        <button class="${tab.id === activeTab ? "active" : ""}" type="button" role="tab" aria-selected="${tab.id === activeTab ? "true" : "false"}" data-action="ops-schedule-request-tab" data-tab="${escapeAttr(tab.id)}">
          ${escapeHtml(tab.label)}
        </button>
      `).join("")}
    </div>
  `;
}

function renderOpsTaskEditRequestPane(selected, selectedTask, taskEditDraft) {
  if (!selected || !selectedTask || !taskEditDraft) return empty("请选择日历里的一个任务卡后再提交任务内容编辑申请");
  const changes = opsScheduleTaskEditChanges(taskEditDraft);
  const materialChanged = opsScheduleMaterialChanged(taskEditDraft);
  const videoFiles = taskEditDraft.videoFiles ?? [];
  const totalVideoSize = videoFiles.reduce((sum, file) => sum + (file.size || 0), 0);
  return `
    <div class="ops-request-pane ops-task-edit-request">
      <div class="ops-request-pane-head">
        <div>
          <strong>申请编辑现有任务内容</strong>
          <small>修改任务名称、描述、物料清单、SOP 或补充任务操作视频；提交后进入任务管理员的问题处理看板。</small>
        </div>
        <span class="${badgeClass(materialChanged ? "待处理" : "草稿")}">${materialChanged ? "CC 物料管理员" : "任务管理员处理"}</span>
      </div>
      <div class="ops-task-edit-grid">
        <label>任务名称
          <input data-action="ops-task-edit-field" data-field="title" value="${escapeAttr(taskEditDraft.title)}" />
        </label>
        <label class="wide">任务描述
          <textarea data-action="ops-task-edit-field" data-field="description">${escapeHtml(taskEditDraft.description)}</textarea>
        </label>
        <label class="wide">物料清单
          <textarea data-action="ops-task-edit-field" data-field="materialList">${escapeHtml(taskEditDraft.materialList)}</textarea>
        </label>
        <label class="wide">SOP
          <textarea data-action="ops-task-edit-field" data-field="sop">${escapeHtml(taskEditDraft.sop)}</textarea>
        </label>
        <label class="wide">申请原因
          <textarea data-action="ops-task-edit-field" data-field="reason">${escapeHtml(taskEditDraft.reason)}</textarea>
        </label>
        <label class="upload-dropzone task-edit-video-dropzone ops-task-edit-video-dropzone wide" data-dropzone="ops-task-edit-video">
          <input type="file" accept="video/*,.mp4,.mov,.mkv,.m4v,.avi,.webm" multiple data-action="ops-task-edit-video-input" />
          <span>${videoFiles.length ? "继续拖拽或点击补充任务操作视频" : "上传任务操作视频"}</span>
          <small>${videoFiles.length ? `${videoFiles.length} 个视频 · ${formatFileSize(totalVideoSize)}` : "支持 MP4、MOV、MKV、M4V、AVI、WEBM"}</small>
        </label>
      </div>
      ${changes.length || videoFiles.length ? `
        <div class="ops-request-change-list">
          ${changes.map((change) => `<p>${escapeHtml(change)}</p>`).join("")}
          ${videoFiles.length ? `<p>任务视频：${escapeHtml(videoFiles.map((file) => file.name).join("、"))}</p>` : ""}
        </div>
      ` : `<p class="gate-note">当前还没有字段变化；仍可提交给任务管理员补充确认。</p>`}
      <div class="action-row">
        ${actionButton({ label: "提交任务内容编辑申请", action: "ops-schedule-adjustment", permission: "requestScheduleAdjustment", attrs: { kind: "task-edit", id: selected.id } })}
      </div>
    </div>
  `;
}

function renderOpsRescheduleRequestPane(selected, original) {
  if (!selected) return empty("请选择日历里的一个任务卡");
  return `
    <div class="ops-request-pane">
      <div class="ops-request-pane-head">
        <div>
          <strong>申请调整排期</strong>
          <small>拖拽任务卡到新的日期或班次后，提交给任务管理员确认是否改动正式排期。</small>
        </div>
      </div>
      <dl class="compact-dl">
        <div><dt>原排期</dt><dd>${escapeHtml(original ? `${original.date} ${original.shift} ${original.station}` : "原排期未找到")}</dd></div>
        <div><dt>拟调整</dt><dd>${escapeHtml(`${selected.date} ${selected.shift} ${selected.station}`)}</dd></div>
      </dl>
      <div class="action-row">
        ${actionButton({ label: "提交调整排期申请", action: "ops-schedule-adjustment", permission: "requestScheduleAdjustment", attrs: { kind: "move", id: selected.id } })}
      </div>
    </div>
  `;
}

function renderOpsRemoveScheduleRequestPane(selected, selectedTask, original, ctx) {
  if (!selected) return empty("请选择日历里的一个任务卡");
  const materials = selectedTask ? scheduleTaskMaterialNames(selectedTask.id, ctx.projectMaterials) : "选择任务卡后查看";
  return `
    <div class="ops-request-pane">
      <div class="ops-request-pane-head">
        <div>
          <strong>申请移除排期</strong>
          <small>只把该任务从当前发布排期中移出，不修改任务名称、描述、物料或 SOP。</small>
        </div>
      </div>
      <dl class="compact-dl">
        <div><dt>当前排期</dt><dd>${escapeHtml(original ? `${original.date} ${original.shift} ${original.station}` : `${selected.date} ${selected.shift} ${selected.station}`)}</dd></div>
        <div><dt>影响物料</dt><dd>${escapeHtml(materials)}</dd></div>
      </dl>
      <div class="action-row">
        ${actionButton({ label: "申请移除排期", action: "ops-schedule-adjustment", permission: "requestScheduleAdjustment", className: "secondary", attrs: { kind: "remove", id: selected.id } })}
      </div>
    </div>
  `;
}

function renderOpsAddTaskRequestPane(ctx, draft, dates, selected) {
  const addTaskOptions = opsScheduleAddTaskOptions(ctx, draft);
  if (!state.opsScheduleAddTaskId && addTaskOptions[0]) state.opsScheduleAddTaskId = addTaskOptions[0].id;
  const addTask = taskById(state.opsScheduleAddTaskId);
  return `
    <div class="ops-request-pane ops-add-task-request">
      <div class="ops-request-pane-head">
        <div>
          <strong>申请增加单个任务</strong>
          <small>选择任务和建议落位，提交后由任务管理员检查物料、时长和排期冲突。</small>
        </div>
      </div>
      <div class="ops-add-task-grid">
        <label>任务
          <select data-action="ops-schedule-add-field" data-field="taskId">
            ${selectOptions(addTaskOptions.map((task) => ({ value: task.id, label: `${task.title} · ${formatHours(taskCurrentEffectiveHours(task))}/${formatHours(taskTargetEffectiveHours(task))}h` })), state.opsScheduleAddTaskId)}
          </select>
        </label>
        <label>日期
          <select data-action="ops-schedule-add-field" data-field="date">
            ${selectOptions(dates.map((date) => ({ value: date, label: date })), state.opsScheduleAddDate || dates[0])}
          </select>
        </label>
        <label>班次
          <select data-action="ops-schedule-add-field" data-field="shift">
            ${selectOptions(scheduleShifts.map((shift) => ({ value: shift, label: shift })), state.opsScheduleAddShift)}
          </select>
        </label>
      </div>
      ${addTask ? renderCollectionHoursProgress(addTask) : ""}
      <div class="action-row">
        ${actionButton({ label: "申请增加单个任务", action: "ops-schedule-adjustment", permission: "requestScheduleAdjustment", attrs: { kind: "add", id: selected?.id ?? "" }, disabledReason: addTask ? "" : "当前没有可申请增加的任务。" })}
      </div>
    </div>
  `;
}

function renderOpsScheduleRequestPane(ctx, draft, selected, selectedTask, original, dates, taskEditDraft) {
  const activeTab = opsScheduleRequestTabs.some((tab) => tab.id === state.opsScheduleRequestTab)
    ? state.opsScheduleRequestTab
    : "task-edit";
  if (activeTab === "reschedule") return renderOpsRescheduleRequestPane(selected, original);
  if (activeTab === "add") return renderOpsAddTaskRequestPane(ctx, draft, dates, selected);
  if (activeTab === "remove") return renderOpsRemoveScheduleRequestPane(selected, selectedTask, original, ctx);
  return renderOpsTaskEditRequestPane(selected, selectedTask, taskEditDraft);
}

function renderOpsLeadScheduleEditor(ctx, plan) {
  const draft = state.opsScheduleEditDraft?.id === plan.id ? state.opsScheduleEditDraft : opsScheduleDraftFromPlan(plan);
  setOpsScheduleDefaults(draft);
  const station = state.opsScheduleEditStation || draft.scheduleAssignments[0]?.station || vnScheduleStations()[0];
  const stationAssignments = draft.scheduleAssignments.filter((assignment) => assignment.station === station);
  const selected = draft.scheduleAssignments.find((assignment) => assignment.id === state.selectedScheduleAssignmentId) ?? stationAssignments[0];
  const original = scheduleAssignmentsForPlan(plan).find((assignment) => assignment.id === selected?.id);
  const selectedTask = selected ? taskById(selected.taskId) : null;
  const dates = scheduleDatesForPlan(draft);
  const taskEditDraft = ensureOpsScheduleTaskEditDraft(selected, selectedTask);
  return `
    <div class="vn-schedule-page vn-schedule-main-page ops-schedule-page ops-schedule-edit-page">
      <section class="schedule-main-head">
        <div>
          <span class="section-kicker">编辑已发布排期</span>
          <h3>${escapeHtml(plan.title)}</h3>
          <p>运营组长只提交单任务调整申请；任务管理员确认后再修改正式排期、任务和物料关系。</p>
        </div>
        <div class="schedule-publish-state">
          <span class="${badgeClass("待处理")}">申请草稿</span>
          <small>选择工位后拖拽单个任务卡片重新排期</small>
        </div>
        <div class="action-row">
          <button class="secondary" data-action="cancel-ops-schedule-edit">返回已发布排期</button>
        </div>
      </section>
      <section class="ops-schedule-editor-controls">
        <label>工位
          <select data-action="ops-schedule-station">
            ${selectOptions(vnScheduleStations().map((item) => ({ value: item, label: item })), station)}
          </select>
        </label>
        <div><span>当前工位任务卡</span><strong>${stationAssignments.length}</strong></div>
        <div><span>计划日期</span><strong>${escapeHtml(`${draft.startDate} 至 ${draft.endDate}`)}</strong></div>
        <div><span>申请方式</span><strong>单任务流转给任务管理员</strong></div>
      </section>
      <section class="schedule-calendar-panel">
        <div class="schedule-section-head">
          <strong>${escapeHtml(station)} 日历视图</strong>
          <small>拖拽任务卡到新的日期或班次后，在“调整排期”页签提交申请。</small>
        </div>
        ${renderStationScheduleCalendar(draft.scheduleAssignments, station, dates, scheduleShifts, { editable: true, compact: true, selectable: true })}
      </section>
      <section class="panel-card ops-adjustment-panel">
        <div class="schedule-section-head">
          <strong>向任务管理员提交申请</strong>
          <span class="${badgeClass(selected ? "待处理" : "待排期")}">${selected ? "已选择任务" : "未选择任务"}</span>
        </div>
        ${selected ? `
          <dl class="compact-dl">
            <div><dt>任务</dt><dd>${escapeHtml(selectedTask?.title ?? selected.taskId)}</dd></div>
            <div><dt>原排期</dt><dd>${escapeHtml(original ? `${original.date} ${original.shift} ${original.station}` : "原排期未找到")}</dd></div>
            <div><dt>拟调整</dt><dd>${escapeHtml(`${selected.date} ${selected.shift} ${selected.station}`)}</dd></div>
            <div><dt>进度</dt><dd>${formatHours(taskCurrentEffectiveHours(selectedTask))}h / ${formatHours(taskTargetEffectiveHours(selectedTask))}h</dd></div>
          </dl>
          ${renderCollectionHoursProgress(selectedTask)}
        ` : empty("请选择日历里的一个任务卡")}
        ${renderOpsScheduleRequestTabs(state.opsScheduleRequestTab)}
        ${renderOpsScheduleRequestPane(ctx, draft, selected, selectedTask, original, dates, taskEditDraft)}
        ${renderOpsScheduleRequestHistory(ctx)}
      </section>
    </div>
  `;
}

function renderOpsLeadScheduleDispatch(ctx, plan) {
  if (state.opsScheduleEditPlanId === plan.id) return renderOpsLeadScheduleEditor(ctx, plan);
  const assignments = scheduleAssignmentsForPlan(plan);
  const plannedHours = assignments.reduce((sum, assignment) => sum + scheduleAssignmentPlannedHours(assignment), 0);
  const savedModel = { ...plan, scheduleAssignments: assignments };
  const selected = assignments.find((assignment) => assignment.id === state.selectedScheduleAssignmentId) ?? assignments[0];
  const selectedTask = selected ? taskById(selected.taskId) : null;
  const impactedMaterials = selectedTask ? scheduleTaskMaterialNames(selectedTask.id, ctx.projectMaterials) : "选择任务卡后查看";
  const activeIssues = ctx.openIssues.filter((issue) => ["现场执行问题", "现场问题", "物料问题"].includes(issue.type) && issue.status !== "已关闭").length;
  return `
    <div class="vn-schedule-page vn-schedule-main-page ops-schedule-page">
      <section class="schedule-main-head">
        <div>
          <span class="section-kicker">已发布排期</span>
          <h3>${escapeHtml(plan.title)}</h3>
        </div>
        <div class="schedule-publish-state">
          <span class="${badgeClass("已发布")}">已发布</span>
        </div>
        <div class="action-row">
          ${actionButton({ label: "编辑排期", action: "edit-ops-schedule", permission: "requestScheduleAdjustment", className: "secondary", attrs: { id: plan.id } })}
          <button class="secondary" data-action="jump" data-module="execution">进入现场执行</button>
          ${actionButton({ label: "上报现场问题", action: "create-issue", permission: "reportIssue", attrs: { type: "现场问题" } })}
        </div>
      </section>
      <section class="schedule-summary-strip">
        <div><span>已排任务</span><strong>${new Set(assignments.map((assignment) => assignment.taskId)).size}</strong></div>
        <div><span>任务卡片</span><strong>${assignments.length}</strong></div>
        <div><span>计划有效小时</span><strong>${formatHours(plannedHours)}h</strong></div>
        <div><span>现场问题</span><strong>${activeIssues}</strong></div>
      </section>
      <section class="schedule-calendar-panel">
        <div class="schedule-section-head">
          <strong>已发布日历视图</strong>
        </div>
        ${renderScheduleCalendarFilters(savedModel)}
        ${renderVnScheduleCalendar(savedModel, ctx, { compact: true, selectable: true })}
      </section>
      <section class="panel-card ops-adjustment-panel">
        <div class="schedule-section-head">
          <strong>单任务调整</strong>
          <span class="${badgeClass(selected ? "待处理" : "待排期")}">${selected ? "可提交调整" : "未选择任务"}</span>
        </div>
        ${selected ? `
          <dl class="compact-dl">
            <div><dt>任务</dt><dd>${escapeHtml(selectedTask?.title ?? selected.taskId)}</dd></div>
            <div><dt>原排期</dt><dd>${escapeHtml(`${selected.date} ${selected.shift} ${selected.station}`)}</dd></div>
            <div><dt>目标小时</dt><dd>${formatHours(selected.plannedEffectiveHours)}h</dd></div>
            <div><dt>涉及物料</dt><dd>${escapeHtml(impactedMaterials)}</dd></div>
          </dl>
          <div class="action-row">
            ${actionButton({ label: "进入编辑排期处理", action: "edit-ops-schedule", permission: "requestScheduleAdjustment", className: "secondary", attrs: { id: plan.id } })}
          </div>
        ` : empty("请选择日历里的一个任务卡")}
      </section>
    </div>
  `;
}

function renderScheduleDispatch(ctx) {
  if (ctx.project.id === "vn-tabletop") return renderVnScheduleDispatch(ctx);
  return `
    <div class="flow-lanes">
      <article class="lane schedule-plan-lane">
        <span class="lane-index">1</span>
        <h3>每周任务计划</h3>
        ${ctx.projectSchedules.map((plan) => renderSchedulePlanCard(plan, ctx)).join("") || empty("还没有排期")}
      </article>
      <article class="lane">
        <span class="lane-index">2</span>
        <h3>发布前检查</h3>
        ${renderMaterialGate(ctx)}
      </article>
      <article class="lane">
        <span class="lane-index">3</span>
        <h3>工单发布</h3>
        ${ctx.projectOrders.map((order) => {
          const canRelease = canReleaseWorkOrder(order, ctx.projectMaterials, taskMaterialLinks, state.schedulePlans);
          const dispatchCount = dispatchesForOrder(order.id).length;
          return `
          <div class="work-card">
            <span class="${badgeClass(canRelease ? "可发布" : "不可发布")}">${canRelease ? "可发布" : "不可发布"}</span>
            <strong>${order.title}</strong>
            <small>${order.target} · ${order.taskIds?.length ?? 0} 个任务 · 计划 ${order.plannedQuota} · 完成 ${order.completedQuota} · 派工 ${dispatchCount}</small>
            <div class="action-row">
              ${actionButton({ label: order.status === "待发布" ? "发布工单" : "更新发布状态", action: "publish-work-order", permission: "publishWorkOrder", attrs: { id: order.id }, disabledReason: canRelease ? "" : "发布前检查未通过，先处理物料或阻塞项。" })}
              ${actionButton({ label: "生成派工任务", action: "release-dispatches", permission: "releaseDispatches", className: "secondary", attrs: { id: order.id }, disabledReason: canRelease ? "" : "发布前检查未通过，派工任务暂不生成。" })}
            </div>
          </div>
        `;
        }).join("") || empty("还没有工单")}
      </article>
      <article class="lane">
        <span class="lane-index">4</span>
        <h3>提前提单</h3>
        ${renderAdvanceTaskPanel(ctx)}
      </article>
    </div>
  `;
}

function renderExecution(ctx) {
  if (state.roleId === "collector") return renderCollectorTaskBoard(ctx);
  if (state.roleId === "ops-lead") return renderOpsLeadExecutionWorkbench(ctx);
  return `
    <div class="content-grid two">
      <article class="panel-card">
        <h3>团队工单与进度</h3>
        ${ctx.projectOrders.map((order) => `
          <div class="work-card">
            <span class="${badgeClass(order.status)}">${order.status}</span>
            <strong>${order.title}</strong>
            <small>${order.target} · 计划 ${order.plannedQuota} · 已完成 ${order.completedQuota}</small>
            ${progressBar(Math.round((order.completedQuota / Math.max(order.plannedQuota, 1)) * 100))}
            <div class="action-row">
              ${actionButton({ label: "运营组长确认", action: "confirm-work-order", permission: "confirmWorkOrder", attrs: { id: order.id } })}
              <button class="secondary" data-action="jump" data-module="submissions">查看提交入口</button>
            </div>
          </div>
        `).join("") || empty("当前项目没有执行工单")}
      </article>
      ${renderExecutionDispatchBoard(ctx)}
    </div>
  `;
}

function activeExecutionDispatches(ctx) {
  return ctx.projectDispatches.filter((dispatch) => !["待生成", "已取消", "已过期"].includes(dispatch.status));
}

function executionDispatchLabel(dispatch, index) {
  const task = taskById(dispatch.taskId);
  return task?.title ?? formatDispatchTitle(dispatch, index);
}

function materialReceiptKey(dispatch) {
  return `receipt:${dispatch.id}`;
}

function materialReceiptStatus(dispatch) {
  const stored = state.materialReceiptStatus[materialReceiptKey(dispatch)];
  if (stored) return stored;
  if (dispatch.status === "异常") return "接收异常";
  if (["执行中", "已提交"].includes(dispatch.status)) return "工位已接收";
  return "已下发";
}

function stationExecutionStatus(dispatch) {
  if (dispatch.status === "已提交") return "结果已回流";
  if (dispatch.status === "执行中") return "采集中";
  if (dispatch.status === "异常") return "报错";
  return "待开始";
}

function executionStationKey(date, shift, station) {
  return [date, shift, station].join("__");
}

function executionStationParts(key = "") {
  const [date = "", shift = "", station = ""] = String(key).split("__");
  return { date, shift, station };
}

function localIsoDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function localDateTime(date, hour, minute = 0) {
  return new Date(`${date}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function executionShiftEndAt(date, shift) {
  if (shift === "夜班") return addDays(localDateTime(date, executionShiftEndHours.夜班), 1);
  return localDateTime(date, executionShiftEndHours.白班);
}

function executionShiftNow(date, shift) {
  const now = new Date();
  if (date === localIsoDate(now)) return now;
  return shift === "夜班" ? addDays(localDateTime(date, 3, 30), 1) : localDateTime(date, 15, 30);
}

function executionShiftTiming(date, shift) {
  const now = executionShiftNow(date, shift);
  const endAt = executionShiftEndAt(date, shift);
  return {
    now,
    endAt,
    remainingHours: Math.max(0, (endAt.getTime() - now.getTime()) / 3600000),
  };
}

function formatExecutionRemainingHours(hours) {
  const value = Math.max(0, Number(hours) || 0);
  return (Math.round(value * 10) / 10).toFixed(1).replace(/\.0$/, "");
}

function ensureExecutionFilters(ctx) {
  const plan = primarySchedulePlan(ctx);
  const dates = plan ? scheduleDatesForPlan(plan) : [];
  if (!dates.includes(state.executionDate)) state.executionDate = dates[0] ?? "";
  if (!scheduleShifts.includes(state.executionShift)) state.executionShift = "白班";
  const stations = vnScheduleStations();
  if (!stations.includes(state.selectedExecutionStation)) state.selectedExecutionStation = stations[0] ?? "";
  return {
    plan,
    dates,
    stations,
    date: state.executionDate,
    shift: state.executionShift,
    assignments: plan ? scheduleAssignmentsForPlan(plan) : [],
  };
}

function assignmentDispatch(assignment) {
  return state.taskDispatches.find((dispatch) => (
    dispatch.projectId === state.projectId
    && dispatch.taskId === assignment.taskId
    && (!dispatch.assignee || dispatch.assignee === assignment.station)
    && !["待生成", "已取消", "已过期"].includes(dispatch.status)
  )) ?? null;
}

function executionAssignmentDone(assignment) {
  const dispatch = assignmentDispatch(assignment);
  if (dispatch?.status === "已提交") return true;
  const task = taskById(assignment.taskId);
  return ["已完成", "已采集", "已提交", "结果已回流"].includes(task?.collectionStatus)
    || ["已完成", "已采集", "已提交", "结果已回流"].includes(task?.status);
}

function executionAssignmentDoneForStation(assignment, key, index, total) {
  const { date, shift, station } = executionStationParts(key);
  if (
    date === vnExecutionMockCurrentDate
    && shift === vnExecutionMockCurrentShift
    && vnExecutionMockAddMaterialStations.has(station)
    && total > 1
  ) {
    return index < total - 1;
  }
  return executionAssignmentDone(assignment);
}

function executionAssignmentHasException(assignment) {
  return assignmentDispatch(assignment)?.status === "异常";
}

function executionStationMaterials(ctx, assignments) {
  const rows = new Map();
  assignments.forEach((assignment) => {
    taskMaterialLinksForTask(assignment.taskId).forEach((link) => {
      const material = ctx.projectMaterials.find((item) => item.id === link.materialId);
      const key = material?.id ?? link.materialId;
      const existing = rows.get(key) ?? {
        id: key,
        material,
        name: material?.name ?? link.materialId,
        unit: material?.unit ?? "件",
        requiredQuantity: 0,
        availableQuantity: materialAvailableQuantity(material),
        ready: Boolean(material) && materialRisk(material) === "clear",
        taskIds: [],
      };
      existing.requiredQuantity += Math.max(1, Number.parseInt(link.requiredQuantity ?? link.quantityPer100 ?? 1, 10) || 1);
      existing.availableQuantity = materialAvailableQuantity(material);
      existing.ready = existing.ready && Boolean(material) && materialRisk(material) === "clear";
      if (!existing.taskIds.includes(assignment.taskId)) existing.taskIds.push(assignment.taskId);
      rows.set(key, existing);
    });
  });
  return [...rows.values()].sort((a, b) => Number(a.ready) - Number(b.ready) || a.name.localeCompare(b.name, "zh-Hans-CN"));
}

function executionStationStatus(summary) {
  if (summary.hasException) return "异常";
  if (summary.needsAdditionalMaterial) return "需添加物料";
  if (!summary.totalCount) return summary.enabled ? "空闲" : "未启用";
  return "采集中";
}

function executionStationStatusClass(status) {
  return {
    采集中: "status-collecting",
    空闲: "status-idle",
    异常: "status-exception",
    未启用: "status-disabled",
    需添加物料: "status-replenishment",
  }[status] ?? "status-disabled";
}

function executionStationSummaries(ctx) {
  const model = ensureExecutionFilters(ctx);
  const enabledStations = new Set(model.assignments.map((assignment) => assignment.station));
  const shiftTiming = executionShiftTiming(model.date, model.shift);
  return model.stations.map((station) => {
    const stationAssignments = model.assignments
      .filter((assignment) => assignment.station === station)
      .sort((a, b) => a.date.localeCompare(b.date) || scheduleShifts.indexOf(a.shift) - scheduleShifts.indexOf(b.shift) || a.order - b.order);
    const currentAssignments = stationAssignments
      .filter((assignment) => assignment.date === model.date && assignment.shift === model.shift)
      .sort((a, b) => a.order - b.order);
    const key = executionStationKey(model.date, model.shift, station);
    const completionRows = currentAssignments.map((assignment, index) => ({
      assignment,
      done: executionAssignmentDoneForStation(assignment, key, index, currentAssignments.length),
    }));
    const completedAssignmentIds = new Set(completionRows
      .filter((row) => row.done)
      .map((row) => row.assignment.id));
    const completedCount = completionRows.filter((row) => row.done).length;
    const remainingTaskCount = Math.max(0, currentAssignments.length - completedCount);
    const nextAssignment = completionRows.find((row) => !row.done)?.assignment ?? currentAssignments[0] ?? null;
    const materials = executionStationMaterials(ctx, currentAssignments);
    const needsAdditionalTaskMaterial = shiftTiming.remainingHours > 2 && remainingTaskCount === 1;
    const needsAdditionalMaterial = Boolean(state.stationReplenishmentRecords[key])
      || materials.some((material) => !material.ready)
      || needsAdditionalTaskMaterial;
    const summary = {
      key,
      station,
      date: model.date,
      shift: model.shift,
      remainingHours: shiftTiming.remainingHours,
      plan: model.plan,
      assignments: currentAssignments,
      allAssignments: stationAssignments,
      materials,
      completedCount,
      completedAssignmentIds,
      remainingTaskCount,
      totalCount: currentAssignments.length,
      nextAssignment,
      enabled: enabledStations.has(station),
      hasException: Boolean(state.stationExceptionRecords[key]) || currentAssignments.some(executionAssignmentHasException),
      needsAdditionalTaskMaterial,
      needsAdditionalMaterial,
    };
    summary.status = executionStationStatus(summary);
    return summary;
  });
}

function executionStationSummaryByKey(ctx, key) {
  const parts = executionStationParts(key);
  const previous = {
    date: state.executionDate,
    shift: state.executionShift,
    station: state.selectedExecutionStation,
  };
  state.executionDate = parts.date || previous.date;
  state.executionShift = parts.shift || previous.shift;
  state.selectedExecutionStation = parts.station || previous.station;
  const summary = executionStationSummaries(ctx).find((item) => item.key === key) ?? null;
  state.executionDate = previous.date;
  state.executionShift = previous.shift;
  state.selectedExecutionStation = previous.station;
  return summary;
}

function selectedExecutionStationSummary(ctx, summaries = executionStationSummaries(ctx)) {
  const selected = summaries.find((summary) => summary.station === state.selectedExecutionStation) ?? summaries[0] ?? null;
  if (selected && state.selectedExecutionStation !== selected.station) state.selectedExecutionStation = selected.station;
  return selected;
}

function executionStatusCounts(summaries) {
  return ["采集中", "需添加物料", "异常", "空闲", "未启用"].map((status) => ({
    status,
    count: summaries.filter((summary) => summary.status === status).length,
  }));
}

function defaultStationReplenishmentDraft(summary = null) {
  return {
    key: summary?.key ?? "",
    station: summary?.station ?? "",
    date: summary?.date ?? "",
    shift: summary?.shift ?? "",
    query: "",
    note: "",
    materialSelections: [],
    submitted: false,
  };
}

function stationReplenishmentSelections(draft = state.stationReplenishmentDraft) {
  if (!Array.isArray(draft.materialSelections)) draft.materialSelections = [];
  return draft.materialSelections;
}

function stationReplenishmentErrors(draft = state.stationReplenishmentDraft) {
  const selections = stationReplenishmentSelections(draft);
  const invalidQuantity = selections.some((selection) => {
    const value = Number.parseInt(selection.quantity, 10);
    return !Number.isFinite(value) || value <= 0;
  });
  return {
    materialId: selections.length ? "" : "请选择已有物料或创建新物料需求",
    requestedMaterialName: selections.some((selection) => selection.type === "new" && !selection.name.trim()) ? "请填写需求物料名称" : "",
    requestedMaterialQuantity: invalidQuantity ? "请填写大于 0 的补料数量" : "",
    materialNeededBy: selections.some((selection) => selection.type === "new" && !selection.neededBy) ? "请填写需要入库时间" : "",
  };
}

function stationReplenishmentFieldError(errors, field) {
  return state.stationReplenishmentDraft.submitted && errors[field] ? `<small class="field-error">${escapeHtml(errors[field])}</small>` : "";
}

function updateStationReplenishmentSelection(key, field, value) {
  const selection = stationReplenishmentSelections().find((item) => item.key === key);
  if (selection) selection[field] = value;
}

function stationReplenishmentSearchResults(ctx) {
  const query = state.stationReplenishmentDraft.query.trim().toLowerCase();
  const selectedMaterialIds = new Set(stationReplenishmentSelections()
    .filter((selection) => selection.type === "existing")
    .map((selection) => selection.materialId));
  return ctx.projectMaterials
    .filter((material) => {
      if (!query || selectedMaterialIds.has(material.id)) return false;
      return [material.id, material.name, material.specification, material.reuseRule]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    })
    .sort((a, b) => {
      const readyWeight = (material) => materialRisk(material) === "clear" ? 1 : 0;
      return readyWeight(b) - readyWeight(a) || a.name.localeCompare(b.name, "zh-Hans-CN");
    })
    .slice(0, 8);
}

function stationReplenishmentHasExactMatch(ctx, query = state.stationReplenishmentDraft.query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return ctx.projectMaterials.some((material) => [material.id, material.name]
    .filter(Boolean)
    .some((value) => String(value).trim().toLowerCase() === normalized));
}

function renderOpsLeadExecutionWorkbench(ctx) {
  const summaries = executionStationSummaries(ctx);
  const selected = selectedExecutionStationSummary(ctx, summaries);
  return `
    <div class="ops-execution-page">
      <div class="ops-execution-layout">
        ${renderOpsLeadStationBoard(ctx, summaries)}
        ${renderOpsLeadStationDetail(ctx, selected)}
      </div>
      ${renderStationExceptionConfirm(ctx)}
    </div>
  `;
}

function renderOpsLeadStationBoard(ctx, summaries) {
  const model = ensureExecutionFilters(ctx);
  return `
    <article class="panel-card ops-station-panel">
      <div class="ops-station-board-head">
        <div>
          <h3>工位实时状态</h3>
        </div>
        <div class="ops-execution-filters">
          <label>日期
            <select data-action="execution-date">
              ${selectOptions(model.dates.map((date) => ({ value: date, label: date })), model.date)}
            </select>
          </label>
          <label>班次
            <select data-action="execution-shift">
              ${selectOptions(scheduleShifts.map((shift) => ({ value: shift, label: shift })), model.shift)}
            </select>
          </label>
        </div>
      </div>
      <div class="ops-station-status-strip">
        ${executionStatusCounts(summaries).map((item) => `
          <span class="${executionStationStatusClass(item.status)}"><b>${item.count}</b>${escapeHtml(item.status)}</span>
        `).join("")}
      </div>
      <div class="ops-station-grid">
        ${summaries.map((summary) => renderOpsLeadStationCard(summary)).join("") || empty("还没有已发布排期")}
      </div>
    </article>
  `;
}

function renderOpsLeadStationCard(summary) {
  const selected = state.selectedExecutionStation === summary.station;
  const nextTask = summary.nextAssignment ? taskById(summary.nextAssignment.taskId) : null;
  const progress = Math.round((summary.completedCount / Math.max(summary.totalCount, 1)) * 100);
  return `
    <button class="ops-station-card ${executionStationStatusClass(summary.status)} ${selected ? "selected" : ""}" data-action="select-execution-station" data-station="${escapeAttr(summary.station)}">
      <div class="ops-station-card-top">
        <strong>${escapeHtml(summary.station)}</strong>
        <span class="${badgeClass(summary.status)}">${escapeHtml(summary.status)}</span>
      </div>
      <div class="progress-cell">
        ${progressBar(progress)}
        <span>${summary.completedCount}/${summary.totalCount}</span>
      </div>
      <b>下个：${escapeHtml(nextTask?.title ?? "暂无下一任务")}</b>
    </button>
  `;
}

function renderOpsLeadStationDetail(ctx, summary) {
  if (!summary) {
    return `
      <aside class="panel-card ops-station-detail">
        <h3>工位详情</h3>
        ${empty("选择一个工位查看任务、物料和操作")}
      </aside>
    `;
  }
  const nextTask = summary.nextAssignment ? taskById(summary.nextAssignment.taskId) : null;
  const note = state.stationExecutionNotes[summary.key] ?? "";
  const replenishmentOpen = state.stationReplenishmentDraft.key === summary.key;
  const editScheduleButton = actionButton({
    label: "编辑任务/排期",
    action: "edit-station-schedule",
    permission: "requestScheduleAdjustment",
    className: summary.needsAdditionalTaskMaterial ? "ops-highlight-action" : "secondary",
    attrs: { key: summary.key },
    disabledReason: summary.assignments.length ? "" : "当前班次没有可编辑任务。",
  });
  return `
    <aside class="panel-card ops-station-detail">
      <div class="material-panel-head">
        <div>
          <h3>${escapeHtml(summary.station)}</h3>
          <small>${escapeHtml(summary.date)} · ${escapeHtml(summary.shift)}</small>
        </div>
        <span class="${badgeClass(summary.status)}">${escapeHtml(summary.status)}</span>
      </div>
      ${summary.needsAdditionalTaskMaterial ? `
        <section class="ops-add-material-callout">
          <strong>需添加物料</strong>
          <p>该工位在此班次需要增加任务，请点击下方按钮编辑任务排期，并立即通知物料管理员准备好新添加的物料</p>
          ${editScheduleButton}
        </section>
      ` : ""}
      <dl class="compact-dl">
        <div><dt>采集进度</dt><dd>${summary.completedCount}/${summary.totalCount}</dd></div>
        <div><dt>下一个任务</dt><dd>${escapeHtml(nextTask?.title ?? "暂无下一任务")}</dd></div>
        <div><dt>当前班次任务</dt><dd>${summary.totalCount}</dd></div>
        <div><dt>剩余时间</dt><dd>${formatExecutionRemainingHours(summary.remainingHours)}小时</dd></div>
        <div><dt>需用物料</dt><dd>${summary.materials.length}</dd></div>
        <div><dt>未采任务</dt><dd>${summary.remainingTaskCount}</dd></div>
      </dl>
      <section class="ops-station-detail-section">
        <h4>当前班次任务</h4>
        ${renderExecutionStationTaskList(summary)}
      </section>
      <section class="ops-station-detail-section" aria-label="确认物料已接收">
        <h4>当前班次物料</h4>
        ${renderExecutionStationMaterialList(summary)}
      </section>
      <label class="ops-station-note">
        现场备注
        <textarea data-action="station-execution-note" data-id="${escapeAttr(summary.key)}" placeholder="记录设备、场景、缺料、报错或补料说明">${escapeHtml(note)}</textarea>
      </label>
      <div class="action-row">
        ${actionButton({
          label: "标记工位异常",
          action: "open-station-exception-confirm",
          permission: "updateStationExecution",
          className: "danger-action",
          attrs: { key: summary.key },
          disabledReason: summary.hasException ? "该工位已标记异常。" : "",
        })}
        ${actionButton({
          label: replenishmentOpen ? "收起补料申请" : "提交补料申请",
          action: "toggle-station-replenishment",
          permission: "requestReplenishment",
          className: "secondary",
          attrs: { key: summary.key },
        })}
        ${summary.needsAdditionalTaskMaterial ? "" : editScheduleButton}
      </div>
      ${replenishmentOpen ? renderStationReplenishmentForm(ctx, summary) : ""}
    </aside>
  `;
}

function renderExecutionStationTaskList(summary) {
  return summary.assignments.length ? `
    <div class="ops-station-task-list">
      ${summary.assignments.map((assignment) => {
        const task = taskById(assignment.taskId);
        const done = summary.completedAssignmentIds?.has(assignment.id) ?? executionAssignmentDone(assignment);
        return `
          <div>
            <span class="${badgeClass(done ? "已完成" : "未完成")}">${done ? "已完成" : "未完成"}</span>
            <strong>${escapeHtml(task?.title ?? assignment.taskId)}</strong>
            <small>${formatHours(scheduleAssignmentPlannedHours(assignment))}h · ${escapeHtml(scheduleTaskMaterialNames(assignment.taskId, projectContext().projectMaterials))}</small>
          </div>
        `;
      }).join("")}
    </div>
  ` : empty("当前班次没有任务");
}

function renderExecutionStationMaterialList(summary) {
  return summary.materials.length ? `
    <div class="ops-station-material-list">
      ${summary.materials.map((row) => `
        <div>
          <span class="material-ready-dot ${row.ready ? "ready" : "not-ready"}" title="${escapeAttr(row.ready ? "物料可用" : "物料不可用")}" aria-label="${escapeAttr(row.ready ? "物料可用" : "物料不可用")}"></span>
          <div>
            <strong>${escapeHtml(row.name)}</strong>
            <small>需求 ${row.requiredQuantity}${escapeHtml(row.unit)} / 可用 ${row.availableQuantity}${escapeHtml(row.unit)} · ${row.ready ? "可用" : "不可用"}</small>
          </div>
        </div>
      `).join("")}
    </div>
  ` : empty("当前班次没有物料需求");
}

function renderStationReplenishmentExistingCard(ctx, selection, errors) {
  const material = ctx.projectMaterials.find((item) => item.id === selection.materialId);
  if (!material) return "";
  return `
    <div class="selected-material selected-material-detail" data-station-replenishment-key="${escapeAttr(selection.key)}">
      <figure class="selected-material-image ${material.imageUrl ? "has-image" : ""}">
        <div>${material.imageUrl ? "物料图片" : "物料图片待补充"}</div>
        <figcaption>${escapeHtml(material.imageUrl ? material.imageUrl.replace("mock://materials/", "") : "暂无图片")}</figcaption>
      </figure>
      <div class="selected-material-body">
        <div class="selected-material-title">
          <span class="${badgeClass(materialRisk(material) === "clear" ? "可用" : "待处理")}">${materialRisk(material) === "clear" ? "可用" : "未就绪"}</span>
          <strong>${escapeHtml(material.name)}</strong>
        </div>
        <div class="selected-material-facts">
          <div>
            <span>物料 ID</span>
            <strong>${escapeHtml(material.id)}</strong>
          </div>
          <div>
            <span>可用数量</span>
            <strong>${materialAvailableQuantity(material)}${escapeHtml(material.unit ?? "件")}</strong>
          </div>
          <label class="selected-material-quantity">
            <span>补料数量</span>
            <input type="number" min="1" data-action="station-replenishment-selection" data-key="${escapeAttr(selection.key)}" data-field="quantity" value="${escapeAttr(selection.quantity ?? "1")}" />
            ${stationReplenishmentFieldError(errors, "requestedMaterialQuantity")}
          </label>
        </div>
      </div>
      <button class="secondary selected-material-remove" data-action="remove-station-replenishment-selection" data-key="${escapeAttr(selection.key)}">移除</button>
    </div>
  `;
}

function renderStationReplenishmentNewMaterial(selection, errors) {
  return `
    <div class="new-material-request active single-task-new-material-request" data-station-replenishment-key="${escapeAttr(selection.key)}">
      <div class="material-search-head">
        <div>
          <span>提交新物料需求</span>
          <small>提交后进入待采购需求，并同步生成物料问题。</small>
        </div>
        <button class="secondary" data-action="remove-station-replenishment-selection" data-key="${escapeAttr(selection.key)}">移除</button>
      </div>
      <div class="new-material-request-grid">
        <label>需求物料名称
          <input data-action="station-replenishment-selection" data-key="${escapeAttr(selection.key)}" data-field="name" value="${escapeAttr(selection.name)}" placeholder="例如 浅口陶瓷碗" />
          ${stationReplenishmentFieldError(errors, "requestedMaterialName")}
        </label>
        <label>需求数量
          <input type="number" min="1" data-action="station-replenishment-selection" data-key="${escapeAttr(selection.key)}" data-field="quantity" value="${escapeAttr(selection.quantity ?? "1")}" />
          ${stationReplenishmentFieldError(errors, "requestedMaterialQuantity")}
        </label>
        <label>需要入库时间
          <input type="datetime-local" data-action="station-replenishment-selection" data-key="${escapeAttr(selection.key)}" data-field="neededBy" value="${escapeAttr(selection.neededBy ?? "2026-05-23T10:00")}" />
          ${stationReplenishmentFieldError(errors, "materialNeededBy")}
        </label>
        <label class="wide">规格或备注
          <input data-action="station-replenishment-selection" data-key="${escapeAttr(selection.key)}" data-field="spec" value="${escapeAttr(selection.spec ?? "")}" placeholder="颜色、尺寸、禁用材质、是否可替代" />
        </label>
      </div>
    </div>
  `;
}

function renderStationReplenishmentForm(ctx, summary) {
  const draft = state.stationReplenishmentDraft;
  const errors = stationReplenishmentErrors(draft);
  const selections = stationReplenishmentSelections(draft);
  const results = stationReplenishmentSearchResults(ctx);
  const query = draft.query.trim();
  const canCreateMaterial = Boolean(query) && !stationReplenishmentHasExactMatch(ctx, query);
  return `
    <section class="ops-replenishment-form">
      <div class="material-search-head">
        <span>补料申请 · ${escapeHtml(summary.station)}</span>
        <small>${escapeHtml(summary.date)} ${escapeHtml(summary.shift)}</small>
      </div>
      <input data-action="station-replenishment-query" value="${escapeAttr(draft.query)}" placeholder="输入物料名称搜索或创建，例如 浅口陶瓷碗" />
      ${selections.length ? `
        <div class="single-task-material-stack">
          ${selections.map((selection) => selection.type === "existing"
            ? renderStationReplenishmentExistingCard(ctx, selection, errors)
            : renderStationReplenishmentNewMaterial(selection, errors)).join("")}
        </div>
      ` : ""}
      ${stationReplenishmentFieldError(errors, "materialId")}
      ${query ? `
        <div class="material-search-results">
          ${results.map((material) => `
            <button data-action="select-station-replenishment-material" data-id="${escapeAttr(material.id)}">
              <span class="${badgeClass(materialRisk(material) === "clear" ? "可用" : "待处理")}">${materialRisk(material) === "clear" ? "可用" : "未就绪"}</span>
              <strong>${escapeHtml(material.name)}</strong>
              <small>${escapeHtml(material.id)} · ${escapeHtml(material.specification)}</small>
            </button>
          `).join("")}
          ${canCreateMaterial ? `
            <button class="create-material-option" data-action="select-new-station-replenishment-material" data-name="${escapeAttr(query)}">
              <span class="${badgeClass("待处理")}">创建新物料</span>
              <strong>${escapeHtml(query)}</strong>
              <small>提交现场补料需求</small>
            </button>
          ` : ""}
          ${results.length || canCreateMaterial ? "" : `<div class="empty-state">输入物料名称后显示可选物料。</div>`}
        </div>
      ` : ""}
      <label class="ops-station-note">
        补料说明
        <textarea data-action="station-replenishment-note" placeholder="说明缺件、损耗、规格不符或替代要求">${escapeHtml(draft.note)}</textarea>
      </label>
      <div class="action-row">
        ${actionButton({ label: "提交补料申请", action: "submit-station-replenishment", permission: "requestReplenishment" })}
        <button class="secondary" data-action="cancel-station-replenishment">取消</button>
      </div>
    </section>
  `;
}

function renderStationExceptionConfirm(ctx) {
  const key = state.stationExceptionConfirm?.key;
  if (!key) return "";
  const summary = executionStationSummaryByKey(ctx, key);
  return `
    <div class="ops-confirm-backdrop">
      <section class="ops-confirm-dialog" role="dialog" aria-modal="true" aria-label="确认标记工位异常">
        <h3>确认标记工位异常？</h3>
        <p>${escapeHtml(summary?.station ?? "当前工位")} 会进入异常状态，并同步生成现场问题记录。</p>
        <div class="action-row">
          ${actionButton({ label: "确认标记异常", action: "confirm-station-exception", permission: "updateStationExecution", className: "danger-action", attrs: { key } })}
          <button class="secondary" data-action="cancel-station-exception-confirm">取消</button>
        </div>
      </section>
    </div>
  `;
}

function renderExecutionDispatchBoard(ctx) {
  const activeDispatches = ctx.projectDispatches.filter((dispatch) => !["待生成", "已取消", "已过期"].includes(dispatch.status));
  if (!activeDispatches.length) {
    return `
      <article class="panel-card">
        <h3>工位与执行对象</h3>
        <div class="station-grid">
          ${Array.from({ length: 8 }, (_, index) => `
            ${actionButton({
              label: `
                <strong>${currentProject().kind === "station" ? `工位 ${String(index + 1).padStart(2, "0")}` : `采集员 ${index + 1}`}</strong>
                <small>待分配</small>
              `,
              action: "mock-log",
              permission: "manageStations",
              className: "station",
              attrs: { message: `已打开工位 ${index + 1} 详情` },
            })}
          `).join("")}
        </div>
        ${actionButton({ label: "上报现场问题", action: "create-issue", permission: "reportIssue", attrs: { type: "现场问题" } })}
      </article>
    `;
  }
  return `
    <article class="panel-card">
      <h3>派工接收与工位执行</h3>
      ${activeDispatches.map((dispatch, index) => `
        <div class="dispatch-row">
          <div>
            <span class="${badgeClass(dispatch.status)}">${escapeHtml(dispatch.status)}</span>
            <strong>${escapeHtml(formatDispatchTitle(dispatch, index))}</strong>
            <small>${escapeHtml(dispatch.team)} · ${escapeHtml(dispatch.assignee)} · ${escapeHtml(dispatch.device)}</small>
          </div>
          <div class="progress-cell">
            ${progressBar(Math.round((dispatch.completedQuota / Math.max(dispatch.targetQuota, 1)) * 100))}
            <span>${dispatch.completedQuota}/${dispatch.targetQuota}</span>
          </div>
        </div>
      `).join("")}
      ${actionButton({ label: "上报现场问题", action: "create-issue", permission: "reportIssue", attrs: { type: "现场问题" } })}
    </article>
  `;
}

function buildCollectionCards(ctx) {
  const activeDispatches = ctx.projectDispatches.filter((dispatch) => !["待生成", "已取消", "已过期"].includes(dispatch.status));
  const dispatchCards = activeDispatches.map((dispatch, index) => {
    const task = taskById(dispatch.taskId);
    const key = collectionActionKey(dispatch.taskId, dispatch.id);
    const submitted = dispatch.status === "已提交";
    const claimed = state.claimedCollectionTasks.includes(key) || ["执行中", "已提交"].includes(dispatch.status);
    const configured = state.configuredCollectionTasks.includes(key) || submitted;
    const started = state.startedCollectionTasks.includes(key) || ["执行中", "已提交"].includes(dispatch.status);
    return {
      id: key,
      taskId: dispatch.taskId,
      dispatchId: dispatch.id,
      title: task?.title ?? dispatch.taskId,
      subtitle: `${task?.sceneL1 ?? "采集"} · ${task?.sceneL2 ?? dispatch.team} · ${dispatch.assignee}`,
      quota: dispatch.targetQuota,
      done: Math.min(dispatch.completedQuota, dispatch.targetQuota),
      duration: currentProject().kind === "station" ? "12-18 分钟" : "30-45 分钟",
      device: dispatch.device,
      difficulty: index % 3 === 0 ? "标准" : "简单",
      status: submitted ? "已提交" : dispatch.status,
      claimed,
      configured,
      started,
      available: ["待领取", "执行中", "异常"].includes(dispatch.status) && !submitted,
      recommended: dispatch.status === "待领取" || index < 2,
      source: `派工任务 · ${dispatch.team}`,
    };
  });
  return dispatchCards;
}

function visibleCollectionCards(ctx) {
  const query = state.collectorSearch.trim().toLowerCase();
  let cards = buildCollectionCards(ctx);
  if (state.collectorOnlyAvailable) cards = cards.filter((card) => card.available || card.claimed);
  if (query) {
    cards = cards.filter((card) => `${card.title} ${card.subtitle} ${card.status} ${card.source}`.toLowerCase().includes(query));
  }
  return cards.sort((a, b) => {
    if (state.collectorSort === "progress") return (b.done / Math.max(b.quota, 1)) - (a.done / Math.max(a.quota, 1));
    if (state.collectorSort === "quota") return b.quota - a.quota;
    if (state.collectorSort === "default") return a.title.localeCompare(b.title, "zh-Hans-CN");
    const score = (card) => (card.claimed ? 10000 : 0) + (card.configured ? 3000 : 0) + (card.recommended ? 1000 : 0) + (card.quota - card.done);
    return score(b) - score(a);
  });
}

function renderCollectorTaskBoard(ctx) {
  const cards = visibleCollectionCards(ctx);
  const sorts = [
    ["recommend", "推荐领取"],
    ["quota", "需求量优先"],
    ["progress", "进度优先"],
    ["default", "默认"],
  ];
  return `
    <section class="collector-board">
      <div class="collector-toolbar">
        <label class="review-search collector-search">
          <input data-action="collector-search" value="${escapeAttr(state.collectorSearch)}" placeholder="搜索采集任务 / 场景 / 状态" />
          <span>⌕</span>
        </label>
        <button class="toggle-chip ${state.collectorOnlyAvailable ? "active" : ""}" data-action="toggle-collector-available">
          仅看可领取
        </button>
        <div class="sort-chips">
          ${sorts.map(([id, label]) => `
            <button class="${state.collectorSort === id ? "active" : "secondary"}" data-action="set-collector-sort" data-id="${id}">${label}</button>
          `).join("")}
        </div>
      </div>
      <div class="collector-card-grid">
        ${cards.map((card) => renderCollectorTaskCard(card)).join("") || empty("没有符合筛选条件的采集任务")}
      </div>
    </section>
  `;
}

function renderCollectorTaskCard(card) {
  const progress = Math.round((card.done / Math.max(card.quota, 1)) * 100);
  const actionAttrs = { id: card.taskId ?? card.id, title: card.title, "dispatch-id": card.dispatchId };
  return `
    <article class="collector-task-card ${card.claimed ? "claimed" : ""}">
      <div class="collector-card-head">
        <div>
          <span class="${badgeClass(card.status)}">${card.status}</span>
          <strong>${card.title}</strong>
          <small>${card.subtitle}</small>
        </div>
        <small>${card.source}</small>
      </div>
      <dl class="collector-config">
        <div><dt>设备</dt><dd>${card.device}</dd></div>
        <div><dt>时长</dt><dd>${card.duration}</dd></div>
        <div><dt>难度</dt><dd>${card.difficulty}</dd></div>
      </dl>
      <div class="review-progress-row collector-progress">
        <span>完成量</span>
        ${progressBar(progress)}
        <b>${card.done}/${card.quota}</b>
      </div>
      <div class="collector-steps">
        <span class="${card.claimed ? "done" : ""}">领取</span>
        <span class="${card.configured ? "done" : ""}">配置</span>
        <span class="${card.started ? "done" : ""}">采集</span>
        <span>提交</span>
      </div>
      <div class="collector-card-actions">
        ${actionButton({
          label: card.claimed ? "已领取" : "领取任务",
          action: "claim-collection-task",
          permission: "claimCollectionTask",
          attrs: actionAttrs,
          disabledReason: card.claimed ? "已领取该任务。" : !card.available ? "前置条件未完成，暂时不能领取。" : "",
        })}
        ${actionButton({
          label: card.configured ? "已配置" : "配置采集",
          action: "configure-collection-task",
          permission: "configureCollectionTask",
          className: "secondary",
          attrs: actionAttrs,
          disabledReason: !card.claimed ? "先领取任务后再配置。" : "",
        })}
        ${actionButton({
          label: "开始采集",
          action: "start-collection-task",
          permission: "startCollectionTask",
          attrs: actionAttrs,
          disabledReason: !card.configured ? "先完成采集配置。" : "",
        })}
        ${actionButton({
          label: "提交批次",
          action: "submit-collection-task",
          permission: "submitCollection",
          className: "secondary",
          attrs: actionAttrs,
          disabledReason: !card.configured ? "先完成采集配置。" : !card.started ? "先开始采集并完成本任务检查后再提交批次。" : "",
        })}
      </div>
    </article>
  `;
}

function materialTaskTitle(material) {
  const taskIds = material.taskIds?.length ? material.taskIds : [material.taskId].filter(Boolean);
  return taskIds.map(taskTitle).join("、") || "项目通用物料";
}

const materialStatusLabels = {
  idle: "空闲",
  planned: "已规划",
  in_use: "使用中",
  need_purchase: "需购买",
  need_replenishment: "需补充",
  unavailable: "不可用",
};

const bindingStatusLabels = {
  draft: "草稿",
  pending_review: "待审核",
  approved: "已通过",
  needs_review: "需复核",
  rejected: "已拒绝",
};

function priorityWeight(priority) {
  return { 高: 3, 中: 2, 低: 1 }[priority] ?? 0;
}

function materialStatusLabel(status) {
  const value = typeof status === "object" ? status?.status : status;
  return materialStatusLabels[value] ?? value ?? "空闲";
}

function bindingStatusLabel(status) {
  return bindingStatusLabels[status] ?? status ?? "待审核";
}

function materialBindingSummary(bindings) {
  if (!bindings.length) return "未绑定任务";
  const counts = bindings.reduce((acc, link) => {
    const label = bindingStatusLabel(link.reviewStatus);
    acc[label] = (acc[label] ?? 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([label, count]) => `${label} ${count}`).join("、");
}

function materialDemandSummary(ctx) {
  const rows = schedulePlanDemandRows(primarySchedulePlan(ctx), ctx.projectMaterials);
  const summary = new Map();
  rows.forEach((row) => {
    const existing = summary.get(row.materialId) ?? {
      requiredQuantity: 0,
      reservedQuantity: 0,
      shortageQuantity: 0,
      allocations: [],
      conflictDates: [],
    };
    existing.requiredQuantity += row.requiredQuantity ?? 0;
    existing.reservedQuantity += row.reservedQuantity ?? 0;
    existing.shortageQuantity += row.shortageQuantity ?? 0;
    existing.allocations.push(...(row.allocations ?? []));
    if (row.shortageQuantity > 0 && row.date) existing.conflictDates.push(row.date);
    summary.set(row.materialId, existing);
  });
  return summary;
}

function materialScheduleConflictRows(ctx) {
  const plan = primarySchedulePlan(ctx);
  const assignments = (plan?.scheduleAssignments ?? []).map(normalizeScheduleAssignment);
  const stationDemand = new Map();
  assignments.forEach((assignment) => {
    taskMaterialLinksForTask(assignment.taskId)
      .filter((link) => !link.reviewStatus || link.reviewStatus === "approved" || link.reviewStatus === "已通过")
      .forEach((link) => {
        const material = ctx.projectMaterials.find((item) => item.id === link.materialId);
        if (!material || materialRisk(material) === "blocked") return;
        const task = taskById(assignment.taskId);
        if (!task && link.requiredQuantity == null) return;
        const key = `${assignment.date}__${link.materialId}__${assignment.station}`;
        const row = stationDemand.get(key) ?? {
          material,
          date: assignment.date,
          station: assignment.station,
          requiredQuantity: 0,
          taskIds: [],
        };
        const requiredQuantity = link.requiredQuantity ?? scheduleAssignmentMaterialDemand(task, assignment, link);
        row.requiredQuantity = Math.max(row.requiredQuantity, requiredQuantity);
        if (!row.taskIds.includes(assignment.taskId)) row.taskIds.push(assignment.taskId);
        stationDemand.set(key, row);
      });
  });

  const dailyDemand = new Map();
  stationDemand.forEach((stationRow) => {
    const key = `${stationRow.date}__${stationRow.material.id}`;
    const row = dailyDemand.get(key) ?? {
      material: stationRow.material,
      materialId: stationRow.material.id,
      date: stationRow.date,
      requiredQuantity: 0,
      availableQuantity: materialAvailableQuantity(stationRow.material),
      stations: [],
    };
    row.requiredQuantity += stationRow.requiredQuantity;
    row.stations.push(stationRow);
    dailyDemand.set(key, row);
  });

  return [...dailyDemand.values()]
    .map((row) => ({
      ...row,
      shortageQuantity: Math.max(row.requiredQuantity - row.availableQuantity, 0),
    }))
    .filter((row) => row.shortageQuantity > 0);
}

function materialHasPurchaseHistory(material) {
  if (!material) return false;
  const hasInboundRecord = state.materialInboundRecords.some((record) => record.materialId === material.id);
  return Boolean(
    material.latestInboundAt
      || material.latestPhotoUrl
      || hasInboundRecord
      || (material.stockQuantity ?? 0) > 0
  );
}

function materialPurchaseUrl(material) {
  if (material.purchaseLink) return material.purchaseLink;
  return `https://s.taobao.com/search?q=${encodeURIComponent(material.name || material.id || "物料")}`;
}

function materialStatusForLedger(material, demand, conflictRows) {
  if (material.status === "unavailable") return "unavailable";
  const hasDemandShortage = (demand?.shortageQuantity ?? 0) > 0 || conflictRows.some((row) => row.materialId === material.id);
  const hasNoAvailableStock = materialAvailableQuantity(material) <= 0;
  const needsRestock = hasDemandShortage || hasNoAvailableStock || material.status === "need_replenishment";
  if (needsRestock && !materialHasPurchaseHistory(material)) return "need_purchase";
  if (needsRestock) return "need_replenishment";
  if (material.status === "in_use") return "in_use";
  if ((demand?.reservedQuantity ?? 0) > 0 || material.status === "planned") return "planned";
  return "idle";
}

function materialLedgerRows(ctx) {
  const demandSummary = materialDemandSummary(ctx);
  const conflictRows = materialScheduleConflictRows(ctx);
  return ctx.projectMaterials.map((material) => {
    const bindings = taskMaterialLinks.filter((link) => link.materialId === material.id);
    const demand = demandSummary.get(material.id) ?? { requiredQuantity: 0, reservedQuantity: 0, shortageQuantity: 0, allocations: [], conflictDates: [] };
    const status = materialStatusForLedger(material, demand, conflictRows);
    return {
      material,
      bindings,
      demand,
      conflictRows: conflictRows.filter((row) => row.materialId === material.id),
      status,
      statusLabel: materialStatusLabel(status),
      availableQuantity: materialAvailableQuantity(material),
      boundTaskTitles: bindings.map((link) => taskTitle(link.taskId)).join("、") || materialTaskTitle(material),
    };
  });
}

function filteredMaterialLedgerRows(ctx) {
  const query = state.materialLedgerQuery.trim().toLowerCase();
  return materialLedgerRows(ctx).filter((row) => {
    const haystack = [
      row.material.id,
      row.material.name,
      row.material.specification,
      row.material.owner,
      row.material.remark,
      row.boundTaskTitles,
    ].filter(Boolean).join(" ").toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesStatus = state.materialLedgerStatusFilter === "all" || row.status === state.materialLedgerStatusFilter;
    const matchesOwner = state.materialLedgerOwnerFilter === "all" || row.material.owner === state.materialLedgerOwnerFilter;
    const matchesBinding = state.materialLedgerBindingFilter === "all"
      || (state.materialLedgerBindingFilter === "bound" && row.bindings.length > 0)
      || (state.materialLedgerBindingFilter === "unbound" && row.bindings.length === 0);
    return matchesQuery && matchesStatus && matchesOwner && matchesBinding;
  }).sort((a, b) => {
    const statusScore = (row) => row.status === "need_purchase" ? 4 : row.status === "need_replenishment" ? 3 : row.status === "unavailable" ? 2 : row.status === "planned" ? 1 : 0;
    return statusScore(b) - statusScore(a)
      || b.demand.shortageQuantity - a.demand.shortageQuantity
      || a.material.name.localeCompare(b.material.name, "zh-Hans-CN");
  });
}

function materialOwnerOptions(rows) {
  return [...new Set(rows.map((row) => row.material.owner).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "zh-Hans-CN"))
    .map((owner) => ({ value: owner, label: owner }));
}

function renderMaterialFilters(rows) {
  return `
    <div class="material-filter-grid">
      <label>搜索
        <input data-action="material-ledger-query" value="${escapeAttr(state.materialLedgerQuery)}" placeholder="物料名称、ID、任务或备注" />
      </label>
      <label>状态
        <select data-action="material-ledger-filter" data-field="materialLedgerStatusFilter">
          ${selectOptions([
            { value: "all", label: "全部状态" },
            ...Object.entries(materialStatusLabels).map(([value, label]) => ({ value, label })),
          ], state.materialLedgerStatusFilter)}
        </select>
      </label>
      <label>负责人
        <select data-action="material-ledger-filter" data-field="materialLedgerOwnerFilter">
          ${selectOptions([{ value: "all", label: "全部负责人" }, ...materialOwnerOptions(rows)], state.materialLedgerOwnerFilter)}
        </select>
      </label>
      <label>绑定
        <select data-action="material-ledger-filter" data-field="materialLedgerBindingFilter">
          ${selectOptions([
            { value: "all", label: "全部物料" },
            { value: "bound", label: "已绑定任务" },
            { value: "unbound", label: "未绑定任务" },
          ], state.materialLedgerBindingFilter)}
        </select>
      </label>
    </div>
  `;
}

function renderMaterialStatusStrip(rows) {
  return `
    <div class="material-status-strip" aria-label="物料状态分布">
      ${Object.entries(materialStatusLabels).map(([status, label]) => {
        const count = rows.filter((row) => row.status === status).length;
        return `<span class="${count ? "active" : ""}"><b>${count}</b>${escapeHtml(label)}</span>`;
      }).join("")}
    </div>
  `;
}

function materialImageLabel(material) {
  const imageUrl = material.imageUrl || material.latestPhotoUrl;
  if (!imageUrl) return "待补图";
  return "已有图片";
}

function renderMaterialImageThumb(material, compact = false) {
  const imageUrl = material.imageUrl || material.latestPhotoUrl;
  const renderableImage = imageUrl && !imageUrl.startsWith("mock://");
  const initial = Array.from(material.name || "物")[0] || "物";
  return `
    <figure class="material-image-thumb ${compact ? "compact" : ""} ${imageUrl ? "ready" : "missing"}">
      ${renderableImage
        ? `<img src="${escapeAttr(imageUrl)}" alt="${escapeAttr(material.name)}" />`
        : `<span aria-hidden="true">${escapeHtml(initial)}</span>`}
      <figcaption>${escapeHtml(materialImageLabel(material))}</figcaption>
    </figure>
  `;
}

function renderMaterialLedgerRow(row) {
  const material = row.material;
  const selected = state.selectedMaterialId === material.id;
  const unit = material.unit ?? "件";
  const latestPhoto = material.latestPhotoUrl || material.imageUrl ? "有照片" : "缺照片";
  const bindingSummary = materialBindingSummary(row.bindings);
  const inboundSummary = material.latestInboundAt ? `最近入库 ${material.latestInboundAt}` : "待入库";
  return `
    <tr class="material-ledger-row ${selected ? "selected" : ""}" data-material-row-id="${escapeAttr(material.id)}">
      <td>${renderMaterialImageThumb(material)}</td>
      <td>
        <div class="material-ledger-main">
          <strong>${escapeHtml(material.name)}</strong>
        </div>
      </td>
      <td><span class="${badgeClass(row.statusLabel)}">${row.statusLabel}</span></td>
      <td><b>可用 ${row.availableQuantity}${escapeHtml(unit)}</b><small>库存 ${material.stockQuantity ?? 0} · 预留 ${material.reservedQuantity ?? 0} · 需求 ${material.requiredQuantity ?? 0}</small></td>
      <td><b>${row.bindings.length ? `已绑定 ${row.bindings.length} 个任务` : "未绑定任务"}</b>${row.bindings.length ? `<small>${escapeHtml(bindingSummary)}</small>` : ""}<small>${escapeHtml(inboundSummary)} · ${latestPhoto}</small></td>
    </tr>
  `;
}

function renderMaterialLedger(ctx) {
  const allRows = materialLedgerRows(ctx);
  const rows = filteredMaterialLedgerRows(ctx);
  const needPurchaseCount = allRows.filter((row) => row.status === "need_purchase").length;
  const shortageCount = allRows.filter((row) => row.status === "need_replenishment").length;
  const boundCount = allRows.filter((row) => row.bindings.length).length;
  return `
    <article class="panel-card material-ledger-panel">
      <div class="material-panel-head">
        <div>
          <h3>单品物料台账</h3>
        </div>
        <div class="material-counts" aria-label="物料概览">
          <span><b>${allRows.length}</b>单品</span>
          <span><b>${boundCount}</b>已绑定</span>
          <span><b>${needPurchaseCount}</b>需购买</span>
          <span><b>${shortageCount}</b>需补充</span>
        </div>
      </div>
      ${renderMaterialStatusStrip(allRows)}
      ${renderMaterialFilters(allRows)}
      <div class="material-ledger-scroll" aria-label="单品物料台账表格">
        <table class="material-ledger-table">
          <thead>
            <tr>
              <th>图片</th>
              <th>物料</th>
              <th>状态</th>
              <th>数量</th>
              <th>绑定 / 入库</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((row) => renderMaterialLedgerRow(row)).join("") || `<tr><td colspan="5">${empty("没有符合筛选条件的物料")}</td></tr>`}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function selectedMaterial(ctx) {
  return ctx.projectMaterials.find((material) => material.id === state.selectedMaterialId) ?? ctx.projectMaterials[0] ?? null;
}

function materialInboundMatches(ctx) {
  const query = state.materialInboundDraft.materialName.trim().toLowerCase();
  if (!query) return [];
  return ctx.projectMaterials
    .filter((material) => [material.id, material.name, material.specification].filter(Boolean).join(" ").toLowerCase().includes(query))
    .slice(0, 6);
}

function materialInboundExactMatch(ctx) {
  const query = state.materialInboundDraft.materialName.trim().toLowerCase();
  if (!query) return null;
  return ctx.projectMaterials.find((material) => [material.id, material.name].some((value) => value?.toLowerCase() === query)) ?? null;
}

function materialInboundDuplicateCheck(ctx, matches) {
  const materialName = state.materialInboundDraft.materialName.trim();
  if (!materialName) {
    return {
      status: "待输入",
      title: "输入物料名称后自动查重",
      description: "可选择已有物料，也可以直接输入新物料名称。",
      candidates: [],
    };
  }
  const exact = materialInboundExactMatch(ctx);
  if (exact) {
    return {
      status: "已匹配",
      title: "匹配到已有物料",
      description: `提交后会把数量累加到 ${exact.name}，并刷新发布前检查。`,
      candidates: [exact],
    };
  }
  if (matches.length) {
    return {
      status: "需确认",
      title: "发现可能重复物料",
      description: "请先确认候选物料；如果都不是同一单品，可以继续按新物料名称入库。",
      candidates: matches.slice(0, 3),
    };
  }
  return {
    status: "可新建",
    title: "未发现重复物料",
    description: "提交后会新建单品物料，并写入本次入库照片和数量。",
    candidates: [],
  };
}

function renderMaterialInboundDuplicateCheck(ctx, matches) {
  const check = materialInboundDuplicateCheck(ctx, matches);
  return `
    <section class="material-duplicate-check material-duplicate-check-${check.status}" aria-label="查重检验结果">
      <div>
        <span class="${badgeClass(check.status)}">查重检验结果</span>
        <strong>${escapeHtml(check.title)}</strong>
        <small>${escapeHtml(check.description)}</small>
      </div>
      ${check.candidates.length ? `
        <div class="material-duplicate-candidates">
          ${check.candidates.map((material) => `
            <span>${escapeHtml(material.name)} · ${escapeHtml(material.id)} · 可用 ${materialAvailableQuantity(material)}${escapeHtml(material.unit ?? "件")}</span>
          `).join("")}
        </div>
      ` : ""}
    </section>
  `;
}

function renderMaterialInboundPanel(ctx) {
  const selected = selectedMaterial(ctx);
  const draft = state.materialInboundDraft;
  const matches = materialInboundMatches(ctx);
  const selectedRequest = state.materialPurchaseRequests.find((request) => request.id === draft.purchaseRequestId);
  const showInboundHelp = !isVnTabletopProject(ctx);
  return `
    <article class="panel-card material-inbound-panel">
      <div class="material-panel-head">
        <div>
          <h3>拍照入库</h3>
        </div>
        <span class="${badgeClass("待处理")}">${state.materialInboundPhotos.length} 张照片</span>
      </div>
      <div class="material-inbound-form">
        ${selectedRequest ? `
          <section class="selected-purchase-request">
            <span class="${badgeClass(selectedRequest.status)}">${escapeHtml(selectedRequest.status)}</span>
            <div>
              <strong>${escapeHtml(selectedRequest.materialName)}</strong>
              <small>来自 ${escapeHtml(selectedRequest.source)} · 任务 ${escapeHtml(selectedRequest.taskIds.join("、") || "未关联")} · 需要 ${escapeHtml(selectedRequest.neededBy)}</small>
            </div>
            <button class="secondary" data-action="clear-purchase-request-inbound">取消关联</button>
          </section>
        ` : ""}
        <label>物料名称
          <input data-action="material-inbound-input" data-field="materialName" value="${escapeAttr(draft.materialName)}" placeholder="${selected ? escapeAttr(selected.name) : "输入物料名称"}" />
        </label>
        <div class="material-match-list">
          ${matches.map((material) => `
            <button class="${material.id === state.selectedMaterialId ? "selected" : ""}" data-action="use-material-for-inbound" data-id="${escapeAttr(material.id)}">
              <span class="${badgeClass(materialStatusLabel(material.status))}">${escapeHtml(materialStatusLabel(material.status))}</span>
              <strong>${escapeHtml(material.name)}</strong>
              <small>${escapeHtml(material.id)} · 可用 ${materialAvailableQuantity(material)}${escapeHtml(material.unit ?? "件")}</small>
            </button>
          `).join("") || `<div class="new-material-note">输入物料名称后展示相似物料；未命中时可直接按输入名称新建。</div>`}
        </div>
        ${renderMaterialInboundDuplicateCheck(ctx, matches)}
        <div class="material-inbound-details-grid">
          <label>入库数量
            <input type="number" min="1" data-action="material-inbound-input" data-field="inboundQuantity" value="${escapeAttr(draft.inboundQuantity)}" placeholder="必须大于 0" />
          </label>
          <label>备注
            <textarea data-action="material-inbound-input" data-field="remark" rows="3" placeholder="例如：白色马克杯首次入库">${escapeHtml(draft.remark)}</textarea>
          </label>
        </div>
        <div class="material-photo-uploader" data-dropzone="material-inbound-photo">
          <div>
            <strong>入库照片</strong>
            ${showInboundHelp ? "<small>手机端可直接调用相机，也可上传电脑本地文件或手机相册照片。</small>" : ""}
          </div>
          <div class="material-photo-actions">
            <label class="material-photo-button">
              <input type="file" accept="image/*" capture="environment" multiple data-action="material-inbound-photo-input" />
              <span>拍照</span>
            </label>
            <label class="material-photo-button secondary">
              <input type="file" accept="image/*" multiple data-action="material-inbound-photo-input" />
              <span>上传照片或文件</span>
            </label>
          </div>
          ${showInboundHelp ? `<small>${state.materialInboundPhotos.length ? `已选择 ${state.materialInboundPhotos.length} 张，可继续补充。` : "可拖拽图片到这里，或使用上方按钮选择照片。"}</small>` : ""}
        </div>
        ${state.materialInboundPhotos.length ? `
          <div class="uploaded-files">
            ${state.materialInboundPhotos.map((file) => `<span>${escapeHtml(file.name)}</span>`).join("")}
          </div>
        ` : ""}
        <div class="action-row">
          ${actionButton({ label: "提交入库", action: "submit-material-inbound", permission: "submitMaterialInbound" })}
          <button class="secondary" data-action="reset-material-inbound">清空</button>
        </div>
      </div>
    </article>
  `;
}

function renderMaterialInboundHistory(ctx) {
  const records = state.materialInboundRecords
    .filter((record) => record.projectId === ctx.project.id)
    .slice(0, 8);
  const showInboundHelp = !isVnTabletopProject(ctx);
  return `
    <article class="panel-card material-history-panel">
      <div class="material-panel-head">
        <div>
          <h3>入库记录</h3>
          ${showInboundHelp ? "<small>入库是事件留痕，不作为物料主状态。</small>" : ""}
        </div>
        <span class="${badgeClass("已通过")}">${records.length} 条</span>
      </div>
      <div class="material-history-list">
        ${records.map((record) => `
          <div class="material-history-item">
            <span class="${badgeClass("已通过")}">已入库</span>
            <strong>${escapeHtml(record.materialName)}</strong>
            <small>${record.inboundQuantity}${escapeHtml(state.materials.find((material) => material.id === record.materialId)?.unit ?? "件")} · ${escapeHtml(record.submittedAt)} · ${escapeHtml(record.submittedBy)}</small>
            <small>${escapeHtml(record.photoUrls?.length ? `${record.photoUrls.length} 张照片` : "无照片")} · ${escapeHtml(record.remark || "无备注")}</small>
          </div>
        `).join("") || empty("还没有入库记录")}
      </div>
    </article>
  `;
}

function projectMaterialPurchaseRequests(ctx) {
  return state.materialPurchaseRequests.filter((request) => request.projectId === ctx.project.id);
}

function materialPurchaseRequestBadge(status) {
  if (status === "已采购" || status === "已入库") return "已通过";
  return "待采购";
}

function activeMaterialPurchaseRequests(ctx) {
  return projectMaterialPurchaseRequests(ctx).filter((request) => request.status === "待采购");
}

function materialForPurchaseRequest(request) {
  if (!request) return null;
  return state.materials.find((material) => material.id === request.linkedMaterialId)
    ?? state.materials.find((material) => material.projectId === request.projectId && material.name === request.materialName)
    ?? null;
}

function purchaseLinkForRequest(request) {
  const material = materialForPurchaseRequest(request);
  return request.purchaseLink || material?.purchaseLink || "";
}

function renderPurchaseLinkAction(request) {
  const purchaseLink = purchaseLinkForRequest(request);
  if (purchaseLink) {
    return `<a class="secondary purchase-request-link" href="${escapeAttr(purchaseLink)}" target="_blank" rel="noreferrer">去采购</a>`;
  }
  return actionButton({
    label: "添加购买链接",
    action: "add-purchase-link",
    permission: "managePurchaseRequest",
    className: "secondary",
    attrs: { id: request.id },
  });
}

function renderMaterialPurchaseRequests(ctx) {
  const requests = activeMaterialPurchaseRequests(ctx);
  return `
    <article class="panel-card material-purchase-panel">
      <div class="material-panel-head">
        <div>
          <h3>待采购需求</h3>
        </div>
        <span class="${badgeClass(requests.length ? "待采购" : "已通过")}">${requests.length} 项待处理</span>
      </div>
      <div class="material-purchase-list">
        ${requests.map((request) => `
          <div class="material-purchase-item">
            <span class="${badgeClass(materialPurchaseRequestBadge(request.status))}">${escapeHtml(request.status)}</span>
            <div>
              <strong>${escapeHtml(request.materialName)}</strong>
              <small>来源任务 ${escapeHtml(request.taskIds.join("、") || "未关联")} · 需求 ${request.requestedQuantity} 件 · ${escapeHtml(request.source)}</small>
            </div>
            <div>
              <small>需要入库</small>
              <strong>${escapeHtml(request.neededBy || "待确认")}</strong>
              <small>${escapeHtml(request.owner)}</small>
            </div>
            <div class="row-actions">
              ${renderPurchaseLinkAction(request)}
              ${actionButton({
                label: "标为已采购",
                action: "mark-purchase-request-purchased",
                permission: "managePurchaseRequest",
                attrs: { id: request.id },
              })}
            </div>
          </div>
        `).join("") || empty("当前没有待采购需求")}
      </div>
    </article>
  `;
}

function renderMaterialConflictPanel(ctx) {
  const conflicts = materialScheduleConflictRows(ctx);
  return `
    <article class="panel-card material-conflict-panel">
      <div class="material-panel-head">
        <div>
          <h3>排期物料冲突</h3>
          <small>同日同工位取最大需求，不同工位累加；超过可用数量会阻断保存或发布。</small>
        </div>
        <span class="${badgeClass(conflicts.length ? "物料未就绪" : "可发布")}">${conflicts.length ? `${conflicts.length} 项` : "无冲突"}</span>
      </div>
      <div class="material-conflict-list">
        ${conflicts.map((conflict) => `
          <div class="material-conflict-item">
            <span class="${badgeClass("物料未就绪")}">冲突</span>
            <strong>${escapeHtml(conflict.date)} · ${escapeHtml(conflict.material.name)}</strong>
            <small>需求 ${conflict.requiredQuantity}${escapeHtml(conflict.material.unit ?? "件")} / 可用 ${conflict.availableQuantity}${escapeHtml(conflict.material.unit ?? "件")}</small>
            <small>${escapeHtml(conflict.stations.map((station) => `${station.station}：${station.requiredQuantity}${conflict.material.unit ?? "件"}`).join("、"))}</small>
          </div>
        `).join("") || empty("当前保存排期没有同日多工位物料冲突")}
      </div>
    </article>
  `;
}

function renderSelectedMaterialCard(ctx) {
  const material = selectedMaterial(ctx);
  if (!material) return "";
  const status = materialStatusForLedger(material, materialDemandSummary(ctx).get(material.id), materialScheduleConflictRows(ctx));
  const purchaseUrl = materialPurchaseUrl(material);
  return `
    <article class="panel-card selected-material-card">
      <div class="material-panel-head">
        <div>
          <h3>${escapeHtml(material.name)}</h3>
          <small>${escapeHtml(material.id)}</small>
        </div>
        <span class="${badgeClass(materialStatusLabel(status))}">${materialStatusLabel(status)}</span>
      </div>
      ${renderMaterialImageThumb(material, true)}
      <dl class="compact-dl">
        <div><dt>发布状态</dt><dd>${escapeHtml(materialStatusLabel(status))}</dd></div>
        <div><dt>可用数量</dt><dd>${materialAvailableQuantity(material)}${escapeHtml(material.unit ?? "件")}</dd></div>
        <div><dt>库存数量</dt><dd>${material.stockQuantity ?? 0}${escapeHtml(material.unit ?? "件")}</dd></div>
        <div><dt>预留数量</dt><dd>${material.reservedQuantity ?? 0}${escapeHtml(material.unit ?? "件")}</dd></div>
        <div><dt>任务需求</dt><dd>${material.requiredQuantity ?? 0}${escapeHtml(material.unit ?? "件")}</dd></div>
        <div><dt>最近入库</dt><dd>${escapeHtml(material.latestInboundAt || "待入库")}</dd></div>
        <div><dt>负责人</dt><dd>${escapeHtml(material.owner)}</dd></div>
        <div><dt>主图</dt><dd>${material.imageUrl ? "已上传" : "待补"}</dd></div>
        <div><dt>入库照片</dt><dd>${material.latestPhotoUrl ? "已上传" : "待补"}</dd></div>
        <div><dt>绑定任务</dt><dd>${escapeHtml(material.taskIds?.join("、") || "未绑定")}</dd></div>
        <div><dt>复用</dt><dd>${material.reusable ? "可复用" : "不可复用"}</dd></div>
      </dl>
      <p>${escapeHtml(material.remark || "暂无备注")}${material.reuseRule ? ` · 复用规则：${escapeHtml(material.reuseRule)}` : ""}</p>
      <div class="action-row">
        ${status === "need_replenishment" ? `<a class="secondary material-purchase-link" href="${escapeAttr(purchaseUrl)}" target="_blank" rel="noreferrer">购买链接</a>` : ""}
        ${actionButton({
          label: state.moduleId === "material-inbound" ? "选为入库物料" : "去拍照入库",
          action: "use-material-for-inbound",
          permission: "submitMaterialInbound",
          className: "secondary",
          attrs: { id: material.id },
        })}
        ${actionButton({
          label: material.status === "unavailable" ? "恢复可用" : "标记不可用",
          action: "toggle-material-availability",
          permission: "toggleMaterialAvailability",
          className: "secondary",
          attrs: { id: material.id },
        })}
      </div>
    </article>
  `;
}

function materialStationDateOptions(ctx) {
  const plan = primarySchedulePlan(ctx);
  return scheduleDatesForPlan(plan);
}

const materialStationViewOptions = [
  { value: "station", label: "工位视图" },
  { value: "list", label: "列表视图" },
];

const materialStationStatusOptions = [
  { value: "all", label: "全部状态" },
  { value: "需补充", label: "需补充" },
  { value: "可用", label: "可用" },
  { value: "物料未建档", label: "物料未建档" },
];

const materialStationSortOptions = [
  { value: "status", label: "状态优先" },
  { value: "station", label: "工位优先" },
  { value: "shortage", label: "缺口优先" },
  { value: "name", label: "物料名" },
];

function activeMaterialStationDate(ctx) {
  const dates = materialStationDateOptions(ctx);
  if (dates.includes(state.materialStationDate)) return state.materialStationDate;
  return dates[0] ?? "2026-05-22";
}

function activeMaterialStationView() {
  if (materialStationViewOptions.some((option) => option.value === state.materialStationView)) return state.materialStationView;
  state.materialStationView = "station";
  return state.materialStationView;
}

function materialStationHash(value) {
  return Array.from(String(value || "物料")).reduce((hash, char) => {
    return (hash * 31 + char.charCodeAt(0)) % 1000003;
  }, 17);
}

function materialStationVirtualMaterialId(name) {
  return `mat-excel-${materialStationHash(name).toString(36)}`;
}

function materialStationParsedMaterialItems(materialList) {
  return String(materialList || "")
    .replace(/（待采购）$/, "")
    .split(/[、,，;；]/)
    .map((rawItem) => rawItem.trim())
    .filter(Boolean)
    .map((rawItem) => {
      const match = rawItem.match(/^(.+?)[×x*]\s*([0-9.]+|若干)(.*)$/);
      const name = (match ? match[1] : rawItem).trim().replace(/[，,;；]$/, "");
      const quantityText = match?.[2] ?? "1";
      const quantity = quantityText === "若干"
        ? 3
        : Math.max(1, Math.ceil(Number.parseFloat(quantityText) || 1));
      return {
        name,
        quantity,
        sourceText: rawItem,
      };
    });
}

function materialStationMockAvailableQuantity(item) {
  const seed = materialStationHash(item.name);
  if (seed % 9 === 0) return 0;
  if (seed % 5 === 0) return Math.max(0, item.quantity - 1);
  return item.quantity + 2 + (seed % 14);
}

function materialStationVirtualMaterial(item) {
  const id = materialStationVirtualMaterialId(item.name);
  const availableQuantity = materialStationMockAvailableQuantity(item);
  const seed = materialStationHash(item.name);
  return {
    id,
    taskIds: [],
    projectId: "vn-tabletop",
    name: item.name,
    specification: `来自 final_2000_tasks_v2：${item.sourceText}`,
    requiredQuantity: item.quantity,
    availableQuantity,
    stockQuantity: availableQuantity,
    reservedQuantity: 0,
    unit: "件",
    reusable: true,
    status: availableQuantity <= 0 || seed % 13 === 0 ? "unavailable" : "planned",
    imageUrl: seed % 3 === 0 ? "" : `mock://materials/${id}.jpg`,
    latestInboundAt: availableQuantity > 0 ? "2026-05-21 10:00" : "",
    latestPhotoUrl: availableQuantity > 0 ? `mock://materials/${id}-inbound.jpg` : "",
    remark: "由 mock/final_2000_tasks_v2.xlsx 的物料清单生成，用于每日物料盘点演示。",
    reuseRule: "同一工位同一班次顺序执行可复用，不同工位分别准备。",
    lossFactor: 1.05,
    owner: "物料管理员",
  };
}

function materialStationLinksForAssignment(ctx, task) {
  const excelRow = excelTaskRowByTaskId(task?.id);
  if (excelRow) {
    const isRegistered = task?.materialMatchStatus !== "未匹配";
    return materialStationParsedMaterialItems(excelRow.materialList).map((item, index) => {
      const virtualMaterial = isRegistered ? materialStationVirtualMaterial(item) : null;
      return {
        id: `daily-bind-${task.id}-${index + 1}`,
        taskId: task.id,
        materialId: virtualMaterial?.id ?? materialStationVirtualMaterialId(item.name),
        material: virtualMaterial,
        name: item.name,
        unit: "件",
        requiredQuantity: item.quantity,
        isRequired: true,
        bindingVersion: 1,
        reviewStatus: isRegistered ? "approved" : "待建档",
        sourceText: item.sourceText,
      };
    });
  }

  return taskMaterialLinksForTask(task?.id).map((link) => {
    const material = ctx.projectMaterials.find((item) => item.id === link.materialId);
    return {
      ...link,
      material,
      name: material?.name ?? link.materialId,
      unit: material?.unit ?? "件",
    };
  });
}

function materialStationStatusForRow(row) {
  if (!row.material) return "物料未建档";
  if (row.requiredQuantity > row.availableQuantity || materialRisk(row.material) === "blocked") return "需补充";
  return "可用";
}

function materialStationStatusScore(row) {
  return {
    需补充: 3,
    物料未建档: 2,
    可用: 0,
  }[row.statusLabel] ?? 0;
}

function materialStationRowCompare(a, b, sort = state.materialStationSort) {
  const stationCompare = a.station.localeCompare(b.station, "zh-Hans-CN")
    || scheduleShifts.indexOf(a.shift) - scheduleShifts.indexOf(b.shift);
  const statusCompare = materialStationStatusScore(b) - materialStationStatusScore(a)
    || b.shortageQuantity - a.shortageQuantity;
  if (sort === "station") {
    return stationCompare || statusCompare || a.name.localeCompare(b.name, "zh-Hans-CN");
  }
  if (sort === "shortage") {
    return b.shortageQuantity - a.shortageQuantity
      || materialStationStatusScore(b) - materialStationStatusScore(a)
      || stationCompare
      || a.name.localeCompare(b.name, "zh-Hans-CN");
  }
  if (sort === "name") {
    return a.name.localeCompare(b.name, "zh-Hans-CN") || stationCompare || statusCompare;
  }
  return statusCompare || stationCompare || a.name.localeCompare(b.name, "zh-Hans-CN");
}

function materialStationDailyRows(ctx, assignments) {
  const rows = new Map();
  assignments
    .map(normalizeScheduleAssignment)
    .forEach((assignment) => {
      const task = taskById(assignment.taskId);
      if (!task) return;
      materialStationLinksForAssignment(ctx, task)
        .forEach((link) => {
          const material = link.material;
          const materialId = material?.id ?? link.materialId;
          const key = `${assignment.date}__${assignment.shift}__${assignment.station}__${materialId}`;
          const row = rows.get(key) ?? {
            date: assignment.date,
            shift: assignment.shift,
            station: assignment.station,
            material,
            materialId,
            name: material?.name ?? link.name ?? link.materialId,
            specification: material?.specification ?? link.sourceText ?? "",
            unit: material?.unit ?? link.unit ?? "件",
            requiredQuantity: 0,
            availableQuantity: material ? materialAvailableQuantity(material) : 0,
            taskTitles: [],
            assignmentIds: [],
          };
          const requiredQuantity = Math.max(1, Math.ceil(link.requiredQuantity ?? scheduleAssignmentMaterialDemand(task, assignment, link)));
          row.requiredQuantity = material?.reusable === false
            ? row.requiredQuantity + requiredQuantity
            : Math.max(row.requiredQuantity, requiredQuantity);
          row.availableQuantity = material ? materialAvailableQuantity(material) : 0;
          if (!row.taskTitles.includes(task.title)) row.taskTitles.push(task.title);
          if (!row.assignmentIds.includes(assignment.id)) row.assignmentIds.push(assignment.id);
          rows.set(key, row);
        });
    });
  return [...rows.values()]
    .map((row) => ({
      ...row,
      shortageQuantity: Math.max(row.requiredQuantity - row.availableQuantity, 0),
      statusLabel: materialStationStatusForRow(row),
    }))
    .sort((a, b) => materialStationRowCompare(a, b));
}

function materialStationVisibleRows(rows, model, selectedDate, { applyStatus = true } = {}) {
  const activeStations = new Set(activeScheduleCalendarStations(model));
  const activeShifts = new Set(activeScheduleCalendarShifts());
  return rows
    .filter((row) => row.date === selectedDate)
    .filter((row) => activeStations.has(row.station))
    .filter((row) => activeShifts.has(row.shift))
    .filter((row) => !applyStatus || state.materialStationStatusFilter === "all" || row.statusLabel === state.materialStationStatusFilter)
    .sort((a, b) => materialStationRowCompare(a, b));
}

function materialStationInventoryRows(rows, station, date, shift) {
  return rows
    .filter((row) => row.station === station && row.date === date && row.shift === shift)
    .sort((a, b) => materialStationRowCompare(a, b));
}

function renderMaterialStationInventoryCell(rows, station, date, shift) {
  const cellRows = materialStationInventoryRows(rows, station, date, shift);
  return `
    <div class="schedule-calendar-cell compact material-station-cell">
      ${cellRows.map((row) => `
        <button class="material-station-item" data-action="select-material-row" data-id="${escapeAttr(row.materialId)}" ${row.material ? "" : "disabled"}>
          ${row.material ? renderMaterialImageThumb(row.material) : `<figure class="material-image-thumb missing"><span>缺</span><figcaption>未建档</figcaption></figure>`}
          <span class="${badgeClass(row.statusLabel)}">${escapeHtml(row.statusLabel)}</span>
          <strong>${escapeHtml(row.name)}</strong>
          <small>准备 ${row.requiredQuantity}${escapeHtml(row.unit)} / 可用 ${row.availableQuantity}${escapeHtml(row.unit)}</small>
        </button>
      `).join("") || empty(`${shift} 暂无物料准备项`)}
    </div>
  `;
}

function renderMaterialStationFilters(ctx, model, selectedDate) {
  const allStations = scheduleCalendarAllStations(model);
  const activeStations = activeScheduleCalendarStations(model);
  const activeShifts = activeScheduleCalendarShifts();
  const dates = materialStationDateOptions(ctx);
  const activeView = activeMaterialStationView();
  return `
    <div class="schedule-calendar-filters material-station-filters" aria-label="每日物料盘点筛选">
      <div class="schedule-filter-head">
        <div>
          <strong>盘点筛选</strong>
          <small>当前显示 ${activeStations.length} 个工位 / ${activeShifts.length} 个班次，只看选中日期的早晚班物料。</small>
        </div>
        <label>日期
          <select data-action="material-station-date">
            ${selectOptions(dates.map((date) => ({ value: date, label: date })), selectedDate)}
          </select>
        </label>
        <div class="action-row">
          <button class="secondary" data-action="schedule-calendar-preset" data-kind="station" data-preset="all">全部工位</button>
          <button class="secondary" data-action="schedule-calendar-preset" data-kind="shift" data-preset="all">全部班次</button>
          <button class="secondary" data-action="schedule-calendar-preset" data-kind="shift" data-preset="day">只看白班</button>
          <button class="secondary" data-action="schedule-calendar-preset" data-kind="shift" data-preset="night">只看夜班</button>
        </div>
      </div>
      <div class="schedule-filter-grid material-station-filter-grid">
        <div class="material-station-filter-main">
          <fieldset class="schedule-filter-group">
            <legend>工位</legend>
            <div class="schedule-filter-chips station-filter-chips">
              ${allStations.map((station) => `
                <label class="${activeStations.includes(station) ? "checked" : ""}">
                  <input type="checkbox" data-action="schedule-calendar-filter" data-kind="station" value="${escapeAttr(station)}" ${activeStations.includes(station) ? "checked" : ""} />
                  <i aria-hidden="true"></i>
                  <span>${escapeHtml(station)}</span>
                </label>
              `).join("")}
            </div>
          </fieldset>
          <fieldset class="schedule-filter-group">
            <legend>班次</legend>
            <div class="schedule-filter-chips shift-filter-chips">
              ${scheduleShifts.map((shift) => `
                <label class="${activeShifts.includes(shift) ? "checked" : ""}">
                  <input type="checkbox" data-action="schedule-calendar-filter" data-kind="shift" value="${escapeAttr(shift)}" ${activeShifts.includes(shift) ? "checked" : ""} />
                  <i aria-hidden="true"></i>
                  <span>${escapeHtml(shift)}</span>
                </label>
              `).join("")}
            </div>
          </fieldset>
        </div>
        <div class="material-station-filter-side">
          <fieldset class="schedule-filter-group material-station-view-switch">
            <legend>视图切换</legend>
            <div class="schedule-filter-chips material-station-view-chips">
              ${materialStationViewOptions.map((option) => `
                <label class="${activeView === option.value ? "checked" : ""}">
                  <input type="radio" name="material-station-view" data-action="material-station-view" value="${escapeAttr(option.value)}" ${activeView === option.value ? "checked" : ""} />
                  <i aria-hidden="true"></i>
                  <span>${escapeHtml(option.label)}</span>
                </label>
              `).join("")}
            </div>
          </fieldset>
          <fieldset class="schedule-filter-group material-station-control-group" aria-label="状态和排序">
            <div class="material-station-select-controls">
              <label>状态
                <select data-action="material-station-filter" data-field="materialStationStatusFilter">
                  ${selectOptions(materialStationStatusOptions, state.materialStationStatusFilter)}
                </select>
              </label>
              <label>排序
                <select data-action="material-station-filter" data-field="materialStationSort">
                  ${selectOptions(materialStationSortOptions, state.materialStationSort)}
                </select>
              </label>
            </div>
          </fieldset>
        </div>
      </div>
    </div>
  `;
}

function renderMaterialStationCalendar(ctx, model, selectedDate, allRows) {
  const visibleRows = materialStationVisibleRows(allRows, model, selectedDate);
  const stations = activeScheduleCalendarStations(model);
  const shifts = activeScheduleCalendarShifts();
  return `
    <div class="station-schedule-stack material-station-stack" aria-label="按工位盘点物料">
      ${stations.map((station) => {
        const materialCount = new Set(shifts.flatMap((shift) => materialStationInventoryRows(visibleRows, station, selectedDate, shift).map((row) => row.materialId))).size;
        return `
          <section class="station-schedule-card material-station-card">
            <div class="station-schedule-head">
              <div>
                <strong>${escapeHtml(station)}</strong>
                <small>${escapeHtml(selectedDate)} · ${shifts.length} 个班次 · ${materialCount} 种物料</small>
              </div>
              <span>${materialCount} 种</span>
            </div>
            <div class="station-schedule-board" aria-label="${escapeAttr(`${station} 每日物料盘点`)}">
              <div class="station-shift-calendar-grid compact material-station-grid" style="--shift-count: ${shifts.length}">
                <div class="station-shift-corner">日期 / 班次</div>
                ${shifts.map((shift) => `<div class="station-shift-head">${escapeHtml(shift)}</div>`).join("")}
                <div class="station-date-head">${escapeHtml(selectedDate.slice(5))}</div>
                ${shifts.map((shift) => renderMaterialStationInventoryCell(visibleRows, station, selectedDate, shift)).join("")}
              </div>
            </div>
          </section>
        `;
      }).join("")}
    </div>
  `;
}

function renderMaterialStationListRow(row) {
  const selected = state.selectedMaterialId === row.materialId;
  return `
    <tr class="material-ledger-row material-station-list-row ${selected ? "selected" : ""}" data-material-row-id="${escapeAttr(row.materialId)}">
      <td>${row.material ? renderMaterialImageThumb(row.material) : `<figure class="material-image-thumb missing"><span>缺</span><figcaption>未建档</figcaption></figure>`}</td>
      <td>
        <div class="material-ledger-main">
          <strong>${escapeHtml(row.name)}</strong>
        </div>
      </td>
      <td><span class="${badgeClass(row.statusLabel)}">${escapeHtml(row.statusLabel)}</span></td>
      <td><b>准备 ${row.requiredQuantity}${escapeHtml(row.unit)} / 可用 ${row.availableQuantity}${escapeHtml(row.unit)}</b><small>缺口 ${row.shortageQuantity}${escapeHtml(row.unit)}</small></td>
      <td><b>${escapeHtml(row.station)}</b><small>涉及 ${row.taskTitles.length} 个任务</small></td>
      <td><b>${escapeHtml(row.date)}</b><small>${escapeHtml(row.shift)}</small></td>
    </tr>
  `;
}

function renderMaterialStationList(ctx, model, selectedDate, allRows) {
  const rows = materialStationVisibleRows(allRows, model, selectedDate);
  return `
    <div class="material-ledger-scroll material-station-list-scroll" aria-label="每日物料盘点列表">
      <table class="material-ledger-table material-station-list-table">
        <thead>
          <tr>
            <th>图片</th>
            <th>物料</th>
            <th>状态</th>
            <th>准备 / 可用</th>
            <th>对应工位</th>
            <th>日期 / 班次</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(renderMaterialStationListRow).join("") || `<tr><td colspan="6">${empty("没有符合筛选条件的每日盘点物料")}</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function renderMaterialStationCheckPage(ctx) {
  const plan = primarySchedulePlan(ctx);
  if (!plan) return empty("还没有排期计划，暂时无法按工位盘点物料");
  const assignments = scheduleAssignmentsForPlan(plan);
  const model = { ...plan, scheduleAssignments: assignments };
  const selectedDate = activeMaterialStationDate(ctx);
  const allRows = materialStationDailyRows(ctx, assignments);
  const visibleRows = materialStationVisibleRows(allRows, model, selectedDate);
  const shortageCount = visibleRows.filter((row) => row.statusLabel === "需补充" || row.statusLabel === "物料未建档").length;
  const activeView = activeMaterialStationView();
  return `
    <div class="material-page material-station-page">
      <section class="schedule-calendar-panel material-station-panel">
        <div class="schedule-section-head">
          <strong>每日物料盘点</strong>
          <small>${activeView === "list" ? "列表视图" : "工位视图"} · ${visibleRows.length} 项物料 · ${shortageCount} 项需处理。</small>
        </div>
        ${renderMaterialStationFilters(ctx, model, selectedDate)}
        ${activeView === "list"
          ? renderMaterialStationList(ctx, model, selectedDate, allRows)
          : renderMaterialStationCalendar(ctx, model, selectedDate, allRows)}
      </section>
      ${renderMaterialConflictPanel(ctx)}
    </div>
  `;
}

function renderMaterialPurchasePage(ctx) {
  return `
    <div class="material-page material-purchase-page">
      ${renderMaterialPurchaseRequests(ctx)}
    </div>
  `;
}

function renderMaterials(ctx) {
  return `
    <div class="material-page material-ledger-page">
      <div class="material-ledger-drawer-layout">
        <div class="material-ledger-main-column">
          ${renderMaterialLedger(ctx)}
        </div>
        <aside class="material-detail-drawer" aria-label="选中物料详情">
          ${renderSelectedMaterialCard(ctx)}
        </aside>
      </div>
    </div>
  `;
}

function renderMaterialInboundPage(ctx) {
  return `
    <div class="material-page material-inbound-page">
      <div class="material-workspace material-inbound-workspace">
        ${renderMaterialInboundPanel(ctx)}
        <div class="material-side-stack">
          ${state.selectedMaterialId ? renderSelectedMaterialCard(ctx) : ""}
          ${renderMaterialInboundHistory(ctx)}
        </div>
      </div>
    </div>
  `;
}

function renderSubmissions(ctx) {
  return `
    <div class="submission-page">
      ${renderSubmissionStatusPanel(ctx)}
      <div class="content-grid two">
      <article class="panel-card">
        <h3>提交批次</h3>
        ${ctx.projectSubmissions.map((submission) => `
          <div class="work-card">
            <span class="${badgeClass(submission.status)}">${submission.status}</span>
            <strong>${escapeHtml(submissionBatchLabel(submission))}</strong>
            <small>${escapeHtml(relatedEntityLabel(submission.taskId))} · ${escapeHtml(submission.method)} · ${submission.fileCount} 文件 · 预计 ${submission.expectedHours} 小时</small>
            ${submission.link ? `<small>${escapeHtml(submission.link)} · 提取码 ${escapeHtml(submission.accessCode)}</small>` : ""}
            <button class="secondary" ${moduleJumpAttrs("issues", "task-admin")}>查看问题处理</button>
          </div>
        `).join("") || empty("当前项目还没有提交批次")}
      </article>
      <article class="panel-card">
        <h3>采集提交与外部交付</h3>
        ${ctx.projectSubmissions.map((submission) => `
          <div class="work-card">
            <span class="${badgeClass(submission.status === "质检不通过" ? "驳回" : "审核中")}">${submission.status === "质检不通过" ? "需处理" : "已入质检"}</span>
            <strong>${escapeHtml(relatedEntityLabel(submission.taskId))}</strong>
            <small>${escapeHtml(submissionBatchLabel(submission))} · ${escapeHtml(submission.submitter)} · ${escapeHtml(submission.method)}</small>
          </div>
        `).join("") || empty("按任务提交后会在这里形成质检记录")}
        <div class="action-row">
          <button class="secondary" ${moduleJumpAttrs("issues", "task-admin")}>查看问题处理</button>
        </div>
      </article>
      </div>
    </div>
  `;
}

function buildAnnotationReviewCards(ctx) {
  const taskCards = ctx.projectTasks.map((task, index) => {
    const job = ctx.projectAnnotations.find((item) => item.taskId === task.id);
    const taskSubmissions = ctx.projectSubmissions.filter((item) => item.taskId === task.id);
    const taskReviews = ctx.projectReviews.filter((item) => item.taskId === task.id);
    const annotationTotal = Math.max(task.requiredQuota * (ctx.project.kind === "station" ? 4 : 3), 1);
    const annotationDone = job
      ? job.status === "已提交"
        ? annotationTotal
        : job.status === "待标注"
          ? Math.round(annotationTotal * 0.18)
          : Math.round(annotationTotal * 0.62)
      : Math.round(annotationTotal * (task.status === "已排期" ? 0.42 : 0.12));
    const submittedUnits = taskSubmissions.reduce((sum, submission) => sum + submission.fileCount * 8, 0);
    const reviewTotal = Math.max(submittedUnits, Math.round(annotationDone * 0.82), Math.round(annotationTotal * 0.32), 1);
    const hasRejectedReview = taskReviews.some((review) => review.status === "驳回");
    const hasPassedReview = taskReviews.some((review) => review.status === "通过");
    const reviewDone = hasPassedReview
      ? reviewTotal
      : hasRejectedReview
        ? Math.round(reviewTotal * 0.72)
        : taskSubmissions.length
          ? Math.round(reviewTotal * 0.46)
          : Math.round(reviewTotal * 0.18);
    const issue = ctx.openIssues.find((item) => item.relatedId === task.id || taskReviews.some((review) => review.id === item.relatedId));
    return {
      id: task.id,
      jobId: job?.id ?? "",
      reviewId: taskReviews[0]?.id ?? "",
      title: task.title,
      subtitle: `${task.sceneL1} · ${task.sceneL2} · ${task.source}`,
      info: job?.guideline ?? "按任务说明完成标注和审核抽样。",
      pendingAnnotation: Math.max(annotationTotal - annotationDone, 0),
      pendingReview: Math.max(reviewTotal - reviewDone, 0),
      annotationDone,
      annotationTotal,
      reviewDone,
      reviewTotal,
      status: issue ? "有问题" : task.status,
      issue,
      recommended: index < 2 || taskSubmissions.length > 0 || hasRejectedReview,
    };
  });

  const sampleCards = reviewBacklogSamples
    .filter((sample) => sample.projectId === ctx.project.id)
    .map((sample, index) => ({
      id: sample.id,
      jobId: "",
      reviewId: "",
      title: sample.title,
      subtitle: `${sample.scene} · 样例任务`,
      info: "按任务说明进入标注和审核抽样。",
      pendingAnnotation: sample.pendingAnnotation,
      pendingReview: sample.pendingReview,
      annotationDone: sample.annotationDone,
      annotationTotal: sample.annotationTotal,
      reviewDone: sample.reviewDone,
      reviewTotal: sample.reviewTotal,
      status: sample.pendingAnnotation > 0 ? "待标注" : "待审核",
      issue: null,
      recommended: index < 4,
    }));

  const submissionOnlyCards = ctx.projectSubmissions
    .filter((submission) => !ctx.projectTasks.some((task) => task.id === submission.taskId))
    .map((submission) => {
      const review = ctx.projectReviews.find((item) => item.submissionId === submission.id);
      const reviewTotal = Math.max(submission.fileCount * 8, 1);
      const reviewDone = review?.status === "通过" ? reviewTotal : Math.round(reviewTotal * 0.4);
      return {
        id: submission.id,
        jobId: "",
        reviewId: review?.id ?? "",
        title: submissionBatchLabel(submission),
        subtitle: `${submission.method} · ${submission.fileCount} 文件`,
        info: "外部交付批次进入质检审核。",
        pendingAnnotation: 0,
        pendingReview: Math.max(reviewTotal - reviewDone, 0),
        annotationDone: reviewTotal,
        annotationTotal: reviewTotal,
        reviewDone,
        reviewTotal,
        status: submission.status,
        issue: ctx.openIssues.find((item) => item.relatedId === submission.id || item.relatedId === review?.id),
        recommended: true,
      };
    });

  return [...sampleCards, ...taskCards, ...submissionOnlyCards];
}

function visibleAnnotationReviewCards(ctx) {
  const query = state.annotationSearch.trim().toLowerCase();
  const favoriteIds = new Set(state.favoriteReviewCards);
  let cards = buildAnnotationReviewCards(ctx);
  if (state.annotationMode === "annotation") cards = cards.filter((card) => card.pendingAnnotation > 0);
  if (state.annotationMode === "review") cards = cards.filter((card) => card.pendingReview > 0);
  if (state.annotationMode === "issues") cards = cards.filter((card) => card.issue);
  if (state.annotationOnlyActive) cards = cards.filter((card) => card.pendingAnnotation + card.pendingReview > 0 || card.issue);
  if (query) {
    cards = cards.filter((card) => `${card.title} ${card.subtitle} ${card.status}`.toLowerCase().includes(query));
  }
  const score = (card) => (favoriteIds.has(card.id) ? 100000 : 0) + card.pendingReview * 2 + card.pendingAnnotation + (card.recommended ? 500 : 0);
  return cards.sort((a, b) => {
    if (state.annotationSort === "review") return b.pendingReview - a.pendingReview;
    if (state.annotationSort === "annotation") return b.pendingAnnotation - a.pendingAnnotation;
    if (state.annotationSort === "default") return a.title.localeCompare(b.title, "zh-Hans-CN");
    return score(b) - score(a);
  });
}

function renderAnnotationReview(ctx) {
  const cards = visibleAnnotationReviewCards(ctx);
  const modes = [
    ["all", "任务标注"],
    ["review", "审核看板"],
    ["issues", "问题回流"],
  ];
  const sorts = [
    ["recommend", "综合推荐"],
    ["review", "待审核优先"],
    ["annotation", "待标注优先"],
    ["default", "默认"],
  ];
  return `
    <section class="review-board">
      <div class="review-tabs">
        ${modes.map(([id, label]) => `
          <button class="${state.annotationMode === id ? "active" : "secondary"}" data-action="set-review-mode" data-id="${id}">${label}</button>
        `).join("")}
      </div>
      <div class="review-toolbar">
        <label class="review-search">
          <input data-action="annotation-search" value="${escapeAttr(state.annotationSearch)}" placeholder="搜索任务名称 / 编码 / 场景" />
          <span>⌕</span>
        </label>
        <button class="toggle-chip ${state.annotationOnlyActive ? "active" : ""}" data-action="toggle-review-active">
          仅显示待处理任务
        </button>
        <div class="sort-chips">
          ${sorts.map(([id, label]) => `
            <button class="${state.annotationSort === id ? "active" : "secondary"}" data-action="set-review-sort" data-id="${id}">${label}</button>
          `).join("")}
        </div>
      </div>
      <div class="review-card-grid">
        ${cards.map((card) => renderReviewTaskCard(card)).join("") || empty("没有符合筛选条件的标注或审核任务")}
      </div>
    </section>
  `;
}

function renderReviewTaskCard(card) {
  const favorite = state.favoriteReviewCards.includes(card.id);
  const hasAnnotationJob = Boolean(card.jobId);
  const hasReviewRecord = Boolean(card.reviewId);
  const rejectReason = card.reviewId ? state.reviewRejectDrafts[card.reviewId] ?? "" : "";
  const annotationActions = state.roleId === "annotator"
    ? [
        hasAnnotationJob || card.pendingAnnotation > 0 ? actionButton({
          label: "开始标注",
          action: "start-annotation-card",
          permission: "startAnnotation",
          className: "secondary",
          attrs: { id: card.id, title: card.title },
          disabledReason: card.pendingAnnotation <= 0 ? "当前没有待标注数据。" : "",
        }) : "",
        hasAnnotationJob ? actionButton({
          label: "提交标注",
          action: "submit-annotation",
          permission: "submitAnnotation",
          attrs: { id: card.jobId },
          disabledReason: card.pendingAnnotation <= 0 ? "当前没有待提交标注。" : "",
        }) : "",
        hasAnnotationJob ? actionButton({
          label: "退回问题",
          action: "return-annotation",
          permission: "returnAnnotation",
          className: "secondary",
          attrs: { id: card.jobId },
        }) : "",
      ].join("")
    : "";
  const reviewActions = state.roleId === "reviewer" && hasReviewRecord
    ? [
        actionButton({
          label: "开始审核",
          action: "start-review-card",
          permission: "startReview",
          className: "secondary",
          attrs: { id: card.id, title: card.title },
          disabledReason: card.pendingReview <= 0 ? "当前没有待审核数据。" : "",
        }),
        actionButton({
          label: "通过质检",
          action: "approve-review",
          permission: "reviewSubmission",
          attrs: { id: card.reviewId },
        }),
        actionButton({
          label: "驳回并回流",
          action: "reject-review",
          permission: "reviewSubmission",
          className: "danger-action",
          attrs: { id: card.reviewId },
          disabledReason: !rejectReason.trim() ? "驳回前必须填写原因。" : "",
        }),
      ].join("")
    : "";
  const actionLayout = state.roleId === "reviewer" ? "three" : hasAnnotationJob ? "three" : "single";
  const actions = `${annotationActions}${reviewActions}`;
  return `
    <article class="review-task-card ${card.issue ? "has-issue" : ""}">
      <div class="review-card-head">
        <div>
          <strong>${card.title}</strong>
          <small>${card.subtitle}</small>
        </div>
        <div class="review-card-icons">
          <button class="icon-button" data-action="mock-log" data-message="已打开 ${escapeAttr(card.title)} 的数据看板" title="数据看板">▥</button>
          <button class="icon-button ${favorite ? "active" : ""}" data-action="toggle-review-favorite" data-id="${escapeAttr(card.id)}" title="收藏">${favorite ? "★" : "☆"}</button>
        </div>
      </div>
      <div class="review-card-status">
        <span class="${badgeClass(card.status)}">${card.status}</span>
        <small>${card.info}</small>
      </div>
      <div class="review-metrics">
        <div><span>待标注</span><strong>${card.pendingAnnotation}</strong></div>
        <div><span>待审核</span><strong>${card.pendingReview}</strong></div>
      </div>
      <div class="review-progress-row">
        <span>标注量</span>
        ${progressBar(Math.round((card.annotationDone / Math.max(card.annotationTotal, 1)) * 100))}
        <b>${card.annotationDone}/${card.annotationTotal}</b>
      </div>
      <div class="review-progress-row">
        <span>审核量</span>
        ${progressBar(Math.round((card.reviewDone / Math.max(card.reviewTotal, 1)) * 100))}
        <b>${card.reviewDone}/${card.reviewTotal}</b>
      </div>
      ${state.roleId === "reviewer" && hasReviewRecord ? `
        <label class="review-reason-field">
          驳回原因
          <textarea data-action="review-reason-input" data-id="${escapeAttr(card.reviewId)}" placeholder="驳回前填写原因、样本或证据">${escapeHtml(rejectReason)}</textarea>
        </label>
      ` : ""}
      ${actions ? `<div class="review-card-actions ${actionLayout}">
        ${annotationActions}
        ${reviewActions}
      </div>` : ""}
    </article>
  `;
}

function issueRelatedOptions(ctx) {
  return [
    { value: "manual", label: "手工登记 / 暂不关联" },
    { value: ctx.project.id, label: `项目：${ctx.project.name}` },
    ...ctx.projectTasks.map((task) => ({ value: task.id, label: `任务：${task.title}` })),
    ...ctx.projectMaterials.map((material) => ({ value: material.id, label: `物料：${material.name}` })),
    ...ctx.projectOrders.map((order) => ({ value: order.id, label: `工单：${order.title}` })),
    ...ctx.projectSubmissions.map((submission) => ({ value: submission.id, label: `批次：${submissionBatchLabel(submission)}` })),
    ...ctx.projectAnnotations.map((job) => ({ value: job.id, label: `标注：${job.title}` })),
    ...ctx.projectReviews.map((review) => ({ value: review.id, label: reviewRecordLabel(review) })),
  ];
}

function issueStatusDisplay(status) {
  return status === "待处理" ? "待分派" : status;
}

function issueStatusIndex(status) {
  const index = issueStatusFlow.indexOf(issueStatusDisplay(status));
  return index >= 0 ? index : 0;
}

const roleIssueOwners = {
  "task-admin": ["任务管理员", "运营组长", "物料管理员"],
  "ops-lead": ["运营组长"],
  material: ["物料管理员"],
  management: [],
};

function canRouteIssueForCurrentRole(issue) {
  return roleIssueOwners[state.roleId]?.includes(issue.owner) ?? false;
}

function issueRouteBlocker(issue) {
  if (canRouteIssueForCurrentRole(issue)) return "";
  if (state.roleId === "management") return "管理层只查看和督办，不直接推进一线问题。";
  return `${currentRole().name}只能推进自己负责的问题；当前责任人是${issue.owner}。`;
}

function relatedEntityLabel(relatedId) {
  if (!relatedId || relatedId === "manual") return "手工登记";
  const project = projects.find((item) => item.id === relatedId);
  if (project) return `项目：${project.name}`;
  const task = tasks.find((item) => item.id === relatedId);
  if (task) return `任务：${task.title}`;
  const material = state.materials.find((item) => item.id === relatedId);
  if (material) return `物料：${material.name}`;
  const order = state.workOrders.find((item) => item.id === relatedId);
  if (order) return `工单：${order.title}`;
  const submission = state.submissions.find((item) => item.id === relatedId);
  if (submission) return `批次：${submissionBatchLabel(submission)}`;
  const job = state.annotationJobs.find((item) => item.id === relatedId);
  if (job) return `标注：${job.title}`;
  const review = state.reviews.find((item) => item.id === relatedId);
  if (review) return reviewRecordLabel(review);
  return relatedId;
}

function taskSourceLabel(task) {
  return task.externalTaskId ? "来源：外部任务清单" : `来源：${task.source}`;
}

function candidateSourceLabel(candidate) {
  return candidate.externalTaskId ? "来源：外部任务清单" : "来源：内部录入";
}

function importBatchLabel(batch) {
  return `${batch.source}（${batch.receivedAt}）`;
}

function candidateImportLabel(candidate) {
  const batch = taskImportBatches.find((item) => item.id === candidate.batchId);
  return batch ? importBatchLabel(batch) : "导入批次";
}

function matchedTaskLabel(taskId) {
  const task = tasks.find((item) => item.id === taskId);
  return task ? `疑似重复：${task.title}` : "疑似重复：已有任务";
}

function submissionBatchLabel(submission) {
  const project = projects.find((item) => item.id === submission.projectId);
  const projectName = project?.name ?? "项目";
  if (submission.batchId.startsWith("external-")) return `${projectName}网盘批次（刚登记）`;
  if (submission.batchId.startsWith("collect-")) return `${projectName}采集批次（刚提交）`;
  const dateMatch = submission.batchId.match(/(\d{4})(\d{2})(\d{2})(?:-([a-z0-9]+))?$/i);
  if (!dateMatch) return `${projectName}提交批次`;
  const [, , month, day, suffix] = dateMatch;
  return `${projectName}批次 ${month}-${day}${suffix ? ` ${suffix.toUpperCase()}` : ""}`;
}

function reviewRecordLabel(review) {
  const submission = state.submissions.find((item) => item.id === review.submissionId);
  if (submission) return `质检：${submissionBatchLabel(submission)}`;
  const task = tasks.find((item) => item.id === review.taskId);
  return task ? `质检：${task.title}` : "质检记录";
}

function formatDispatchTitle(dispatch, index) {
  const task = tasks.find((item) => item.id === dispatch.taskId);
  const taskTitle = task ? task.title : `第 ${index + 1} 个任务`;
  return `派工任务：${taskTitle}`;
}

function renderIssueIntake(ctx) {
  const draft = state.issueDraft;
  const sourceOptions = issueSources.map((source) => ({ value: issueSourceTemplates[source].source, label: issueSourceTemplates[source].source }));
  const typeOptions = issueSources.map((type) => ({ value: type, label: type }));
  const severityOptions = issueSeverities.map((severity) => ({ value: severity, label: severity }));
  const ownerOptions = issueOwners.map((owner) => ({ value: owner, label: owner }));
  return `
    <article class="panel-card issue-intake-panel">
      <div class="issue-panel-head">
        <div>
          <h3>问题登记</h3>
          <small>先把来源、关联对象、影响和证据写清楚，再进入问题池分派。</small>
        </div>
        <span class="${badgeClass("待分派")}">登记后待分派</span>
      </div>
      <div class="issue-form-grid">
        <label>来源环节
          <select data-action="issue-draft-input" data-field="source">${selectOptions(sourceOptions, draft.source)}</select>
        </label>
        <label>关联对象
          <select data-action="issue-draft-input" data-field="relatedId">${selectOptions(issueRelatedOptions(ctx), draft.relatedId)}</select>
        </label>
        <label>问题类型
          <select data-action="issue-draft-input" data-field="type">${selectOptions(typeOptions, draft.type)}</select>
        </label>
        <label>严重等级
          <select data-action="issue-draft-input" data-field="severity">${selectOptions(severityOptions, draft.severity)}</select>
        </label>
        <label>负责人
          <select data-action="issue-draft-input" data-field="owner">${selectOptions(ownerOptions, draft.owner)}</select>
        </label>
        <label>截止时间
          <input data-action="issue-draft-input" data-field="dueAt" value="${escapeAttr(draft.dueAt)}" />
        </label>
        <label class="wide">问题摘要
          <input data-action="issue-draft-input" data-field="summary" value="${escapeAttr(draft.summary)}" />
        </label>
        <label class="wide">影响范围
          <input data-action="issue-draft-input" data-field="impact" value="${escapeAttr(draft.impact)}" />
        </label>
        <label class="wide">证据/定位
          <input data-action="issue-draft-input" data-field="evidence" value="${escapeAttr(draft.evidence)}" />
        </label>
        <label class="wide">下一步处理
          <textarea data-action="issue-draft-input" data-field="nextAction">${escapeHtml(draft.nextAction)}</textarea>
        </label>
      </div>
      <div class="action-row">
        ${actionButton({
          label: "登记到问题池",
          action: "create-issue-from-draft",
          permission: "reportIssue",
          disabledReason: draft.summary.trim() ? "" : "先填写问题摘要。",
        })}
        <button class="secondary" data-action="reset-issue-draft">清空重填</button>
      </div>
    </article>
  `;
}

function renderIssueTemplates() {
  return `
    <article class="panel-card issue-template-panel">
      <h3>来源模板</h3>
      <small>点击模板会把登记区预填成对应来源、责任人和处理建议。</small>
      <div class="issue-source-grid">
        ${issueSources.map((type) => {
          const template = issueSourceTemplates[type];
          return actionButton({
            label: `<strong>${type}</strong><small>${template.owner} · ${template.dueAt}</small>`,
            action: "apply-issue-template",
            permission: "reportIssue",
            className: "source-card",
            attrs: { type },
          });
        }).join("")}
      </div>
    </article>
  `;
}

function isVnTaskAdminIssueView(ctx) {
  return state.roleId === "task-admin" && ctx.project.id === "vn-tabletop";
}

function ensureLightweightIssueDraft() {
  if (!lightweightIssueRoutes[state.issueDraft.type]) {
    state.issueDraft = issueDraftFromTemplate("现场执行问题");
  }
}

function lightweightContextRows(ctx) {
  const target = ctx.projectOrders[0]?.target ?? "未指定工位";
  const related = state.issueDraft.relatedId && state.issueDraft.relatedId !== "manual"
    ? relatedEntityLabel(state.issueDraft.relatedId)
    : `项目：${ctx.project.name} · ${target}`;
  return [
    ["上报人", "当前登录用户（演示）"],
    ["上报角色", currentRole().name],
    ["来源环节", state.issueDraft.source],
    ["关联任务/工位/物料", related],
  ];
}

function renderLightweightIssueIntake(ctx) {
  const draft = state.issueDraft;
  const categoryOptions = lightweightIssueCategories.map((type) => ({ value: type, label: type }));
  const ownerOptions = lightweightIssueOwnerOptions.map((owner) => ({ value: owner, label: owner }));
  return `
    <article class="panel-card issue-light-intake">
      <div class="issue-panel-head">
        <div>
          <h3>VN 轻量问题登记</h3>
        </div>
      </div>
      <div class="issue-auto-context">
        ${lightweightContextRows(ctx).map(([label, value]) => `
          <div>
            <span>${label}</span>
            <strong>${escapeHtml(value)}</strong>
          </div>
        `).join("")}
      </div>
      <div class="issue-minimal-form">
        <label>问题分类
          <select data-action="issue-draft-input" data-field="type">${selectOptions(categoryOptions, draft.type)}</select>
        </label>
        <label>指定处理人
          <select data-action="issue-draft-input" data-field="owner">${selectOptions(ownerOptions, draft.owner)}</select>
        </label>
        <label class="wide">问题说明
          <textarea data-action="issue-draft-input" data-field="summary" placeholder="说明发生了什么、影响哪个工位或任务">${escapeHtml(draft.summary)}</textarea>
        </label>
        <label class="wide">图片/证据
          <input data-action="issue-draft-input" data-field="evidence" value="${escapeAttr(draft.evidence)}" placeholder="照片文件名、截图、链接或现场证据说明" />
        </label>
      </div>
      <div class="issue-light-note">
        <strong>飞书通知只提醒责任人</strong>
      </div>
      <div class="action-row">
        ${actionButton({
          label: "登记并提醒责任人",
          action: "create-lightweight-issue",
          permission: "reportIssue",
          disabledReason: draft.summary.trim() ? "" : "先填写问题说明。",
        })}
        <button class="secondary" data-action="reset-issue-draft">清空重填</button>
      </div>
    </article>
  `;
}

function renderLightweightRoutingPanel() {
  return `
    <article class="panel-card issue-route-panel">
      <h3>粗路由</h3>
      <div class="issue-route-grid">
        ${lightweightIssueCategories.map((type) => {
          const route = lightweightIssueRoutes[type];
          return `
            <div>
              <strong>${type}</strong>
              <span>${route.route}</span>
              <small>${route.hint}</small>
            </div>
          `;
        }).join("")}
      </div>
    </article>
  `;
}

function issueReporter(issue) {
  const registered = (issue.history ?? []).find((item) => item.step === "登记");
  return issue.reporter || registered?.actor || issue.source || "系统";
}

function issueWasNotified(issue) {
  return (issue.history ?? []).some((item) => item.step === "飞书提醒");
}

function issueSubmittedAt(issue) {
  return issue.submittedAt
    || (issue.history ?? []).find((item) => item.step === "登记")?.at
    || "历史记录";
}

function issueHandledAt(issue) {
  if (issue.handledAt) return issue.handledAt;
  const closed = (issue.history ?? []).find((item) => item.step === "关闭");
  if (closed) return closed.at;
  if (issue.status === "已关闭") return "已处理";
  return "未处理";
}

function issueHandler(issue) {
  return issue.assignee || issue.handler || issue.owner || "待指定";
}

function normalizedIssueCcList(cc) {
  const values = Array.isArray(cc)
    ? cc
    : String(cc || "").split(/[、,，\n]+/);
  return [...new Set([...values.map((item) => String(item).trim()).filter(Boolean), issueManagementCc])];
}

function issueCc(issue) {
  return normalizedIssueCcList(issue.cc).join("、") || "无";
}

function issueDescription(issue) {
  return issue.description || issue.impact || issue.summary || "问题说明待补充";
}

function issueProcessingNote(issue) {
  return issue.processingNote || issue.resolution || issue.nextAction || "处理说明待补充";
}

function normalizeIssueAttachments(raw) {
  if (!raw) return [];
  const values = Array.isArray(raw)
    ? raw
    : String(raw).split(/[、,，\n]+/).map((item) => item.trim()).filter(Boolean);
  return values
    .map((item) => {
      if (typeof item === "object" && item) {
        return {
          name: item.name || item.filename || "未命名附件",
          type: item.type || item.kind || "",
        };
      }
      const name = String(item).trim();
      if (!name) return null;
      return {
        name,
        type: /\.(mp4|mov|webm|m4v|avi)$/i.test(name) ? "video" : "image",
      };
    })
    .filter(Boolean);
}

function issueAttachmentItems(issue) {
  const explicit = normalizeIssueAttachments(issue.attachments);
  if (explicit.length) return explicit;
  const evidence = issue.evidence || "";
  if (/\.(png|jpe?g|gif|webp|mp4|mov|webm|m4v|avi)$/i.test(evidence)) {
    return normalizeIssueAttachments(evidence);
  }
  return [];
}

function renderIssueAttachments(issue) {
  const attachments = issueAttachmentItems(issue);
  if (!attachments.length) {
    return `<div class="issue-attachment-empty">暂无附件</div>`;
  }
  return attachments.map((attachment) => {
    const isVideo = String(attachment.type || "").includes("video") || /\.(mp4|mov|webm|m4v|avi)$/i.test(attachment.name);
    return `
      <div class="issue-attachment-tile ${isVideo ? "video" : "image"}">
        <span>${isVideo ? "视频" : "图片"}</span>
        <strong>${escapeHtml(attachment.name)}</strong>
      </div>
    `;
  }).join("");
}

function renderIssueOverviewCard(issue, selectedId, action) {
  const selected = issue.id === selectedId;
  return `
    <button class="issue-overview-card ${selected ? "active" : ""}" data-action="${escapeAttr(action)}" data-id="${escapeAttr(issue.id)}">
      <span class="${badgeClass(issueStatusDisplay(issue.status))}">${issueStatusDisplay(issue.status)}</span>
      <strong>${escapeHtml(issue.summary)}</strong>
      <small>提交人：${escapeHtml(issueReporter(issue))}</small>
      <time>${escapeHtml(issueSubmittedAt(issue))}</time>
    </button>
  `;
}

function renderIssueActionRow(issue) {
  const status = issueStatusDisplay(issue.status);
  const routeBlocker = issueRouteBlocker(issue);
  const notifyBlocker = canUseAction("notifyIssueOwner") ? "" : permissionDeniedMessage("notifyIssueOwner");
  return `
    <div class="action-row issue-action-row">
      ${actionButton({
        label: issueWasNotified(issue) ? "再次提醒处理人" : "提醒处理人",
        action: "notify-issue-owner",
        permission: "notifyIssueOwner",
        className: "secondary",
        attrs: { id: issue.id },
        disabledReason: notifyBlocker,
      })}
      ${actionButton({
        label: "确认处理中",
        action: "advance-issue",
        permission: "routeIssue",
        className: "secondary",
        attrs: { id: issue.id, status: "处理中" },
        disabledReason: routeBlocker || (status !== "待分派" ? "只有待分派问题需要确认处理中。" : ""),
      })}
      ${actionButton({
        label: "转补采/返工",
        action: "advance-issue",
        permission: "routeIssue",
        className: "secondary",
        attrs: { id: issue.id, status: "待补采/返工" },
        disabledReason: routeBlocker || (status !== "处理中" ? "先进入处理中。" : ""),
      })}
      ${actionButton({
        label: "提交复核",
        action: "advance-issue",
        permission: "routeIssue",
        attrs: { id: issue.id, status: "待复核" },
        disabledReason: routeBlocker || (["处理中", "待补采/返工"].includes(status) ? "" : "处理动作完成后才能提交复核。"),
      })}
      ${actionButton({
        label: "关闭问题",
        action: "close-issue",
        permission: "closeIssue",
        className: "danger-action",
        attrs: { id: issue.id },
        disabledReason: routeBlocker || (status !== "待复核" ? "先推进到待复核。" : !issue.resolution?.trim() ? "必须先填写处理说明。" : ""),
      })}
    </div>
  `;
}

function renderIssueDetailCard(issue, { title = "问题详情", editable = true } = {}) {
  if (!issue) {
    return `
      <article class="issue-detail-card empty-detail">
        <h3>${escapeHtml(title)}</h3>
        ${empty("当前没有可展示的问题")}
      </article>
    `;
  }
  const status = issueStatusDisplay(issue.status);
  return `
    <article class="issue-detail-card">
      <div class="issue-detail-head">
        <div>
          <span class="section-kicker">${escapeHtml(title)}</span>
          <span class="issue-title-label">问题名称</span>
          <h3>${escapeHtml(issue.summary)}</h3>
        </div>
        <span class="${badgeClass(status)}">${status}</span>
      </div>
      <div class="issue-description-block">
        <span>问题说明</span>
        <p>${escapeHtml(issueDescription(issue))}</p>
      </div>
      <dl class="issue-detail-metadata">
        <div><dt>上报人</dt><dd>${escapeHtml(issueReporter(issue))}</dd></div>
        <div><dt>指定处理角色</dt><dd>${escapeHtml(issue.owner || "待指定")}</dd></div>
        <div><dt>处理人</dt><dd>${escapeHtml(issueHandler(issue))}</dd></div>
        <div><dt>CC</dt><dd>${escapeHtml(issueCc(issue))}</dd></div>
        <div><dt>提交时间</dt><dd>${escapeHtml(issueSubmittedAt(issue))}</dd></div>
        <div><dt>处理时间</dt><dd>${escapeHtml(issueHandledAt(issue))}</dd></div>
      </dl>
      <div class="issue-attachment-section">
        <span>附件（图片/视频）</span>
        <div class="issue-attachment-grid">${renderIssueAttachments(issue)}</div>
      </div>
      <label class="issue-resolution-field issue-processing-field">
        处理说明
        ${editable
          ? `<textarea data-action="issue-resolution-input" data-id="${escapeAttr(issue.id)}" placeholder="${escapeAttr(issueProcessingNote(issue))}">${escapeHtml(issue.resolution ?? "")}</textarea>`
          : `<p>${escapeHtml(issueProcessingNote(issue))}</p>`}
      </label>
      ${editable ? renderIssueActionRow(issue) : ""}
    </article>
  `;
}

function projectAllIssues(ctx) {
  return state.issues.filter((issue) => issue.projectId === ctx.project.id);
}

function issueVisibleForRole(issue, roleId = state.roleId) {
  if (roleId === "management" || roleId === "task-admin") return true;
  const owners = roleIssueOwners[roleId] ?? [];
  const currentRoleName = roleName(roleId);
  return owners.includes(issue.owner)
    || issueReporter(issue) === currentRoleName
    || issueCc(issue).split("、").includes(currentRoleName);
}

function roleBoardIssues(ctx) {
  return projectAllIssues(ctx)
    .filter((issue) => issue.status !== "已关闭")
    .filter((issue) => issueVisibleForRole(issue));
}

function roleSubmittedIssues(ctx) {
  return projectAllIssues(ctx).filter((issue) => issueVisibleForRole(issue));
}

function roleIssueWorkspaceCopy() {
  const copy = {
    management: {
      boardHint: "显示项目内所有未关闭问题，用于督办风险、确认责任角色和关闭结论。",
      boardEmpty: "当前项目没有开放问题",
      submitHint: "管理层可登记需要下钻处理的问题，并指定责任角色。",
      submittedHint: "显示项目内全部问题记录，便于回看关闭结论和处理说明。",
    },
    "task-admin": {
      boardHint: "显示项目内所有未关闭问题和申请；任务管理员负责统筹分派，具体处理角色保留在详情中。",
      boardEmpty: "当前没有未关闭问题和申请",
      submitHint: "登记后会进入已提交问题，并同步进入问题看板统筹处理。",
      submittedHint: "显示项目内全部问题记录，便于追踪分派、复核和关闭结论。",
    },
    "ops-lead": {
      boardHint: "显示与运营组长相关的开放问题，包括流转给运营组长、由运营组长提交或抄送的问题。",
      boardEmpty: "当前没有与运营组长相关的开放问题",
      submitHint: "现场卡点、执行异常或需要任务管理员判断的问题可以在这里提交。",
      submittedHint: "显示与运营组长相关的问题记录，便于跟踪处理状态。",
    },
    material: {
      boardHint: "显示与物料管理员相关的开放问题，包括缺料、入库异常、待采购和抄送事项。",
      boardEmpty: "当前没有与物料管理员相关的开放问题",
      submitHint: "物料缺口、规格不清或入库异常可以在这里提交并指定责任角色。",
      submittedHint: "显示与物料管理员相关的问题记录，便于追踪入库和采购处理。",
    },
  };
  return copy[state.roleId] ?? copy["task-admin"];
}

function roleIssueDraftReporter(draft) {
  if (!draft.reporter) return currentRole().name;
  if (draft.reporter === "任务管理员" && state.roleId !== "task-admin") return currentRole().name;
  return draft.reporter;
}

function issueDraftForSubmit(draft) {
  return {
    ...draft,
    reporter: roleIssueDraftReporter(draft),
    assignee: draft.assignee || draft.owner || "任务管理员",
  };
}

function taskAdminBoardIssues(ctx) {
  return roleBoardIssues(ctx);
}

function renderRoleIssueBoard(ctx) {
  const copy = roleIssueWorkspaceCopy();
  const boardIssues = roleBoardIssues(ctx);
  const selected = boardIssues.find((issue) => issue.id === state.selectedBoardIssueId) ?? boardIssues[0];
  const selectedId = selected?.id ?? "";
  return `
    <section class="panel-card issue-board-panel">
      <div class="issue-panel-head">
        <div>
          <h3>问题看板</h3>
          <small>${escapeHtml(copy.boardHint)}</small>
        </div>
        <span class="${badgeClass(boardIssues.length ? "待分派" : "已关闭")}">${boardIssues.length} 个待处理</span>
      </div>
      <div class="issue-board-layout">
        <div class="issue-overview-list">
          ${boardIssues.map((issue) => renderIssueOverviewCard(issue, selectedId, "select-board-issue")).join("") || empty(copy.boardEmpty)}
        </div>
        ${renderIssueDetailCard(selected, { title: "问题详情", editable: true })}
      </div>
    </section>
  `;
}

function renderTaskAdminIssueBoard(ctx) {
  return renderRoleIssueBoard(ctx);
}

function renderIssueSubmissionPanel(ctx) {
  const draft = state.issueDraft;
  const copy = roleIssueWorkspaceCopy();
  const ownerOptions = issueOwners.map((owner) => ({ value: owner, label: owner }));
  const typeOptions = issueSources.map((type) => ({ value: type, label: type }));
  const attachmentItems = normalizeIssueAttachments(draft.attachments);
  const reporter = roleIssueDraftReporter(draft);
  return `
    <article class="panel-card issue-submit-panel">
      <div class="issue-panel-head">
        <div>
          <h3>提交问题</h3>
          <small>${escapeHtml(copy.submitHint)}</small>
        </div>
      </div>
      <div class="issue-form-grid issue-submit-form">
        <label>问题名称
          <input data-action="issue-draft-input" data-field="summary" value="${escapeAttr(draft.summary)}" placeholder="例如 排期任务缺少可用 SOP" />
        </label>
        <label>问题类型
          <select data-action="issue-draft-input" data-field="type">${selectOptions(typeOptions, draft.type)}</select>
        </label>
        <label class="wide">问题说明
          <textarea data-action="issue-draft-input" data-field="impact" placeholder="说明影响范围、当前卡点和期望处理结果">${escapeHtml(draft.impact)}</textarea>
        </label>
        <label>上报人
          <input data-action="issue-draft-input" data-field="reporter" value="${escapeAttr(reporter)}" />
        </label>
        <label>指定处理角色
          <select data-action="issue-draft-input" data-field="owner">${selectOptions(ownerOptions, draft.owner)}</select>
        </label>
        <label>处理人
          <input data-action="issue-draft-input" data-field="assignee" value="${escapeAttr(draft.assignee || draft.owner || "")}" placeholder="输入处理人姓名或角色" />
        </label>
        <label>CC
          <input data-action="issue-draft-input" data-field="cc" value="${escapeAttr(Array.isArray(draft.cc) ? draft.cc.join("、") : draft.cc || "")}" placeholder="例如 运营组长、物料管理员" />
        </label>
        <label class="wide">处理说明
          <textarea data-action="issue-draft-input" data-field="nextAction" placeholder="建议处理路径、截止要求或补充说明">${escapeHtml(draft.nextAction)}</textarea>
        </label>
        <label class="wide issue-file-input-label">附件（图片/视频）
          <input type="file" multiple accept="image/*,video/*" data-action="issue-draft-attachment-input" />
        </label>
      </div>
      ${attachmentItems.length ? `
        <div class="issue-draft-attachments">
          ${attachmentItems.map((attachment) => `<span>${escapeHtml(attachment.name)}</span>`).join("")}
        </div>
      ` : ""}
      <div class="action-row">
        ${actionButton({
          label: "提交问题",
          action: "create-issue-from-draft",
          permission: "reportIssue",
          disabledReason: draft.summary.trim() ? "" : "先填写问题名称。",
        })}
        <button class="secondary" data-action="reset-issue-draft">清空</button>
      </div>
    </article>
  `;
}

function renderSubmittedIssuePanel(ctx) {
  const copy = roleIssueWorkspaceCopy();
  const submittedIssues = roleSubmittedIssues(ctx);
  const selected = submittedIssues.find((issue) => issue.id === state.selectedSubmittedIssueId)
    ?? submittedIssues.find((issue) => issue.id === state.selectedBoardIssueId)
    ?? submittedIssues[0];
  const selectedId = selected?.id ?? "";
  const submittedHint = isVnTabletopProject(ctx)
    ? ""
    : `<small>${escapeHtml(copy.submittedHint)} 概览卡只保留名称、状态、提交人和提交时间；右侧复用问题详情卡片。</small>`;
  return `
    <section class="panel-card issue-submitted-panel">
      <div class="issue-panel-head">
        <div>
          <h3>已提交问题</h3>
          ${submittedHint}
        </div>
        <span class="badge">${submittedIssues.length} 个问题</span>
      </div>
      <div class="issue-board-layout submitted">
        <div class="issue-overview-list">
          ${submittedIssues.map((issue) => renderIssueOverviewCard(issue, selectedId, "select-submitted-issue")).join("") || empty("当前项目还没有已提交问题")}
        </div>
        ${renderIssueDetailCard(selected, { title: "提交记录详情", editable: false })}
      </div>
    </section>
  `;
}

function renderRoleIssueWorkspace(ctx) {
  return `
    <div class="issue-command-center">
      ${renderRoleIssueBoard(ctx)}
      <div class="issue-lower-grid">
        ${renderIssueSubmissionPanel(ctx)}
        ${renderSubmittedIssuePanel(ctx)}
      </div>
    </div>
  `;
}

function renderTaskAdminIssueWorkspace(ctx) {
  return renderRoleIssueWorkspace(ctx);
}

function renderLightweightIssueRow(issue) {
  const route = lightweightIssueRoutes[issue.type];
  return `
    <div class="work-card issue-light-card">
      <div class="issue-card-head">
        <div>
          <span class="${badgeClass(issue.status)}">${issueStatusDisplay(issue.status)}</span>
          <span class="${badgeClass(issue.severity === "高" ? "不可发布" : "处理中")}">${issue.severity}优先级</span>
        </div>
        <strong>${escapeHtml(issue.summary)}</strong>
        <small>${escapeHtml(issue.type)} · ${escapeHtml(issue.source)} · ${relatedEntityLabel(issue.relatedId)}</small>
      </div>
      <dl class="issue-meta-grid">
        <div><dt>上报人</dt><dd>${escapeHtml(issueReporter(issue))}</dd></div>
        <div><dt>处理方向</dt><dd>${escapeHtml(route?.route ?? issue.owner)}</dd></div>
        <div><dt>处理人</dt><dd>${escapeHtml(issue.owner)}</dd></div>
      </dl>
      <div class="issue-detail-grid">
        <div><span>问题说明</span><p>${escapeHtml(issue.summary)}</p></div>
        <div><span>图片/证据</span><p>${escapeHtml(issue.evidence || "待补充图片/证据")}</p></div>
        <div><span>默认处理</span><p>${escapeHtml(issue.nextAction ?? route?.nextAction ?? "提醒责任人处理")}</p></div>
      </div>
      <div class="issue-history light">
        ${(issue.history ?? []).slice(0, 2).map((item) => `
          <div>
            <b>${escapeHtml(item.step)}</b>
            <small>${escapeHtml(item.actor)} · ${escapeHtml(item.at)} · ${escapeHtml(item.note)}</small>
          </div>
        `).join("")}
      </div>
      <div class="action-row">
        ${actionButton({
          label: issueWasNotified(issue) ? "再次提醒责任人" : "发送飞书提醒",
          action: "notify-issue-owner",
          permission: "notifyIssueOwner",
          className: "secondary",
          attrs: { id: issue.id },
        })}
      </div>
    </div>
  `;
}

function renderLightweightIssues(ctx) {
  ensureLightweightIssueDraft();
  const openIssues = ctx.openIssues;
  const notifiedCount = openIssues.filter(issueWasNotified).length;
  const materialCount = openIssues.filter((issue) => issue.type === "物料问题" || issue.type === "物料未就绪").length;
  const executionCount = openIssues.filter((issue) => ["现场执行问题", "现场问题"].includes(issue.type)).length;
  return `
    <div class="lightweight-issue-workspace">
      <article class="panel-card issue-brief-panel">
        <div>
          <h3>VN/Tabletop 问题处理</h3>
        </div>
      </article>
      <div class="issue-kpis light">
        ${[
          ["开放问题", openIssues.length],
          ["现场执行", executionCount],
          ["物料问题", materialCount],
          ["已提醒", notifiedCount],
        ].map(([label, value]) => `
          <div>
            <span>${label}</span>
            <strong>${value}</strong>
          </div>
        `).join("")}
      </div>
      ${renderLightweightIssueIntake(ctx)}
      ${renderLightweightRoutingPanel()}
      <article class="panel-card issue-light-list">
        <div class="issue-panel-head">
          <div>
            <h3>VN 开放问题</h3>
          </div>
          <span class="${badgeClass(openIssues.length ? "待分派" : "已关闭")}">${openIssues.length} 个开放</span>
        </div>
        ${openIssues.map((issue) => renderLightweightIssueRow(issue)).join("") || empty("当前项目没有开放问题")}
      </article>
    </div>
  `;
}

function renderIssueFlowGuide() {
  const fieldHints = [
    ["来源环节", "问题从任务、物料、提交、质检或标注哪个环节产生。"],
    ["关联对象", "关联到任务、物料、工单、批次、审核或标注记录，避免只剩一句口头描述。"],
    ["影响范围", "说明挡住了发布、采集、上传、质检还是标注，以及影响多少产出。"],
    ["证据/定位", "放截图、文件名、批次号、日志、缺失清单或现场照片。"],
    ["下一步处理", "明确补采、返工、补链、修规范、暂停或可直接关闭。"],
    ["关闭结论", "复核通过后写清最终处理结果，关闭前必须存在结论。"],
  ];
  return `
    <article class="panel-card issue-flow-panel">
      <h3>流转规则</h3>
      <div class="issue-status-flow">
        ${issueStatusFlow.map((status, index) => `
          <span>
            <b>${index + 1}</b>
            ${status}
          </span>
        `).join("")}
      </div>
      <div class="issue-field-hints">
        ${fieldHints.map(([field, hint]) => `
          <div>
            <strong>${field}</strong>
            <small>${hint}</small>
          </div>
        `).join("")}
      </div>
    </article>
  `;
}

function renderIssues(ctx) {
  return renderRoleIssueWorkspace(ctx);
}

const releaseGateOptions = [
  ["requireApprovedTask", "任务已审核通过", "未通过审核的任务不能进入发布。"],
  ["requireMaterialReady", "物料齐套", "缺物料时阻止发布或进入部分发布。"],
  ["requireTaskTargetHours", "已维护目标有效时长", "任务必须有目标有效时长。"],
  ["blockHighSeverityIssue", "阻塞高优问题", "存在高优问题时禁止发布。"],
  ["allowPartialRelease", "部分发布", "齐套任务可先发布，缺口任务留在计划中。"],
];

const systemSettingSections = {
  projectConfig: "项目配置",
  taskStandards: "任务限制标准",
  releaseGovernance: "发布与审批规则",
};

function settingNumber(value) {
  return Number.isFinite(Number(value)) ? Number(value) : 0;
}

function systemSettingsDraftKey(section) {
  return `${state.projectId}:${section}`;
}

function isEditingSystemSettings(section) {
  return Boolean(state.systemSettingsDrafts[systemSettingsDraftKey(section)]);
}

function editableProjectSettings(section) {
  return state.systemSettingsDrafts[systemSettingsDraftKey(section)] ?? currentProjectSettings();
}

function beginProjectSettingsEdit(section) {
  if (!systemSettingSections[section]) return;
  state.systemSettingsDrafts[systemSettingsDraftKey(section)] = structuredClone(currentProjectSettings());
}

function cancelProjectSettingsEdit(section) {
  delete state.systemSettingsDrafts[systemSettingsDraftKey(section)];
}

function saveProjectSettingsEdit(section) {
  const draft = state.systemSettingsDrafts[systemSettingsDraftKey(section)];
  const settings = currentProjectSettings();
  if (!draft || !settings) return false;
  if (section === "projectConfig") {
    [
      "targetEffectiveHours",
      "defaultTaskEffectiveHours",
      "singleCollectionDurationMinutes",
      "minTaskEffectiveHours",
      "maxTaskEffectiveHours",
      "deadline",
      "overCollectionPolicy",
    ].forEach((field) => {
      settings[field] = draft[field];
    });
    settings.releaseGate.materialReadyDaysBeforeStart = draft.releaseGate.materialReadyDaysBeforeStart;
    settings.capacity = structuredClone(draft.capacity);
  }
  if (section === "taskStandards") {
    settings.taskTypeStandards = structuredClone(draft.taskTypeStandards);
  }
  if (section === "releaseGovernance") {
    settings.releaseGate = structuredClone(draft.releaseGate);
    settings.approvalRules = structuredClone(draft.approvalRules);
  }
  delete state.systemSettingsDrafts[systemSettingsDraftKey(section)];
  return true;
}

function updateProjectSetting(field, value) {
  const settings = editableProjectSettings("projectConfig");
  if (!settings) return;
  const numericFields = new Set([
    "targetEffectiveHours",
    "acceptedEffectiveHours",
    "pendingReviewEffectiveHours",
    "defaultTaskEffectiveHours",
    "singleCollectionDurationMinutes",
    "minTaskEffectiveHours",
    "maxTaskEffectiveHours",
    "releaseGate.materialReadyDaysBeforeStart",
    "capacity.stationDailyEffectiveHours",
    "capacity.shiftTargetHours",
    "capacity.concurrentStations",
  ]);
  const normalizedValue = numericFields.has(field)
    ? Math.max(0, Number.parseFloat(value) || 0)
    : value;
  const path = field.split(".");
  const lastKey = path.pop();
  const target = path.reduce((object, key) => object?.[key], settings);
  if (target && lastKey) target[lastKey] = normalizedValue;
}

function updateTaskStandard(index, field, value, checked = false) {
  const standard = editableProjectSettings("taskStandards")?.taskTypeStandards?.[Number.parseInt(index, 10)];
  if (!standard) return;
  if (field === "enabled") {
    standard.enabled = checked;
    return;
  }
  if (field === "defaultTaskEffectiveHours") {
    standard.defaultTaskEffectiveHours = Math.max(0.5, Number.parseFloat(value) || 0.5);
    return;
  }
  if (field === "constraints") {
    standard.constraints = value
      .split("\n")
      .map((rule) => rule.trim())
      .filter(Boolean);
    return;
  }
  if (["type", "requiredSetup", "qualityGate"].includes(field)) standard[field] = value;
}

function updateReleaseGate(field, value, checked = false) {
  const gate = editableProjectSettings("releaseGovernance")?.releaseGate;
  if (!gate) return;
  if (field === "materialReadyDaysBeforeStart") {
    gate.materialReadyDaysBeforeStart = Math.max(0, Number.parseInt(value, 10) || 0);
    return;
  }
  if (field in gate) gate[field] = checked;
}

function updateApprovalRule(index, value) {
  const settings = editableProjectSettings("releaseGovernance");
  const ruleIndex = Number.parseInt(index, 10);
  if (!settings?.approvalRules?.[ruleIndex]) return;
  settings.approvalRules[ruleIndex] = value;
}

function addApprovalRule() {
  editableProjectSettings("releaseGovernance")?.approvalRules?.push("新增审批规则待填写");
}

function removeApprovalRule(index) {
  const settings = editableProjectSettings("releaseGovernance");
  const ruleIndex = Number.parseInt(index, 10);
  if (!settings?.approvalRules || settings.approvalRules.length <= 1) return;
  settings.approvalRules.splice(ruleIndex, 1);
}

function renderProjectSettingInput(label, field, value, options = {}) {
  const type = options.type ?? "number";
  const attrs = [
    `data-action="project-setting-input"`,
    `data-field="${escapeAttr(field)}"`,
    type === "number" ? `min="${escapeAttr(options.min ?? 0)}"` : "",
    type === "number" ? `step="${escapeAttr(options.step ?? 0.5)}"` : "",
  ].filter(Boolean).join(" ");
  if (options.choices) {
    return `
      <label>${escapeHtml(label)}
        <select ${attrs}>
          ${options.choices.map((choice) => `<option value="${escapeAttr(choice)}" ${choice === value ? "selected" : ""}>${escapeHtml(choice)}</option>`).join("")}
        </select>
      </label>
    `;
  }
  return `
    <label>${escapeHtml(label)}
      <input type="${escapeAttr(type)}" value="${escapeAttr(value)}" ${attrs} />
    </label>
  `;
}

function renderSettingSummary(label, value, hint = "") {
  return `
    <div class="setting-summary-item">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
      ${hint ? `<small>${escapeHtml(hint)}</small>` : ""}
    </div>
  `;
}

function renderSystemAuditTrail(settings) {
  const entries = state.activityLog.slice(0, 5);
  return `
    <div class="setting-summary-item" aria-label="项目设置变更留痕">
      <span>最近变更留痕</span>
      <strong>规则版本 ${escapeHtml(settings.ruleVersion)}</strong>
      <small>当前展示已保存配置，最近操作记录如下。</small>
      <div class="approval-rule-summary-list">
        ${entries.map((entry, index) => `
          <div class="approval-rule-summary-row">
            <span>${index + 1}</span>
            <p>${escapeHtml(entry)}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderProjectSettingsPanel(ctx) {
  const section = "projectConfig";
  const isEditing = isEditingSystemSettings(section);
  const settings = isEditing ? editableProjectSettings(section) : ctx.projectSettings;
  const remainingHours = Math.max(0, settingNumber(settings.targetEffectiveHours) - settingNumber(settings.acceptedEffectiveHours));
  return `
    <article class="panel-card project-config-hero">
      <div class="project-config-title">
        <div>
          <h3>项目配置 · ${escapeHtml(ctx.project.name)}</h3>
          <small>规则版本 ${escapeHtml(settings.ruleVersion)} · 统计口径：${escapeHtml(settings.effectiveHoursBasis)}</small>
        </div>
        <div class="settings-title-actions">
          <span class="${badgeClass(isEditing ? "处理中" : "通过")}">${isEditing ? "编辑中" : "已保存"}</span>
          ${isEditing
            ? actionButton({ label: "取消", action: "cancel-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })
            : actionButton({ label: "编辑项目配置", action: "edit-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })}
        </div>
      </div>
      <div class="project-config-metrics">
        <div><span>总目标有效时长</span><strong>${formatHours(settings.targetEffectiveHours)}h</strong></div>
        <div><span>已通过有效时长</span><strong>${formatHours(settings.acceptedEffectiveHours)}h</strong></div>
        <div><span>待审核有效时长</span><strong>${formatHours(settings.pendingReviewEffectiveHours)}h</strong></div>
        <div><span>剩余目标</span><strong>${formatHours(remainingHours)}h</strong></div>
        <div><span>单次采集时长</span><strong>${formatHours(settings.singleCollectionDurationMinutes)}min</strong></div>
      </div>
      ${isEditing ? `
        <div class="setting-form-grid">
          ${renderProjectSettingInput("总目标有效时长", "targetEffectiveHours", settings.targetEffectiveHours, { min: 1, step: 1 })}
          ${renderProjectSettingInput("默认任务目标小时", "defaultTaskEffectiveHours", settings.defaultTaskEffectiveHours, { min: 0.5, step: 0.5 })}
          ${renderProjectSettingInput("单次采集时长（分钟）", "singleCollectionDurationMinutes", settings.singleCollectionDurationMinutes, { min: 1, step: 1 })}
          ${renderProjectSettingInput("单任务最小时长", "minTaskEffectiveHours", settings.minTaskEffectiveHours, { min: 0.5, step: 0.5 })}
          ${renderProjectSettingInput("单任务最大时长", "maxTaskEffectiveHours", settings.maxTaskEffectiveHours, { min: 1, step: 1 })}
          ${renderProjectSettingInput("目标截止日期", "deadline", settings.deadline, { type: "date" })}
          ${renderProjectSettingInput("超采策略", "overCollectionPolicy", settings.overCollectionPolicy, { choices: ["提醒但允许", "禁止继续排期", "需管理层审批"] })}
          ${renderProjectSettingInput("物料提前准备天数", "releaseGate.materialReadyDaysBeforeStart", settings.releaseGate.materialReadyDaysBeforeStart, { min: 0, step: 1 })}
          ${renderProjectSettingInput("工位每日有效小时", "capacity.stationDailyEffectiveHours", settings.capacity.stationDailyEffectiveHours, { min: 0.5, step: 0.5 })}
          ${renderProjectSettingInput("每班次目标小时", "capacity.shiftTargetHours", settings.capacity.shiftTargetHours, { min: 0.5, step: 0.5 })}
          ${renderProjectSettingInput("并发工位数", "capacity.concurrentStations", settings.capacity.concurrentStations, { min: 1, step: 1 })}
          ${renderProjectSettingInput("默认执行团队", "capacity.defaultTeam", settings.capacity.defaultTeam, { type: "text" })}
        </div>
        <div class="action-row">
          ${actionButton({ label: "保存项目配置", action: "save-project-settings", permission: "manageProjectSettings", attrs: { section } })}
          ${actionButton({ label: "取消", action: "cancel-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })}
        </div>
      ` : `
        <div class="setting-summary-grid">
          ${renderSettingSummary("默认任务目标", `${formatHours(settings.defaultTaskEffectiveHours)}h`, "新任务未单独配置时使用")}
          ${renderSettingSummary("单次采集时长", `${formatHours(settings.singleCollectionDurationMinutes)}min`, "规定一个任务单次需要采集的时长")}
          ${renderSettingSummary("单任务有效时长范围", `${formatHours(settings.minTaskEffectiveHours)}h - ${formatHours(settings.maxTaskEffectiveHours)}h`, "超过范围需要审批或退回调整")}
          ${renderSettingSummary("目标截止日期", settings.deadline, settings.overCollectionPolicy)}
          ${renderSettingSummary("物料提前准备", `${settings.releaseGate.materialReadyDaysBeforeStart} 天`, "进入发布检查前的准备窗口")}
          ${renderSettingSummary("默认执行团队", settings.capacity.defaultTeam, `${settings.capacity.concurrentStations} 个并发工位`)}
        </div>
        <div class="action-row">
          <button class="secondary" data-action="toggle-system-audit">${state.systemAuditVisible ? "收起变更留痕" : "查看变更留痕"}</button>
        </div>
        ${state.systemAuditVisible ? renderSystemAuditTrail(settings) : ""}
      `}
    </article>
  `;
}

function renderTaskStandardPanel(ctx) {
  const section = "taskStandards";
  const isEditing = isEditingSystemSettings(section);
  const settings = isEditing ? editableProjectSettings(section) : ctx.projectSettings;
  return `
    <article class="panel-card project-standards-panel">
      <div class="project-config-title">
        <div>
          <h3>任务限制标准</h3>
          <small>用于任务入池、批量排期和发布前检查。</small>
        </div>
        <div class="settings-title-actions">
          <span class="${badgeClass(isEditing ? "处理中" : settings.overCollectionPolicy)}">${isEditing ? "编辑中" : escapeHtml(settings.overCollectionPolicy)}</span>
          ${isEditing
            ? actionButton({ label: "取消", action: "cancel-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })
            : actionButton({ label: "编辑任务标准", action: "edit-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })}
        </div>
      </div>
      ${isEditing ? `
        <div class="task-standard-edit-list">
          ${settings.taskTypeStandards.map((standard, index) => `
            <div class="task-standard-edit-card ${standard.enabled ? "" : "disabled"}">
              <div class="task-standard-edit-head">
                <label class="switch-field">
                  <input type="checkbox" data-action="task-standard-input" data-index="${index}" data-field="enabled" ${standard.enabled ? "checked" : ""} />
                  <span>${standard.enabled ? "启用" : "停用"}</span>
                </label>
                <label class="editable-card-field compact">
                  <span>任务类型</span>
                  <input data-action="task-standard-input" data-index="${index}" data-field="type" value="${escapeAttr(standard.type)}" />
                </label>
                <label class="editable-card-field compact">
                  <span>默认小时</span>
                  <input type="number" min="0.5" step="0.5" data-action="task-standard-input" data-index="${index}" data-field="defaultTaskEffectiveHours" value="${escapeAttr(standard.defaultTaskEffectiveHours)}" />
                </label>
              </div>
              <div class="task-standard-edit-grid">
                <label class="editable-card-field">
                  <span>准入要求</span>
                  <textarea rows="2" data-action="task-standard-input" data-index="${index}" data-field="requiredSetup">${escapeHtml(standard.requiredSetup)}</textarea>
                </label>
                <label class="editable-card-field">
                  <span>限制标准（每行一条）</span>
                  <textarea rows="4" data-action="task-standard-input" data-index="${index}" data-field="constraints">${escapeHtml(standard.constraints.join("\n"))}</textarea>
                </label>
                <label class="editable-card-field">
                  <span>质量门槛</span>
                  <textarea rows="2" data-action="task-standard-input" data-index="${index}" data-field="qualityGate">${escapeHtml(standard.qualityGate)}</textarea>
                </label>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="action-row">
          ${actionButton({ label: "保存任务标准", action: "save-project-settings", permission: "manageProjectSettings", attrs: { section } })}
          ${actionButton({ label: "取消", action: "cancel-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })}
        </div>
      ` : `
        <div class="task-standard-summary-list">
          ${settings.taskTypeStandards.map((standard) => `
            <div class="task-standard-summary-card ${standard.enabled ? "" : "disabled"}">
              <div class="task-standard-summary-head">
                <strong>${escapeHtml(standard.type)}</strong>
                <span class="${badgeClass(standard.enabled ? "通过" : "待处理")}">${standard.enabled ? "启用" : "停用"}</span>
              </div>
              <div class="task-standard-summary-meta">
                <span>默认 ${formatHours(standard.defaultTaskEffectiveHours)}h</span>
                <span>${escapeHtml(standard.requiredSetup)}</span>
              </div>
              <div class="rule-chip-list">
                ${standard.constraints.map((rule) => `<span>${escapeHtml(rule)}</span>`).join("") || "<span>暂无限制条款</span>"}
              </div>
              <small>${escapeHtml(standard.qualityGate)}</small>
            </div>
          `).join("")}
        </div>
      `}
    </article>
  `;
}

function renderReleaseGovernancePanel(ctx) {
  const section = "releaseGovernance";
  const isEditing = isEditingSystemSettings(section);
  const settings = isEditing ? editableProjectSettings(section) : ctx.projectSettings;
  return `
    <article class="panel-card release-governance-panel">
      <div class="project-config-title">
        <div>
          <h3>发布与审批规则</h3>
          <small>发布前检查、风险放行和管理层变更留痕放在同一处看；拍照入库仍只属于物料管理员。</small>
        </div>
        <div class="settings-title-actions">
          <span class="${badgeClass(isEditing ? "处理中" : (settings.releaseGate.allowPartialRelease ? "部分可发布" : "待处理"))}">${isEditing ? "编辑中" : (settings.releaseGate.allowPartialRelease ? "支持部分发布" : "整包发布")}</span>
          ${isEditing
            ? actionButton({ label: "取消", action: "cancel-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })
            : actionButton({ label: "编辑审批规则", action: "edit-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })}
        </div>
      </div>
      <div class="release-governance-layout">
        ${isEditing ? `
          <section class="release-rule-list">
            <h4>发布门禁</h4>
            <label class="editable-card-field">
              <span>物料提前准备天数</span>
              <input type="number" min="0" step="1" data-action="release-gate-input" data-field="materialReadyDaysBeforeStart" value="${escapeAttr(settings.releaseGate.materialReadyDaysBeforeStart)}" />
            </label>
            ${releaseGateOptions.map(([field, label, hint]) => `
              <label class="release-rule-toggle">
                <input type="checkbox" data-action="release-gate-input" data-field="${field}" ${settings.releaseGate[field] ? "checked" : ""} />
                <span>
                  <strong>${label}</strong>
                  <small>${hint}</small>
                </span>
              </label>
            `).join("")}
          </section>
          <section class="approval-rule-list">
            <h4>变更审批</h4>
            ${settings.approvalRules.map((rule, index) => `
              <div class="approval-rule-row">
                <label class="editable-card-field">
                  <span>审批规则 ${index + 1}</span>
                  <textarea rows="2" data-action="approval-rule-input" data-index="${index}">${escapeHtml(rule)}</textarea>
                </label>
                ${actionButton({
                  label: "删除",
                  action: "remove-approval-rule",
                  permission: "manageProjectSettings",
                  className: "secondary",
                  attrs: { index },
                  disabledReason: settings.approvalRules.length <= 1 ? "至少保留一条审批规则。" : "",
                })}
              </div>
            `).join("")}
            <div class="action-row">
              ${actionButton({ label: "新增审批规则", action: "add-approval-rule", permission: "manageProjectSettings", className: "secondary" })}
              ${actionButton({ label: "保存发布与审批规则", action: "save-project-settings", permission: "manageProjectSettings", attrs: { section } })}
              ${actionButton({ label: "取消", action: "cancel-project-settings", permission: "manageProjectSettings", className: "secondary", attrs: { section } })}
            </div>
          </section>
        ` : `
          <section class="release-rule-list">
            <h4>发布门禁</h4>
            <div class="release-rule-summary">
              <span>物料提前准备</span>
              <strong>${settings.releaseGate.materialReadyDaysBeforeStart} 天</strong>
              <small>发布前必须完成齐套检查窗口。</small>
            </div>
            ${releaseGateOptions.map(([field, label, hint]) => `
              <div class="release-rule-summary ${settings.releaseGate[field] ? "" : "disabled"}">
                <span>${escapeHtml(label)}</span>
                <strong>${settings.releaseGate[field] ? "开启" : "关闭"}</strong>
                <small>${hint}</small>
              </div>
            `).join("")}
          </section>
          <section class="approval-rule-list">
            <h4>变更审批</h4>
            <div class="approval-rule-summary-list">
              ${settings.approvalRules.map((rule, index) => `
                <div class="approval-rule-summary-row">
                  <span>${index + 1}</span>
                  <p>${escapeHtml(rule)}</p>
                </div>
              `).join("")}
            </div>
          </section>
        `}
      </div>
    </article>
  `;
}

function renderSystem(ctx) {
  return `
    <div class="system-page">
      ${renderProjectSettingsPanel(ctx)}
      ${renderTaskStandardPanel(ctx)}
      ${renderReleaseGovernancePanel(ctx)}
    </div>
  `;
}

function renderJourneyLibrary(ctx) {
  if (isVnTabletopProject(ctx)) return "";
  return `
    <footer class="journey-library" id="journey">
      <details>
        <summary>角色流程说明</summary>
        <div class="journey-strip">
          ${journeySteps.map((step, index) => `<span><b>${index + 1}</b>${step}</span>`).join("")}
        </div>
        <div class="role-doc-grid">
          ${roles.map((role) => `
            <article>
              <h4>${role.name}</h4>
              <ol>${(roleJourneys[role.id] ?? []).map(([step, moduleId]) => `<li>${step} <small>${modules.find((module) => module.id === moduleId)?.name}</small></li>`).join("")}</ol>
              <p>${role.doneWhen}</p>
            </article>
          `).join("")}
        </div>
      </details>
      <details>
        <summary>功能闭环检查</summary>
        <table>
          <thead><tr><th>功能</th><th>负责人</th><th>完成标志</th><th>状态</th></tr></thead>
          <tbody>
            ${featureClosures.map((row) => `
              <tr>
                <td>${row[0]}</td>
                <td>${row[1]}</td>
                <td>${row[3]}</td>
                <td><span class="${featureClosureComplete(row) ? "badge success" : "badge danger"}">${featureClosureComplete(row) ? "已闭环" : "待补齐"}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </details>
    </footer>
  `;
}

function metricCard(label, value, hint, extraClass = "") {
  return `
    <article class="metric-card ${extraClass}">
      <span>${label}</span>
      <strong>${value}</strong>
      ${hint ? `<small>${hint}</small>` : ""}
    </article>
  `;
}

function riskRow(label, count, roleId, moduleId, hint) {
  return `
    <div class="risk-row">
      <strong>${label}：${count}</strong>
      <small>${hint}</small>
      <button data-action="jump" data-role="${escapeAttr(roleId)}" data-module="${escapeAttr(moduleId)}" title="切到${roleNames([roleId])}视角查看责任页">查看责任页</button>
    </div>
  `;
}

function progressBar(value) {
  return `<div class="progress-line"><span style="width:${Math.max(0, Math.min(100, value))}%"></span></div>`;
}

function issueRow(issue) {
  const status = issueStatusDisplay(issue.status);
  const statusIndex = issueStatusIndex(status);
  const routeBlocker = issueRouteBlocker(issue);
  const history = issue.history?.length ? issue.history : [
    { step: "登记", actor: issue.source, note: issue.summary, at: "历史记录" },
  ];
  return `
    <div class="work-card issue-card">
      <div class="issue-card-head">
        <div>
          <span class="${badgeClass(status)}">${status}</span>
          <span class="${badgeClass(issue.severity === "高" ? "不可发布" : "处理中")}">${issue.severity}优先级</span>
        </div>
        <strong>${escapeHtml(issue.summary)}</strong>
        <small>${escapeHtml(issue.type)} · ${escapeHtml(issue.source)} · ${relatedEntityLabel(issue.relatedId)}</small>
      </div>
      <dl class="issue-meta-grid">
        <div><dt>负责人</dt><dd>${escapeHtml(issue.owner)}</dd></div>
        <div><dt>截止</dt><dd>${escapeHtml(issue.dueAt ?? "待确认")}</dd></div>
        <div><dt>处理结果</dt><dd>${escapeHtml(issue.resolution || "未关闭")}</dd></div>
      </dl>
      <div class="issue-detail-grid">
        <div><span>影响范围</span><p>${escapeHtml(issue.impact ?? "影响范围待补充")}</p></div>
        <div><span>证据/定位</span><p>${escapeHtml(issue.evidence ?? "证据待补充")}</p></div>
        <div><span>下一步处理</span><p>${escapeHtml(issue.nextAction ?? "等待任务管理员判断处理方式")}</p></div>
      </div>
      <label class="issue-resolution-field">
        处理结论
        <textarea data-action="issue-resolution-input" data-id="${escapeAttr(issue.id)}" placeholder="关闭前必须写清处理结论">${escapeHtml(issue.resolution ?? "")}</textarea>
      </label>
      <div class="issue-status-flow compact">
        ${issueStatusFlow.map((flowStatus, index) => `
          <span class="${index <= statusIndex ? "done" : ""}">
            <b>${index + 1}</b>
            ${flowStatus}
          </span>
        `).join("")}
      </div>
      <div class="issue-history">
        ${history.slice(0, 3).map((item) => `
          <div>
            <b>${escapeHtml(item.step)}</b>
            <small>${escapeHtml(item.actor)} · ${escapeHtml(item.at)} · ${escapeHtml(item.note)}</small>
          </div>
        `).join("")}
      </div>
      <div class="action-row">
        ${actionButton({
          label: "确认分派",
          action: "advance-issue",
          permission: "routeIssue",
          className: "secondary",
          attrs: { id: issue.id, status: "处理中" },
          disabledReason: routeBlocker || (status !== "待分派" ? "只有待分派问题需要确认分派。" : ""),
        })}
        ${actionButton({
          label: "转补采/返工",
          action: "advance-issue",
          permission: "routeIssue",
          className: "secondary",
          attrs: { id: issue.id, status: "待补采/返工" },
          disabledReason: routeBlocker || (status !== "处理中" ? "先进入处理中。" : ""),
        })}
        ${actionButton({
          label: "提交复核",
          action: "advance-issue",
          permission: "routeIssue",
          attrs: { id: issue.id, status: "待复核" },
          disabledReason: routeBlocker || (["处理中", "待补采/返工"].includes(status) ? "" : "处理动作完成后才能提交复核。"),
        })}
        ${actionButton({
          label: "写结论并关闭",
          action: "close-issue",
          permission: "closeIssue",
          className: "danger-action",
          attrs: { id: issue.id },
          disabledReason: status !== "待复核" ? "先推进到待复核。" : !issue.resolution?.trim() ? "必须先填写处理结论。" : "",
        })}
      </div>
    </div>
  `;
}

function empty(text) {
  return `<p class="empty">${text}</p>`;
}

function log(message) {
  state.activityLog.unshift(message);
}

function appendIssueHistory(issue, step, note, actor = currentRole().name) {
  issue.history = [
    { step, actor, note, at: "刚刚" },
    ...(issue.history ?? []),
  ];
}

function createIssue(type = "运营登记", relatedId = "manual", owner = "任务管理员", overrides = {}) {
  const draft = {
    ...issueDraftFromTemplate(type),
    relatedId,
    owner,
    ...overrides,
  };
  const issue = {
    id: `issue-local-${Date.now()}`,
    projectId: state.projectId,
    relatedId: draft.relatedId || relatedId,
    source: draft.source || currentRole().name,
    type: draft.type || type,
    severity: draft.severity || "中",
    owner: draft.owner || owner,
    reporter: draft.reporter || currentRole().name,
    assignee: draft.assignee || draft.owner || owner,
    cc: normalizedIssueCcList(draft.cc),
    status: draft.status || "待分派",
    summary: draft.summary || `${currentRole().name}登记：${type}`,
    description: draft.description || draft.impact || "问题说明待补充。",
    impact: draft.impact || "影响范围待补充。",
    evidence: draft.evidence || "证据待补充。",
    attachments: normalizeIssueAttachments(draft.attachments),
    nextAction: draft.nextAction || "任务管理员判断补采、返工、暂停或关闭。",
    dueAt: draft.dueAt || "今日内",
    submittedAt: draft.submittedAt || "刚刚",
    handledAt: draft.handledAt || "",
    processingNote: draft.processingNote || "",
    resolution: draft.resolution || "",
    history: [
      {
        step: "登记",
        actor: currentRole().name,
        note: `${draft.source || currentRole().name}提交，指派给${draft.owner || owner}`,
        at: "刚刚",
      },
    ],
  };
  state.issues.unshift(issue);
  log(`已登记问题：${issue.summary}`);
  return issue;
}

function advanceIssue(id, nextStatus) {
  const issue = state.issues.find((item) => item.id === id);
  if (!issue) return;
  issue.status = nextStatus;
  if (nextStatus === "处理中") {
    appendIssueHistory(issue, "确认分派", `责任人：${issue.owner}`);
  }
  if (nextStatus === "待补采/返工") {
    issue.nextAction = "责任人补采、返工、补链或修正规范；完成后提交复核。";
    appendIssueHistory(issue, "处理动作", "已转入补采/返工闭环");
  }
  if (nextStatus === "待复核") {
    appendIssueHistory(issue, "提交复核", issue.resolution || "责任人已完成处理，等待填写结论并关闭。");
  }
  log(`问题已推进到${nextStatus}：${issue.summary}`);
}

function closeIssue(id) {
  const issue = state.issues.find((item) => item.id === id);
  if (!issue) return;
  if (!issue.resolution?.trim()) {
    log(`问题还没有处理结论，不能关闭：${issue.summary}`);
    return;
  }
  issue.status = "已关闭";
  appendIssueHistory(issue, "关闭", issue.resolution, "任务管理员");
  log(`问题已关闭：${issue.summary}`);
}

function notifyIssueOwner(id) {
  const issue = state.issues.find((item) => item.id === id);
  if (!issue) return;
  appendIssueHistory(issue, "飞书提醒", `已提醒${issue.owner}处理：${issue.summary}`, "系统");
  log(`已生成飞书提醒：${issue.owner} · ${issue.summary}`);
}

function createLightweightIssue() {
  ensureLightweightIssueDraft();
  const draft = state.issueDraft;
  const route = lightweightIssueRoutes[draft.type];
  const relatedId = draft.relatedId && draft.relatedId !== "manual" ? draft.relatedId : state.projectId;
  const issue = createIssue(draft.type, relatedId, draft.owner || route.owner, {
    ...draft,
    relatedId,
    source: route.source,
    severity: route.severity,
    impact: route.hint,
    evidence: draft.evidence || "待补充图片/证据。",
    nextAction: route.nextAction,
    dueAt: route.dueAt,
    status: "待分派",
  });
  if (issue) notifyIssueOwner(issue.id);
  state.issueDraft = issueDraftFromTemplate(draft.type);
}

function handleIssueDraftFiles(files) {
  if (!files?.length) return;
  const incoming = Array.from(files).map((file) => ({
    name: file.name || `issue-attachment-${Date.now()}`,
    type: file.type || "",
  }));
  state.issueDraft.attachments = [
    ...normalizeIssueAttachments(state.issueDraft.attachments),
    ...incoming,
  ];
  log(`已加入 ${incoming.length} 个问题附件。`);
}

function handleMaterialInboundFiles(files) {
  if (!files?.length) return;
  const incoming = Array.from(files).map((file) => ({
    name: file.name || `photo-${Date.now()}.jpg`,
    size: file.size || 0,
    type: file.type || "image/*",
  }));
  state.materialInboundPhotos = [...state.materialInboundPhotos, ...incoming];
  log(`已加入 ${incoming.length} 张入库照片。`);
}

function isVideoFile(file) {
  return file.type?.startsWith("video/")
    || /\.(mp4|mov|mkv|m4v|avi|webm)$/i.test(file.name ?? "");
}

function handleSubmissionVideoFiles(taskId, files) {
  const task = tasks.find((item) => item.id === taskId && item.projectId === state.projectId);
  if (!task || !files?.length) return;
  const allFiles = Array.from(files);
  const incoming = allFiles
    .filter(isVideoFile)
    .map((file) => ({
      name: file.name || `video-${Date.now()}.mp4`,
      size: file.size || 0,
      type: file.type || "video",
    }));
  if (!incoming.length) {
    log("只接收视频文件，请重新拖入 MP4、MOV、MKV、M4V、AVI 或 WEBM。");
    return;
  }
  const key = submissionUploadKey(taskId);
  state.submissionFiles[key] = [...(state.submissionFiles[key] ?? []), ...incoming];
  state.selectedSubmissionTaskId = taskId;
  const rejected = allFiles.length - incoming.length;
  log(`${task.title} 已加入 ${incoming.length} 个待提交视频${rejected ? `，跳过 ${rejected} 个非视频文件` : ""}。`);
}

function activePlanForProject(projectId) {
  return state.schedulePlans.find((plan) => plan.projectId === projectId) ?? null;
}

function demandRowForMaterial(materialId, projectId) {
  const plan = activePlanForProject(projectId);
  if (!plan) return null;
  const projectMaterials = state.materials.filter((item) => item.projectId === projectId);
  return materialDemandForPlan(plan, projectMaterials, taskMaterialLinks).find((row) => row.materialId === materialId) ?? null;
}

function syncReleaseReadinessForProject(projectId) {
  const projectMaterials = state.materials.filter((item) => item.projectId === projectId);
  state.schedulePlans
    .filter((plan) => plan.projectId === projectId)
    .forEach((plan) => {
      plan.status = displayScheduleStatus(plan, projectMaterials);
    });
  state.workOrders
    .filter((order) => order.projectId === projectId)
    .forEach((order) => {
      if (canReleaseWorkOrder(order, projectMaterials, taskMaterialLinks, state.schedulePlans)) order.blocker = "";
    });
}

function resetMaterialInbound() {
  state.materialInboundDraft = { materialName: "", inboundQuantity: "", remark: "", purchaseRequestId: "" };
  state.materialInboundComposing = false;
  state.composingInputKey = "";
  state.materialInboundPhotos = [];
}

function updateMaterialInboundDraft(field, value) {
  state.materialInboundDraft[field] = value;
  if (field !== "materialName") return;
  const query = value.trim().toLowerCase();
  const exact = state.materials.find((item) => item.projectId === state.projectId && [item.id, item.name].some((candidate) => candidate?.toLowerCase() === query));
  state.selectedMaterialId = exact?.id ?? "";
}

function displayDateTime(value) {
  return value ? value.replace("T", " ") : "";
}

function createMaterialPurchaseRequest({ materialName, specification = "", requestedQuantity = 1, neededBy = "", taskId = "", source = "任务新增" }) {
  const request = {
    id: `mpr-${Date.now()}`,
    projectId: state.projectId,
    materialName: materialName.trim(),
    specification: specification.trim() || "待物料管理员确认规格",
    requestedQuantity: Number.parseInt(requestedQuantity, 10) || 1,
    neededBy: displayDateTime(neededBy) || "待确认",
    taskIds: taskId ? [taskId] : [],
    status: "待采购",
    source,
    owner: "物料管理员",
    createdBy: "任务管理员",
    linkedMaterialId: "",
    purchaseLink: "",
  };
  state.materialPurchaseRequests.unshift(request);
  return request;
}

function addPurchaseLinkToRequest(id) {
  const request = state.materialPurchaseRequests.find((item) => item.id === id);
  if (!request) return;
  const currentLink = purchaseLinkForRequest(request);
  const nextLink = window.prompt("输入该物料的购买链接", currentLink || "https://");
  if (nextLink === null) return;
  const normalizedLink = nextLink.trim();
  if (!normalizedLink) {
    log(`${request.materialName} 未填写购买链接。`);
    return;
  }
  request.purchaseLink = normalizedLink;
  const material = materialForPurchaseRequest(request);
  if (material) material.purchaseLink = normalizedLink;
  log(`${request.materialName} 已添加购买链接。`);
}

function markPurchaseRequestPurchased(id) {
  const request = state.materialPurchaseRequests.find((item) => item.id === id);
  if (!request) return;
  request.status = "已采购";
  request.purchasedAt = "刚刚";
  request.purchasedBy = currentRole().name;
  const material = materialForPurchaseRequest(request);
  if (material) {
    material.purchaseStatus = "已采购";
    if (request.purchaseLink && !material.purchaseLink) material.purchaseLink = request.purchaseLink;
  }
  log(`${request.materialName} 已标为已采购，待采购需求列表不再展示。`);
}

function inputCompositionKey(target) {
  if (!target?.dataset?.action) return "";
  return [target.dataset.action, target.dataset.field ?? "", target.dataset.id ?? ""].join(":");
}

function isTextEntryTarget(target) {
  if (!target?.matches?.("input, textarea")) return false;
  if (!target.dataset?.action) return false;
  const type = target.getAttribute("type") ?? "text";
  return !["checkbox", "date", "datetime-local", "file", "number", "radio", "range"].includes(type);
}

function isComposingDraftInput(event) {
  const key = inputCompositionKey(event.target);
  return Boolean(event.isComposing || (key && state.composingInputKey === key));
}

function restoreRenderedInput(selector, value) {
  const nextInput = app.querySelector(selector);
  if (!nextInput) return;
  try {
    nextInput.focus({ preventScroll: true });
  } catch {
    nextInput.focus();
  }
  if (!("setSelectionRange" in nextInput)) return;
  try {
    nextInput.setSelectionRange(value.length, value.length);
  } catch {
    // Some native input types expose setSelectionRange but reject it.
  }
}

function restoreMaterialInboundInput(field, value) {
  restoreRenderedInput(`[data-action="material-inbound-input"][data-field="${field}"]`, value);
}

function materialRawQuantity(material) {
  return material.availableQuantity ?? material.stockQuantity ?? 0;
}

function submitMaterialInbound() {
  const materialName = state.materialInboundDraft.materialName.trim();
  const inboundQuantity = Number.parseInt(state.materialInboundDraft.inboundQuantity, 10);
  if (!materialName) {
    log("请填写或选择物料名称。");
    return;
  }
  if (!Number.isFinite(inboundQuantity) || inboundQuantity <= 0) {
    log("入库数量必须大于 0。");
    return;
  }
  if (!state.materialInboundPhotos.length) {
    log("拍照入库至少需要 1 张照片。");
    return;
  }
  const materialKey = materialName.toLowerCase();
  let material = state.materials.find((item) => item.projectId === state.projectId && [item.id, item.name].some((candidate) => candidate?.toLowerCase() === materialKey));
  if (!material) {
    material = {
      id: `mat-${state.projectId}-${Date.now()}`,
      taskIds: [],
      projectId: state.projectId,
      name: materialName,
      specification: "待物料负责人维护",
      requiredQuantity: 1,
      availableQuantity: 0,
      stockQuantity: 0,
      reservedQuantity: 0,
      unit: "件",
      reusable: true,
      status: "idle",
      imageUrl: "",
      latestInboundAt: "",
      latestPhotoUrl: "",
      remark: "",
      reuseRule: "新建单品物料，后续可绑定到任务。",
      owner: "物料管理员",
    };
    state.materials.push(material);
  }
  const nextQuantity = materialRawQuantity(material) + inboundQuantity;
  material.availableQuantity = nextQuantity;
  material.stockQuantity = nextQuantity;
  material.latestInboundAt = "刚刚";
  material.latestPhotoUrl = state.materialInboundPhotos[0]?.name ?? "";
  material.imageUrl ||= material.latestPhotoUrl;
  material.status = material.status === "unavailable" ? "unavailable" : "idle";
  material.remark = state.materialInboundDraft.remark.trim() || material.remark;
  state.materialInboundRecords.unshift({
    id: `inbound-${Date.now()}`,
    projectId: material.projectId,
    materialId: material.id,
    materialName: material.name,
    inboundQuantity,
    photoUrls: state.materialInboundPhotos.map((file) => file.name),
    remark: state.materialInboundDraft.remark.trim(),
    submittedBy: "物料管理员",
    submittedAt: "刚刚",
  });
  const purchaseRequest = state.materialPurchaseRequests.find((request) => request.id === state.materialInboundDraft.purchaseRequestId);
  if (purchaseRequest) {
    purchaseRequest.status = "已采购";
    purchaseRequest.linkedMaterialId = material.id;
    purchaseRequest.taskIds.forEach((taskId) => {
      const task = tasks.find((item) => item.id === taskId);
      if (task) {
        task.materialMatchStatus = "已匹配";
        task.readinessReason = "物料已入库，等待可用性检查";
      }
      const hasLink = taskMaterialLinks.some((link) => link.taskId === taskId && link.materialId === material.id);
      if (!hasLink) {
        taskMaterialLinks.push({
          taskId,
          materialId: material.id,
          requiredQuantity: purchaseRequest.requestedQuantity,
          quantityPer100: 100,
          lossFactor: 1.1,
          reviewStatus: "approved",
          bindingVersion: 1,
          reviewReason: "待采购需求入库后由系统自动关联。",
        });
      }
    });
  }
  state.issues
    .filter((issue) => issue.relatedId === material.id && issue.status !== "已关闭")
    .forEach((issue) => {
      issue.status = "已关闭";
      issue.resolution = "物料已拍照入库，发布前检查已刷新。";
    });
  state.selectedMaterialId = material.id;
  syncReleaseReadinessForProject(material.projectId);
  resetMaterialInbound();
  log(`物料 ${material.name} 已入库 ${inboundQuantity}${material.unit ?? "件"}，发布前检查已自动刷新。`);
}

function toggleMaterialAvailability(id) {
  const material = state.materials.find((item) => item.id === id);
  if (!material) return;
  material.status = material.status === "unavailable" ? "idle" : "unavailable";
  syncReleaseReadinessForProject(material.projectId);
  log(`${material.name} 已${material.status === "unavailable" ? "标记为不可用" : "恢复可用"}。`);
}

function registerReleaseBlocker(order) {
  const projectMaterials = state.materials.filter((item) => item.projectId === order.projectId);
  const plan = schedulePlanById(order.planId) ?? activePlanForProject(order.projectId);
  const blockedRows = materialDemandForPlan(plan, projectMaterials, taskMaterialLinks)
    .filter((row) => (!order.taskIds?.length || row.allocations.some((allocation) => (
      order.taskIds.includes(allocation.taskId) || allocation.taskIds?.some((taskId) => order.taskIds.includes(taskId))
    )))
      && (row.shortageQuantity > 0 || materialRisk(row.material) === "blocked"));
  if (blockedRows.length) {
    const row = blockedRows[0];
    const material = row.material ?? { id: row.materialId, name: row.name, status: "unavailable", latestInboundAt: "" };
    createIssue("物料未就绪", material.id, "物料管理员", {
      summary: `${order.title} 因物料未就绪暂停发布`,
      evidence: `${material.name}：需求 ${row.requiredQuantity}${row.unit}，可用 ${row.availableQuantity}${row.unit}，状态 ${materialStatusLabel(material)}，最近入库 ${material.latestInboundAt || "待入库"}`,
      nextAction: "物料管理员补拍照入库、可用状态或待采购处理；系统刷新发布前检查后由任务管理员发布。",
    });
    return;
  }
  createIssue("运营登记", order.id, "任务管理员", {
    summary: `${order.title} 发布前检查未通过`,
    impact: "影响工单发布。",
    evidence: order.blocker || "发布条件未满足。",
    nextAction: "任务管理员确认阻塞原因，修正后重新发布。",
  });
}

function openTaskDispatchPanel() {
  state.moduleId = "task-intake";
  state.taskOpsTab = "dispatch";
}

function openRoleModule(roleId, moduleId) {
  if (!roles.some((role) => role.id === roleId)) return;
  state.roleId = roleId;
  state.moduleId = canAccessModule(moduleId, roleId) ? moduleId : defaultModuleForRole(roleId);
}

function dispatchAssignment(order, index, projectTaskCount) {
  return {
    team: order.target,
    assignee: currentProject().kind === "station" ? `工位 ${String(index + 1).padStart(2, "0")}` : `采集员 ${index + 1}`,
    device: currentProject().kind === "station" ? "工位双机位" : "移动端采集",
    targetQuota: Math.max(Math.round(order.plannedQuota / Math.max(projectTaskCount, 1)), 1),
  };
}

function tasksForWorkOrder(order) {
  const ids = order.taskIds?.length
    ? order.taskIds
    : tasks.filter((task) => task.projectId === order.projectId).slice(0, 4).map((task) => task.id);
  return ids.map((taskId) => taskById(taskId)).filter(Boolean);
}

function targetQuotaForOrderTask(order, taskId, fallbackCount) {
  return order.taskQuotas?.[taskId] ?? Math.max(Math.round(order.plannedQuota / Math.max(fallbackCount, 1)), 1);
}

function publishWorkOrder(id) {
  const order = state.workOrders.find((item) => item.id === id);
  if (!order) return;
  const projectMaterials = state.materials.filter((item) => item.projectId === order.projectId);
  if (!canReleaseWorkOrder(order, projectMaterials, taskMaterialLinks, state.schedulePlans)) {
    registerReleaseBlocker(order);
    log(`${order.title} 仍有前置条件未完成。`);
    return;
  }
  order.status = "已发布";
  openTaskDispatchPanel();
  log(`${order.title} 已发布；下一步在下发工单里生成派工任务。`);
}

function decideCandidate(id, decision) {
  const candidate = state.taskCandidates.find((item) => item.id === id);
  if (!candidate) return;
  if (decision === "approved" && candidate.validationErrors.length) {
    log(`${candidate.title} 还有校验错误，不能批准发布。`);
    return;
  }
  if (decision === "approved" && candidateDecision(candidate) === "不能做") {
    log(`${candidate.title} 未通过查重或项目 constraint，不能进入任务池。`);
    return;
  }
  candidate.status = decision;
  candidate.decision = decision;
  if (decision === "approved") {
    const existing = tasks.find((task) => task.externalTaskId === candidate.externalTaskId);
    if (!existing) {
      const newTask = {
        id: `task-${candidate.id.replace(/^cand-/, "")}`,
        externalTaskId: candidate.externalTaskId,
        projectId: candidate.projectId,
        title: candidate.title,
        sceneL1: candidate.sceneL1,
        sceneL2: candidate.sceneL2 || "待补充",
        action: candidate.action,
        requiredQuota: candidate.requiredQuota,
        status: "可排期",
        source: "导入",
        sourceCandidateId: candidate.id,
        importBatchId: candidate.batchId,
        constraintStatus: candidate.constraintStatus === "需人工审核" ? "通过" : candidate.constraintStatus,
        constraintScore: candidate.constraintScore,
        decisionBand: candidate.decisionBand === "需人工审核" ? "能做" : candidate.decisionBand,
        materialMatchStatus: candidate.materialMatchStatus,
        collectionReadiness: "不可采集",
        readinessReason: "等待物料可用性检查",
        assignedStation: "",
        scheduledDate: "",
      };
      refreshTaskReadiness(newTask, state.materials.filter((item) => item.projectId === candidate.projectId));
      tasks.unshift(newTask);
    }
    log(`候选任务已批准入池：${candidate.title}，下一步由任务管理员排期，不等于工单发布。`);
    return;
  }
  if (decision === "duplicate") log(`候选任务已标记重复：${candidate.title}`);
  if (decision === "needs_fix") log(`候选任务已退回修正：${candidate.title}`);
  if (decision === "rejected") log(`候选任务已拒绝：${candidate.title}`);
}

function simulateTaskImport(files) {
  const file = files?.[0];
  state.taskImportFileName = file?.name ?? "任务导入模板.xlsx";
  state.batchImportLogs = [];
  const batchId = `import-demo-${Date.now()}`;
  state.taskImportBatches.unshift({
    id: batchId,
    projectId: state.projectId,
    source: "Excel 批量导入",
    submittedBy: currentRole().name,
    receivedAt: "刚刚",
    total: 3,
    candidateCount: 3,
    duplicateCount: 1,
    errorCount: 1,
    status: "待审核",
  });
  log(`已读取 ${state.taskImportFileName}，系统已生成抽取预览。`);
}

function saveSingleTask() {
  const draft = state.singleTaskDraft;
  const materialSelections = singleTaskMaterialSelections(draft);
  const existingSelections = materialSelections.filter((selection) => selection.type === "existing");
  const newMaterialRequests = materialSelections.filter((selection) => selection.type === "new");
  state.singleTaskSubmitted = true;
  const errors = singleTaskErrors(draft);
  const requiredMissing = Object.values(errors).filter(Boolean);
  if (requiredMissing.length) {
    log(`单个任务录入缺少必填字段：${requiredMissing.join("、")}。`);
    return;
  }
  if (tasks.some((task) => task.id === draft.id.trim())) {
    log(`任务 ID 已存在：${draft.id.trim()}。`);
    return;
  }
  const targetEffectiveHours = Math.max(0.1, Number.parseFloat(draft.targetEffectiveHours));
  const newTask = {
    id: draft.id.trim(),
    externalTaskId: "",
    projectId: "vn-tabletop",
    title: draft.title.trim(),
    description: draft.description.trim(),
    sop: draft.sop.trim(),
    sceneL1: "家庭",
    sceneL2: "桌面",
    action: draft.description.trim(),
    requiredQuota: 100,
    targetEffectiveHours,
    status: "可排期",
    source: "内部录入",
    constraintStatus: "通过",
    constraintScore: 80,
    decisionBand: "能做",
    materialMatchStatus: newMaterialRequests.length ? "待采购物料" : "已匹配",
    collectionReadiness: "不可采集",
    readinessReason: newMaterialRequests.length
      ? `待采购物料：${newMaterialRequests.map((selection) => selection.name.trim()).join("、")}`
      : "等待物料可用性检查",
    assignedStation: "",
    scheduledDate: "",
  };
  existingSelections.forEach((selection) => {
    const requiredQuantity = Math.max(1, Number.parseInt(selection.quantity, 10) || 1);
    taskMaterialLinks.push({
      taskId: newTask.id,
      materialId: selection.materialId,
      requiredQuantity,
      quantityPer100: requiredQuantity,
      lossFactor: 1,
      reviewStatus: "approved",
      bindingVersion: 1,
      reviewReason: "任务新增时选择已有物料，系统自动生成关系。",
    });
  });
  if (existingSelections.length && !newMaterialRequests.length) {
    refreshTaskReadiness(newTask, state.materials.filter((material) => material.projectId === "vn-tabletop"));
  }
  newMaterialRequests.forEach((selection) => {
    createMaterialPurchaseRequest({
      materialName: selection.name,
      specification: selection.spec,
      requestedQuantity: selection.quantity,
      neededBy: selection.neededBy,
      taskId: newTask.id,
      source: "单个任务新增",
    });
  });
  tasks.unshift(newTask);
  resetSingleTaskDraft();
  state.taskManagementPage = "home";
  log(`已新增单个任务：${newTask.title}。`);
}

function confirmCandidateExtraction(id) {
  const candidate = state.taskCandidates.find((item) => item.id === id);
  if (!candidate) return;
  if (candidate.validationErrors.length || candidate.extractionStatus === "失败") {
    candidate.sceneL2 = candidate.sceneL2 || "桌面";
    candidate.requiredQuota = candidate.requiredQuota || 100;
    candidate.validationErrors = [];
    candidate.extractionStatus = "成功";
    candidate.requiredFieldStatus = "已补齐";
    candidate.constraintStatus = "需人工审核";
    candidate.constraintScore = Math.max(candidate.constraintScore ?? 0, 66);
    candidate.decisionBand = "需人工审核";
    candidate.status = "pending";
    candidate.decision = "";
    log(`已人工修正抽取字段：${candidate.title}，进入候选审核。`);
    return;
  }
  candidate.requiredFieldStatus = "已确认";
  log(`已确认抽取内容：${candidate.title}，等待人工审核。`);
}

function refreshTaskPoolReadiness() {
  const projectMaterials = state.materials.filter((item) => item.projectId === state.projectId);
  const projectTasks = tasks.filter((task) => task.projectId === state.projectId);
  projectTasks.forEach((task) => refreshTaskReadiness(task, projectMaterials));
  const readyCount = projectTasks.filter((task) => task.collectionReadiness === "可采集").length;
  log(`任务池状态已刷新：${readyCount}/${projectTasks.length} 个任务可采集。`);
}

function editTaskStatus(id) {
  const task = taskById(id);
  if (!task) return;
  state.editingTaskId = id;
  state.taskStatusDrafts[id] = task.status;
}

function saveTaskStatus(id) {
  const task = taskById(id);
  if (!task) return;
  const projectMaterials = state.materials.filter((item) => item.projectId === task.projectId);
  const check = refreshTaskReadiness(task, projectMaterials);
  const draftStatus = state.taskStatusDrafts[id] ?? task.status;
  task.status = check.readiness === "可采集" ? draftStatus : "待物料";
  state.editingTaskId = "";
  delete state.taskStatusDrafts[id];
  log(`${task.title} 已保存状态；${check.readiness === "可采集" ? "constraint 和物料检查通过。" : `保存后保持不可采集：${check.reason}`}`);
}

function batchScheduleReadyTasks() {
  const ctx = projectContext();
  const dates = scheduleDates(ctx);
  const stations = projectWorkstations();
  const readyTasks = ctx.projectTasks
    .filter((task) => taskReadinessCheck(task, ctx.projectMaterials).readiness === "可采集")
    .sort((a, b) => b.requiredQuota - a.requiredQuota || a.title.localeCompare(b.title, "zh-Hans-CN"));
  readyTasks.forEach((task, index) => {
    task.assignedStation = stations[index % stations.length];
    task.scheduledDate = dates[Math.floor(index / stations.length) % dates.length];
    task.status = "已排期";
  });
  log(`已批量排期 ${readyTasks.length} 个可采集任务；不可采集任务未进入工位日历。`);
}

function moveScheduledTask(id, move) {
  const task = taskById(id);
  if (!task) return;
  const ctx = projectContext();
  if (taskReadinessCheck(task, ctx.projectMaterials).readiness !== "可采集") {
    task.assignedStation = "";
    task.scheduledDate = "";
    log(`${task.title} 当前不可采集，已从工位日历移出。`);
    return;
  }
  const dates = scheduleDates(ctx);
  const stations = projectWorkstations();
  const stationIndex = Math.max(0, stations.indexOf(task.assignedStation));
  const dateIndex = Math.max(0, dates.indexOf(task.scheduledDate));
  if (move === "prev-day") task.scheduledDate = dates[Math.max(0, dateIndex - 1)];
  if (move === "next-day") task.scheduledDate = dates[Math.min(dates.length - 1, dateIndex + 1)];
  if (move === "prev-station") task.assignedStation = stations[Math.max(0, stationIndex - 1)];
  if (move === "next-station") task.assignedStation = stations[Math.min(stations.length - 1, stationIndex + 1)];
  log(`已调整排期：${task.title} -> ${task.assignedStation} / ${task.scheduledDate}`);
}

function nextScheduleAssignmentId(draft, taskId) {
  const serial = (draft.scheduleAssignments ?? []).filter((assignment) => assignment.taskId === taskId).length + 1;
  return `assign-${taskId}-${Date.now()}-${serial}`;
}

function updateScheduleBulkField(field, value) {
  const plan = schedulePlanById(state.editingScheduleId);
  if (!plan || !isVnSchedulePlan(plan)) return;
  const bulkDraft = ensureVnScheduleBulkDraft(plan);
  bulkDraft[field] = value;
  if (["query", "status", "material"].includes(field)) bulkDraft.page = 1;
}

function setListPage(list, page) {
  if (list === "task-pool") {
    state.taskPoolPage = clampListPage(page, taskPoolFilteredRows().length);
    const visibleRows = paginatedRows(taskPoolFilteredRows(), state.taskPoolPage).rows;
    state.selectedTaskPoolRowId = visibleRows[0]?.id ?? "";
    return;
  }
  if (list === "schedule-task-picker") {
    const plan = schedulePlanById(state.editingScheduleId);
    if (!plan) return;
    state.scheduleTaskPickerPage = clampListPage(page, filteredScheduleTaskPickerTasks(plan, projectContext().projectMaterials).length);
    return;
  }
  if (list === "schedule-bulk") {
    const plan = schedulePlanById(state.editingScheduleId);
    if (!plan || !isVnSchedulePlan(plan)) return;
    const bulkDraft = ensureVnScheduleBulkDraft(plan);
    bulkDraft.page = clampListPage(page, filteredVnScheduleBulkTasks(projectContext(), bulkDraft).length);
    return;
  }
  if (list === "batch-import") {
    state.batchImportPage = clampListPage(page, batchImportFilteredRows().length);
    const visibleRows = paginatedRows(batchImportFilteredRows(), state.batchImportPage).rows;
    state.selectedBatchImportRowId = visibleRows[0]?.id ?? "";
  }
}

function toggleBulkScheduleTask(taskId, checked) {
  const plan = schedulePlanById(state.editingScheduleId);
  if (!plan || !isVnSchedulePlan(plan)) return;
  const ctx = projectContext();
  const selectableTaskIds = new Set(vnScheduleBulkTaskPool(ctx).map((task) => task.id));
  if (checked && !selectableTaskIds.has(taskId)) return;
  const bulkDraft = ensureVnScheduleBulkDraft(plan);
  const selected = new Set(bulkDraft.selectedTaskIds ?? []);
  if (checked) selected.add(taskId);
  else selected.delete(taskId);
  bulkDraft.selectedTaskIds = [...selected];
}

function selectVisibleBulkScheduleTasks() {
  const plan = schedulePlanById(state.editingScheduleId);
  if (!plan || !isVnSchedulePlan(plan)) return;
  const ctx = projectContext();
  const bulkDraft = ensureVnScheduleBulkDraft(plan);
  const selected = new Set(bulkDraft.selectedTaskIds ?? []);
  paginatedRows(filteredVnScheduleBulkTasks(ctx, bulkDraft), bulkDraft.page).rows.forEach((task) => selected.add(task.id));
  bulkDraft.selectedTaskIds = [...selected];
}

function clearBulkScheduleTasks() {
  if (!state.scheduleBulkDraft) return;
  state.scheduleBulkDraft.selectedTaskIds = [];
}

function applyBulkScheduleToDraft() {
  const plan = schedulePlanById(state.editingScheduleId);
  const draft = state.scheduleDraft;
  if (!plan || !draft || draft.mode !== "vn-schedule") return;
  const ctx = projectContext();
  const bulkDraft = ensureVnScheduleBulkDraft(plan);
  const preview = bulkSchedulePreview(plan, ctx, bulkDraft);
  if (!preview.report.passed) {
    log(`批量排入检测未通过：${preview.report.blockers.map((item) => item.type).join("、")}。`);
    return;
  }
  const timestamp = Date.now();
  const newAssignments = preview.assignments.map((assignment, index) => normalizeScheduleAssignment({
    ...assignment,
    id: `bulk-assign-${timestamp}-${index + 1}-${assignment.taskId}`,
    order: (draft.scheduleAssignments ?? []).filter((item) => item.date === assignment.date && item.shift === assignment.shift && item.station === assignment.station).length + index + 1,
  }, index));
  state.scheduleDraft = {
    ...draft,
    scheduleAssignments: [...(draft.scheduleAssignments ?? []), ...newAssignments],
  };
  markScheduleDraftChanged();
  state.selectedScheduleAssignmentId = newAssignments[0]?.id ?? state.selectedScheduleAssignmentId;
  bulkDraft.selectedTaskIds = [];
  refreshScheduleDraftValidation();
  log(`已批量加入 ${newAssignments.length} 张任务卡，覆盖 ${preview.cellCount} 个日期-班次-工位格子。`);
}

function addTaskToSchedule(taskId, station = projectWorkstations()[0], date = scheduleDatesForPlan(state.scheduleDraft)[0], shift = "白班") {
  const draft = state.scheduleDraft;
  const task = taskById(taskId);
  if (!draft || draft.mode !== "vn-schedule" || !task) return;
  const check = taskReadinessCheck(task, projectContext().projectMaterials);
  if (check.readiness !== "可采集") {
    log(`${task.title} 当前不可排期：${check.reason}`);
    return;
  }
  const assignment = normalizeScheduleAssignment({
    id: nextScheduleAssignmentId(draft, taskId),
    taskId,
    date,
    shift,
    station,
    plannedEffectiveHours: defaultPlannedEffectiveHours(task),
    order: (draft.scheduleAssignments ?? []).filter((item) => item.date === date && item.shift === shift && item.station === station).length + 1,
  });
  draft.scheduleAssignments = [...(draft.scheduleAssignments ?? []), assignment];
  markScheduleDraftChanged();
  state.selectedScheduleAssignmentId = assignment.id;
  refreshScheduleDraftValidation();
  log(`已加入日历：${task.title} -> ${station} / ${date} / ${shift}`);
}

function dropVnScheduleAssignment(taskId, station, date, shift, assignmentId = "") {
  const draft = state.scheduleDraft;
  if (!draft || draft.mode !== "vn-schedule") return false;
  const existing = draft.scheduleAssignments.find((assignment) => assignment.id === assignmentId);
  if (existing) {
    Object.assign(existing, {
      station,
      date,
      shift,
      order: draft.scheduleAssignments.filter((item) => item.date === date && item.shift === shift && item.station === station).length + 1,
    });
    markScheduleDraftChanged();
    state.selectedScheduleAssignmentId = existing.id;
  } else {
    addTaskToSchedule(taskId, station, date, shift);
  }
  refreshScheduleDraftValidation();
  const task = taskById(taskId);
  log(`已拖拽排期：${task?.title ?? taskId} -> ${station} / ${date} / ${shift}`);
  return true;
}

function beginSchedulePointerDrag(event) {
  if (typeof event.button === "number" && event.button !== 0) return;
  if (schedulePointerDrag) return;
  const taskCard = event.target.closest('[data-schedule-task-id][draggable="true"]');
  if (!taskCard) return;
  schedulePointerDrag = {
    taskId: taskCard.dataset.scheduleTaskId,
    assignmentId: taskCard.dataset.scheduleAssignmentId || "",
    startX: event.clientX,
    startY: event.clientY,
    moved: false,
    card: taskCard,
  };
}

function updateSchedulePointerDrag(event) {
  if (!schedulePointerDrag) return;
  const distance = Math.hypot(event.clientX - schedulePointerDrag.startX, event.clientY - schedulePointerDrag.startY);
  if (distance < 8) return;
  schedulePointerDrag.moved = true;
  schedulePointerDrag.card?.classList.add("dragging-task");
  event.preventDefault();
}

function finishSchedulePointerDrag(event) {
  const drag = schedulePointerDrag;
  if (!drag) return;
  schedulePointerDrag = null;
  drag.card?.classList.remove("dragging-task");
  if (!drag.moved) return;
  const zone = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-schedule-drop="true"]');
  if (!zone || !drag.taskId) return;
  event.preventDefault();
  suppressScheduleDragClickUntil = Date.now() + 300;
  dropScheduledTask(drag.taskId, zone.dataset.station, zone.dataset.date, zone.dataset.shift, drag.assignmentId);
  if (state.opsScheduleEditDraft?.mode === "ops-schedule") renderPreservingMainScroll();
  else render();
}

function dropOpsScheduleAssignment(taskId, station, date, shift, assignmentId = "") {
  const draft = state.opsScheduleEditDraft;
  if (!draft || draft.mode !== "ops-schedule" || !assignmentId) return false;
  const assignment = draft.scheduleAssignments.find((item) => item.id === assignmentId);
  if (!assignment) return false;
  Object.assign(assignment, {
    station,
    date,
    shift,
    order: draft.scheduleAssignments.filter((item) => item.date === date && item.shift === shift && item.station === station).length + 1,
  });
  state.opsScheduleEditStation = station;
  state.selectedScheduleAssignmentId = assignment.id;
  state.opsScheduleAddDate = date;
  state.opsScheduleAddShift = shift;
  const task = taskById(taskId);
  log(`已生成单任务拖拽调整草稿：${task?.title ?? taskId} -> ${station} / ${date} / ${shift}`);
  return true;
}

function updateScheduleAssignmentHours(assignmentId, value) {
  const draft = state.scheduleDraft;
  const assignment = draft?.scheduleAssignments?.find((item) => item.id === assignmentId);
  if (!assignment) return;
  assignment.plannedEffectiveHours = Math.max(0.5, numericHours(value, assignment.plannedEffectiveHours));
  markScheduleDraftChanged();
  state.selectedScheduleAssignmentId = assignmentId;
  refreshScheduleDraftValidation();
}

function removeScheduleAssignmentFromDraft(assignmentId) {
  const draft = state.scheduleDraft;
  if (!draft || draft.mode !== "vn-schedule") return;
  const assignments = draft.scheduleAssignments ?? [];
  const index = assignments.findIndex((assignment) => assignment.id === assignmentId);
  if (index === -1) return;
  const [removed] = assignments.slice(index, index + 1);
  draft.scheduleAssignments = assignments.filter((assignment) => assignment.id !== assignmentId);
  markScheduleDraftChanged();
  const nextAssignment = draft.scheduleAssignments[index] ?? draft.scheduleAssignments[index - 1] ?? draft.scheduleAssignments[0];
  state.selectedScheduleAssignmentId = nextAssignment?.id ?? "";
  refreshScheduleDraftValidation();
  const task = taskById(removed.taskId);
  log(`${task?.title ?? removed.taskId} 已移出当前排期草稿。`);
}

function dropScheduledTask(id, station, date, shift = "", assignmentId = "") {
  if (shift && state.opsScheduleEditDraft?.mode === "ops-schedule") {
    dropOpsScheduleAssignment(id, station, date, shift, assignmentId);
    return;
  }
  if (shift && state.scheduleDraft?.mode === "vn-schedule") {
    dropVnScheduleAssignment(id, station, date, shift, assignmentId);
    return;
  }
  const task = taskById(id);
  if (!task) return;
  const ctx = projectContext();
  const check = taskReadinessCheck(task, ctx.projectMaterials);
  if (check.readiness !== "可采集") {
    task.assignedStation = "";
    task.scheduledDate = "";
    log(`${task.title} 当前不可采集，不能排入工位日历：${check.reason}`);
    return;
  }
  task.assignedStation = station;
  task.scheduledDate = date;
  task.status = "已排期";
  log(`已拖拽排期：${task.title} -> ${station} / ${date}`);
}

function releaseDispatches(orderId) {
  const order = state.workOrders.find((item) => item.id === orderId);
  if (!order) return;
  const projectMaterials = state.materials.filter((item) => item.projectId === order.projectId);
  if (!canReleaseWorkOrder(order, projectMaterials, taskMaterialLinks, state.schedulePlans)) {
    registerReleaseBlocker(order);
    log(`${order.title} 前置条件未完成，派工任务暂不生成。`);
    return;
  }
  const projectTasks = tasksForWorkOrder(order);
  let generated = 0;
  let activated = 0;
  let skipped = 0;
  projectTasks.forEach((task, index) => {
    const assignment = dispatchAssignment(order, index, projectTasks.length);
    assignment.targetQuota = targetQuotaForOrderTask(order, task.id, projectTasks.length);
    const existing = state.taskDispatches.find((dispatch) => dispatch.workOrderId === orderId && dispatch.taskId === task.id);
    if (existing) {
      if (["待生成", "异常", "已过期"].includes(existing.status)) {
        Object.assign(existing, assignment, {
          status: "待领取",
          completedQuota: existing.status === "异常" ? existing.completedQuota : 0,
        });
        task.status = "采集中";
        activated += 1;
        return;
      }
      skipped += 1;
      return;
    }
    state.taskDispatches.unshift({
      id: `dispatch-local-${Date.now()}-${index}`,
      projectId: order.projectId,
      workOrderId: order.id,
      taskId: task.id,
      team: assignment.team,
      assignee: assignment.assignee,
      device: assignment.device,
      status: "待领取",
      taskInstanceId: "",
      completedQuota: 0,
      targetQuota: assignment.targetQuota,
      issueId: "",
    });
    task.status = "采集中";
    generated += 1;
  });
  order.status = "已下发";
  openTaskDispatchPanel();
  log(`已生成派工任务：新增 ${generated} 条，激活 ${activated} 条，跳过 ${skipped} 条；已交接给运营组长，可用“进入现场执行”查看。`);
}

function setProjectWeekFast(projectId = state.projectId) {
  if (!state.fastWeekProjects.includes(projectId)) state.fastWeekProjects.push(projectId);
  state.workOrders
    .filter((order) => order.projectId === projectId && ["采集中", "已下发", "已发布"].includes(order.status))
    .forEach((order) => {
      order.completedQuota = order.plannedQuota;
    });
  log("已标记本周执行进度快，可从下周候补里提前提单。");
}

function advanceNextWeekTask(taskId, planId) {
  const task = taskById(taskId);
  const plan = schedulePlanById(planId);
  if (!task || !plan) return;
  if (!isProjectFastEnough(plan.projectId)) {
    log("本周进度尚未确认提前完成，先标记本周已提前完成。");
    return;
  }
  const candidatePlan = {
    ...plan,
    taskItems: [...(plan.taskItems ?? []), defaultScheduleTaskItem(task)],
  };
  const projectMaterials = state.materials.filter((item) => item.projectId === plan.projectId);
  if (!taskMaterialReady(task.id, candidatePlan, projectMaterials, taskMaterialLinks)) {
    log(`${task.title} 物料未齐套，暂不能提到本周。`);
    return;
  }
  if (!(plan.taskItems ?? []).some((item) => item.taskId === task.id)) {
    const item = defaultScheduleTaskItem(task);
    item.status = "已提入本周";
    plan.taskItems = [...(plan.taskItems ?? []), item];
    plan.plannedQuota += item.weeklyQuota;
    plan.plannedHours += item.plannedHours;
  }
  task.status = "已提入本周";
  const orderId = `wo-advance-${task.id}`;
  if (!state.workOrders.some((order) => order.id === orderId)) {
    state.workOrders.unshift({
      id: orderId,
      code: `WO-ADV-${Date.now().toString().slice(-6)}`,
      projectId: plan.projectId,
      title: `追加：${task.title}`,
      target: plan.executor,
      plannedQuota: task.requiredQuota,
      completedQuota: 0,
      plannedHours: estimatePlanItemHours(task.requiredQuota),
      status: "待发布",
      blocker: "",
      planId: plan.id,
      taskIds: [task.id],
      taskQuotas: { [task.id]: task.requiredQuota },
    });
  }
  syncReleaseReadinessForProject(plan.projectId);
  log(`已把 ${task.title} 提到本周，并生成追加工单。`);
}

function bulkDispatchAction(kind) {
  const projectId = state.projectId;
  let changed = 0;
  state.taskDispatches
    .filter((dispatch) => dispatch.projectId === projectId)
    .forEach((dispatch, index) => {
      if (kind === "requeue" && dispatch.status === "异常") {
        dispatch.status = "待领取";
        dispatch.assignee = "待重新分配";
        changed += 1;
      }
      if (kind === "cancel" && ["待生成", "待领取"].includes(dispatch.status)) {
        dispatch.status = "已取消";
        changed += 1;
      }
      if (kind === "reassign" && dispatch.status !== "已取消") {
        dispatch.assignee = `重派人员 ${index + 1}`;
        changed += 1;
      }
      if (kind === "expire" && ["待生成", "待领取", "执行中"].includes(dispatch.status)) {
        dispatch.status = "已过期";
        changed += 1;
      }
    });
  log(`批量派工任务：${bulkDispatchActionLabel(kind)}，已处理 ${changed} 条。`);
}

function bulkDispatchActionLabel(kind) {
  return {
    requeue: "异常任务已重新进入待领取",
    cancel: "待生成任务已取消",
    reassign: "任务已重新分配",
    expire: "超时任务已标记过期",
  }[kind] ?? "已更新";
}

function confirmWorkOrder(id) {
  const order = state.workOrders.find((item) => item.id === id);
  if (!order) return;
  const activeDispatches = dispatchesForOrder(id).filter((dispatch) => !["待生成", "已取消", "已过期"].includes(dispatch.status));
  order.status = "采集中";
  state.moduleId = "execution";
  log(`运营组长已接收工单：${order.title}；当前可领取派工任务 ${activeDispatches.length} 条。`);
}

function logOpsScheduleAdjustment(kind, assignmentId) {
  const plan = schedulePlanById(state.opsScheduleEditPlanId) ?? primarySchedulePlan(projectContext());
  const draft = state.opsScheduleEditDraft?.id === plan?.id ? state.opsScheduleEditDraft : null;
  const originalAssignment = scheduleAssignmentsForPlan(plan).find((item) => item.id === assignmentId);
  const draftAssignment = draft?.scheduleAssignments?.find((item) => item.id === assignmentId) ?? originalAssignment;
  const actionText = { "task-edit": "任务内容编辑", move: "调整排期", add: "增加单个任务", remove: "移除排期" }[kind] ?? "单任务调整";
  if (kind === "task-edit") {
    const task = taskById(draftAssignment?.taskId);
    const editDraft = state.opsScheduleTaskEditDraft?.assignmentId === assignmentId
      ? state.opsScheduleTaskEditDraft
      : opsScheduleTaskEditDraftFromSelection(draftAssignment, task);
    if (!task || !editDraft) {
      log("请先选择要申请编辑的任务。");
      return;
    }
    const changes = opsScheduleTaskEditChanges(editDraft);
    const materialChanged = opsScheduleMaterialChanged(editDraft);
    const videoFiles = editDraft.videoFiles ?? [];
    const changeText = changes.length ? changes.join("；") : "字段未发生明显变化，需任务管理员确认口径。";
    const issue = createIssue("运营登记", task.id, "任务管理员", {
      source: "运营组长排期工作台",
      type: "运营登记",
      reporter: "运营组长",
      assignee: "任务管理员",
      cc: materialChanged ? ["物料管理员"] : [],
      summary: `任务内容编辑待确认：${editDraft.originalTitle || task.title}`,
      description: `${editDraft.reason || "运营组长申请修改任务内容，需要任务管理员审核后写回任务台账。"}\n变更内容：${changeText}`,
      impact: changeText,
      evidence: videoFiles.length
        ? `任务操作视频：${videoFiles.map((file) => file.name).join("、")}`
        : "未上传新视频；按文字变更说明处理。",
      attachments: videoFiles,
      nextAction: materialChanged
        ? "任务管理员审核任务名称、描述、SOP 和视频；物料管理员同步确认物料清单、库存、入库或替代规则。"
        : "任务管理员审核任务名称、描述、SOP 和视频，确认后更新任务台账。",
    });
    state.selectedBoardIssueId = issue.id;
    state.selectedSubmittedIssueId = issue.id;
    log(`已提交任务内容编辑申请：${editDraft.originalTitle || task.title}，等待任务管理员确认。${materialChanged ? " 已 CC 物料管理员。" : ""}`);
    return;
  }
  if (kind === "add") {
    const task = taskById(state.opsScheduleAddTaskId);
    if (!task) {
      log("请先选择要申请增加的任务。");
      return;
    }
    const issue = createIssue("运营登记", task.id, "任务管理员", {
      source: "运营组长排期工作台",
      reporter: "运营组长",
      assignee: "任务管理员",
      summary: `增加单个任务待确认：${task.title}`,
      impact: `建议排入 ${state.opsScheduleAddDate || plan?.startDate} ${state.opsScheduleAddShift} ${state.opsScheduleEditStation || "待定工位"}`,
      evidence: `运营组长从已发布排期申请新增单任务；当前进度 ${formatHours(taskCurrentEffectiveHours(task))}h / ${formatHours(taskTargetEffectiveHours(task))}h。`,
      nextAction: "任务管理员确认任务是否可加入当前发布排期，并检查物料、目标时长和工位负载。",
    });
    state.selectedBoardIssueId = issue.id;
    state.selectedSubmittedIssueId = issue.id;
    log(`已提交增加单个任务申请：${task.title}，等待任务管理员确认。`);
    return;
  }
  if (!draftAssignment) {
    log(`已记录${actionText}意向；请选择具体任务卡后提交调整原因。`);
    return;
  }
  const task = taskById(draftAssignment.taskId);
  const materials = scheduleTaskMaterialNames(draftAssignment.taskId, projectContext().projectMaterials);
  const originalText = originalAssignment
    ? `${originalAssignment.date} ${originalAssignment.shift} ${originalAssignment.station}`
    : "原排期未找到";
  const proposedText = `${draftAssignment.date} ${draftAssignment.shift} ${draftAssignment.station}`;
  const issue = createIssue("运营登记", draftAssignment.taskId, "任务管理员", {
    source: "运营组长排期工作台",
    reporter: "运营组长",
    assignee: "任务管理员",
    summary: `${actionText}待确认：${task?.title ?? draftAssignment.taskId}`,
    impact: kind === "move"
      ? `原排期 ${originalText}；拟调整 ${proposedText}；影响物料：${materials}`
      : `拟从 ${originalText} 移出；影响物料：${materials}`,
    evidence: state.stationExecutionNotes[draftAssignment.id] || "运营组长从已发布排期发起单任务调整申请，需要检查物料补发、退回、换料或目标时长影响。",
    nextAction: kind === "move"
      ? "任务管理员确认拖拽调整是否生效；如影响物料，物料管理员按工位/班次补发或回收。"
      : "任务管理员确认是否从已发布排期移出，并同步处理工位物料和采集目标。",
  });
  state.selectedBoardIssueId = issue.id;
  state.selectedSubmittedIssueId = issue.id;
  log(`已提交${actionText}申请：${task?.title ?? draftAssignment.taskId}，等待任务管理员确认。`);
}

function confirmDispatchMaterial(dispatchId) {
  const dispatch = dispatchById(dispatchId);
  if (!dispatch) return;
  state.materialReceiptStatus[materialReceiptKey(dispatch)] = "工位已接收";
  state.selectedExecutionDispatchId = dispatch.id;
  log(`${dispatch.assignee} 已确认物料接收。`);
}

function requestDispatchReplenishment(dispatchId) {
  const dispatch = dispatchById(dispatchId);
  if (!dispatch) return;
  const task = taskById(dispatch.taskId);
  state.materialReceiptStatus[materialReceiptKey(dispatch)] = "缺料";
  state.selectedExecutionDispatchId = dispatch.id;
  createIssue("物料问题", dispatch.taskId, "物料管理员", {
    summary: `${dispatch.assignee} 发起补料请求：${task?.title ?? dispatch.taskId}`,
    impact: `${dispatch.team} · ${dispatch.assignee} 当前采集可能暂停。`,
    evidence: `${scheduleTaskMaterialNames(dispatch.taskId, projectContext().projectMaterials)}；${state.stationExecutionNotes[dispatch.id] || "现场反馈缺件、规格不符或物料损坏。"}`,
    nextAction: "物料管理员按日期、班次、工位补发、换料或确认替代物料。",
  });
  log(`${dispatch.assignee} 已发起补料请求。`);
}

function openStationExceptionConfirm(key) {
  if (!key) return;
  state.stationExceptionConfirm = { key };
}

function confirmStationException(key = state.stationExceptionConfirm?.key) {
  if (!key) return;
  const ctx = projectContext();
  const summary = executionStationSummaryByKey(ctx, key);
  if (!summary) return;
  const taskNames = summary.assignments.slice(0, 4).map((assignment) => taskTitle(assignment.taskId)).join("、") || "当前班次无任务";
  const issue = createIssue("现场问题", key, "运营组长", {
    summary: `${summary.station} 标记工位异常`,
    impact: `${summary.date} ${summary.shift} 当前班次任务可能暂停。`,
    evidence: `当前班次任务：${taskNames}；${state.stationExecutionNotes[key] || "运营组长现场确认异常。"}`,
    nextAction: "运营组长先排查设备、场景和物料；仍影响产出时转任务管理员决策。",
  });
  state.stationExceptionRecords[key] = {
    issueId: issue.id,
    station: summary.station,
    date: summary.date,
    shift: summary.shift,
    at: "刚刚",
  };
  state.stationExceptionConfirm = null;
  log(`${summary.station} 已标记异常。`);
}

function toggleStationReplenishment(key) {
  const ctx = projectContext();
  const summary = executionStationSummaryByKey(ctx, key);
  if (!summary) return;
  state.stationReplenishmentDraft = state.stationReplenishmentDraft.key === key
    ? defaultStationReplenishmentDraft()
    : defaultStationReplenishmentDraft(summary);
}

function selectStationReplenishmentMaterial(materialId) {
  const material = state.materials.find((item) => item.id === materialId);
  if (!material) return;
  const selections = stationReplenishmentSelections();
  if (!selections.some((selection) => selection.type === "existing" && selection.materialId === material.id)) {
    selections.push({
      key: `station-existing-${material.id}`,
      type: "existing",
      materialId: material.id,
      quantity: "1",
    });
  }
  state.stationReplenishmentDraft.query = "";
}

function selectNewStationReplenishmentMaterial(name) {
  const materialName = (name || state.stationReplenishmentDraft.query).trim();
  if (!materialName) return;
  stationReplenishmentSelections().push({
    key: `station-new-${Date.now()}-${stationReplenishmentSelections().length}`,
    type: "new",
    name: materialName,
    quantity: "1",
    neededBy: "2026-05-23T10:00",
    spec: "",
  });
  state.stationReplenishmentDraft.query = "";
}

function removeStationReplenishmentSelection(key) {
  state.stationReplenishmentDraft.materialSelections = stationReplenishmentSelections().filter((selection) => selection.key !== key);
}

function submitStationReplenishment() {
  const draft = state.stationReplenishmentDraft;
  draft.submitted = true;
  const errors = stationReplenishmentErrors(draft);
  const requiredMissing = Object.values(errors).filter(Boolean);
  if (requiredMissing.length) {
    log(`补料申请缺少必填字段：${requiredMissing.join("、")}。`);
    return;
  }
  const ctx = projectContext();
  const summary = executionStationSummaryByKey(ctx, draft.key);
  if (!summary) return;
  const selections = stationReplenishmentSelections(draft);
  const existingSelections = selections.filter((selection) => selection.type === "existing");
  const newSelections = selections.filter((selection) => selection.type === "new");
  const firstTaskId = summary.assignments[0]?.taskId ?? "";
  newSelections.forEach((selection) => {
    createMaterialPurchaseRequest({
      materialName: selection.name,
      specification: selection.spec,
      requestedQuantity: selection.quantity,
      neededBy: selection.neededBy,
      taskId: firstTaskId,
      source: "现场执行补料",
    });
  });
  const materialNames = selections.map((selection) => {
    if (selection.type === "new") return selection.name;
    return ctx.projectMaterials.find((material) => material.id === selection.materialId)?.name ?? selection.materialId;
  });
  const issue = createIssue("物料问题", draft.key, "物料管理员", {
    summary: `${summary.station} 提交补料申请：${materialNames.join("、")}`,
    impact: `${summary.date} ${summary.shift} 当前班次任务可能受影响。`,
    evidence: `${existingSelections.length ? `已有物料：${existingSelections.map((selection) => `${selection.materialId} x${selection.quantity}`).join("、")}` : ""}${newSelections.length ? ` 新物料：${newSelections.map((selection) => `${selection.name} x${selection.quantity}`).join("、")}` : ""}；${draft.note || "现场反馈缺件、规格不符或物料损坏。"}`,
    nextAction: "物料管理员确认库存、采购或替代物料；到位后刷新工位物料状态。",
  });
  state.stationReplenishmentRecords[draft.key] = {
    issueId: issue.id,
    station: summary.station,
    date: summary.date,
    shift: summary.shift,
    materialNames,
    at: "刚刚",
  };
  state.stationReplenishmentDraft = defaultStationReplenishmentDraft();
  log(`${summary.station} 已提交补料申请。`);
}

function openExecutionStationScheduleEditor(key) {
  const ctx = projectContext();
  const summary = executionStationSummaryByKey(ctx, key);
  if (!summary?.plan || !summary.assignments.length) return;
  const targetAssignment = summary.nextAssignment ?? summary.assignments[0];
  state.selectedScheduleAssignmentId = targetAssignment.id;
  state.opsScheduleEditStation = summary.station;
  state.opsScheduleAddDate = summary.date;
  state.opsScheduleAddShift = summary.shift;
  state.opsScheduleRequestTab = "reschedule";
  openOpsScheduleEditor(summary.plan.id);
  state.selectedScheduleAssignmentId = targetAssignment.id;
  state.opsScheduleEditStation = summary.station;
  state.opsScheduleAddDate = summary.date;
  state.opsScheduleAddShift = summary.shift;
  state.opsScheduleRequestTab = "reschedule";
  state.moduleId = "schedule-dispatch";
  log(`已跳转到已发布排期：${summary.station} / ${summary.date} / ${summary.shift}`);
}

function startDispatchExecution(dispatchId) {
  const dispatch = dispatchById(dispatchId);
  if (!dispatch || dispatch.status === "已提交") return;
  dispatch.status = "执行中";
  const task = taskById(dispatch.taskId);
  if (task) task.status = "采集中";
  state.selectedExecutionDispatchId = dispatch.id;
  log(`${dispatch.assignee} 已开始采集：${task?.title ?? dispatch.taskId}`);
}

function completeDispatchExecution(dispatchId) {
  const dispatch = dispatchById(dispatchId);
  if (!dispatch) return;
  dispatch.status = "已提交";
  dispatch.completedQuota = dispatch.targetQuota;
  const task = taskById(dispatch.taskId);
  if (task) task.status = "质检审核中";
  state.selectedExecutionDispatchId = dispatch.id;
  log(`${dispatch.assignee} 已完成并回流：${task?.title ?? dispatch.taskId}`);
}

function claimCollectionTask(taskId, title, dispatchId = "") {
  const key = collectionActionKey(taskId, dispatchId);
  if (!state.claimedCollectionTasks.includes(key)) state.claimedCollectionTasks.push(key);
  const dispatch = dispatchById(dispatchId);
  if (dispatch && ["待领取", "异常"].includes(dispatch.status)) dispatch.status = "执行中";
  log(`已领取采集任务：${title}`);
}

function configureCollectionTask(taskId, title, dispatchId = "") {
  const key = collectionActionKey(taskId, dispatchId);
  if (!state.configuredCollectionTasks.includes(key)) state.configuredCollectionTasks.push(key);
  log(`已保存采集配置：${title}`);
}

function startCollectionTask(taskId, title, dispatchId = "") {
  const key = collectionActionKey(taskId, dispatchId);
  if (!state.configuredCollectionTasks.includes(key)) {
    log(`${title} 还没有完成采集配置。`);
    return;
  }
  if (!state.startedCollectionTasks.includes(key)) state.startedCollectionTasks.push(key);
  const dispatch = dispatchById(dispatchId);
  if (dispatch && dispatch.status === "待领取") dispatch.status = "执行中";
  log(`已进入采集任务：${title}`);
}

function submitExternalBatch() {
  const task = byProject(tasks)[0];
  const submission = {
    id: `sub-local-${Date.now()}`,
    projectId: state.projectId,
    taskId: task?.id ?? "task-local",
    batchId: `external-${Date.now()}`,
    submitter: currentRole().name,
    method: "百度网盘",
    link: "https://pan.baidu.com/s/demo-batch",
    accessCode: "8888",
    expectedHours: 3,
    fileCount: 8,
    status: "质检中",
  };
  state.submissions.unshift(submission);
  enqueueSubmissionReview(submission, "外部链接待抽样");
  state.moduleId = "submissions";
  log(`已登记外部交付：${submissionBatchLabel(submission)}；运营组长视角保留在数据提交，质检审核员会在标注与质检处理。`);
}

function enqueueSubmissionReview(submission, decision = "待抽样") {
  if (state.reviews.some((review) => review.submissionId === submission.id)) return;
  state.reviews.unshift({
    id: `review-local-${Date.now()}-${state.reviews.length}`,
    submissionId: submission.id,
    taskId: submission.taskId,
    status: "审核中",
    reviewer: "质检员李",
    decision,
    reason: "",
  });
}

function markTaskDispatchesSubmitted(taskId) {
  const changedDispatches = state.taskDispatches.filter((dispatch) =>
    dispatch.projectId === state.projectId
    && dispatch.taskId === taskId
    && ["待领取", "执行中", "异常"].includes(dispatch.status)
  );
  changedDispatches.forEach((dispatch) => {
    dispatch.status = "已提交";
    dispatch.completedQuota = dispatch.targetQuota;
  });
  const changedOrderIds = new Set(changedDispatches.map((dispatch) => dispatch.workOrderId));
  changedOrderIds.forEach((orderId) => {
    const order = state.workOrders.find((item) => item.id === orderId);
    if (!order) return;
    const completed = dispatchesForOrder(order.id).reduce((sum, item) => sum + item.completedQuota, 0);
    order.completedQuota = Math.min(order.plannedQuota, completed);
  });
}

function submitTaskVideoBatch(taskId) {
  const task = tasks.find((item) => item.id === taskId && item.projectId === state.projectId);
  if (!task) return;
  const key = submissionUploadKey(taskId);
  const files = state.submissionFiles[key] ?? [];
  if (!files.length) {
    log(`${task.title} 还没有可提交的视频文件。`);
    return;
  }
  const submission = {
    id: `sub-video-${Date.now()}`,
    projectId: state.projectId,
    taskId: task.id,
    batchId: `video-${Date.now()}`,
    submitter: currentRole().name,
    method: "本地视频拖拽",
    link: "",
    accessCode: "",
    expectedHours: Math.max(1, Math.round(files.length * (currentProject().kind === "field" ? 0.5 : 0.25))),
    fileCount: files.length,
    status: "质检中",
  };
  state.submissions.unshift(submission);
  enqueueSubmissionReview(submission, "视频批次待抽样");
  markTaskDispatchesSubmitted(task.id);
  task.status = "质检审核中";
  delete state.submissionFiles[key];
  state.moduleId = "submissions";
  log(`${task.title} 已按项目-任务提交 ${submission.fileCount} 个视频，批次进入质检。`);
}

function submitCollection(taskId = byProject(tasks)[0]?.id, dispatchId = "") {
  const dispatch = dispatchById(dispatchId);
  const task = tasks.find((item) => item.id === (dispatch?.taskId ?? taskId));
  const key = collectionActionKey(task?.id ?? taskId, dispatchId);
  if (!state.configuredCollectionTasks.includes(key)) {
    log(`${task?.title ?? "采集任务"} 还没有完成采集配置，不能提交。`);
    return;
  }
  if (!state.startedCollectionTasks.includes(key) && dispatch?.status !== "执行中") {
    log(`${task?.title ?? "采集任务"} 还没有开始采集，不能直接提交。`);
    return;
  }
  const submission = {
    id: `sub-collector-${Date.now()}`,
    projectId: state.projectId,
    taskId: task?.id ?? taskId ?? "task-local",
    batchId: `collect-${Date.now()}`,
    submitter: "采集员",
    method: "移动端上传",
    link: "",
    accessCode: "",
    expectedHours: 1,
    fileCount: 1,
    status: "质检中",
  };
  state.submissions.unshift(submission);
  enqueueSubmissionReview(submission, "采集批次待抽样");
  if (dispatch) {
    dispatch.status = "已提交";
    dispatch.completedQuota = dispatch.targetQuota;
    const order = state.workOrders.find((item) => item.id === dispatch.workOrderId);
    if (order) {
      const completed = dispatchesForOrder(order.id).reduce((sum, item) => sum + item.completedQuota, 0);
      order.completedQuota = Math.min(order.plannedQuota, completed);
    }
  }
  state.moduleId = "submissions";
  log(`已提交采集批次：${submissionBatchLabel(submission)}；质检审核员会在标注与质检处理。`);
}

function approveSubmission(id) {
  const submission = state.submissions.find((item) => item.id === id);
  if (!submission) return;
  submission.status = "通过";
  state.reviews
    .filter((review) => review.submissionId === id)
    .forEach((review) => {
      review.status = "通过";
      review.decision = "通过";
    });
  log(`提交批次已通过：${submissionBatchLabel(submission)}。`);
}

function submitAnnotation(id) {
  const job = state.annotationJobs.find((item) => item.id === id);
  if (!job) return;
  job.status = "已提交";
  log(`标注任务 ${job.title} 已提交审核；当前仍保持 ${currentRole().name} 视角。`);
}

function returnAnnotation(id) {
  const job = state.annotationJobs.find((item) => item.id === id);
  if (!job) return;
  job.status = "退回";
  state.moduleId = "issues";
  createIssue("标注退回", id, "任务管理员");
}

function retryUploadVerify(id) {
  const submission = state.submissions.find((item) => item.id === id);
  if (!submission) return;
  submission.status = "质检中";
  let review = state.reviews.find((item) => item.submissionId === id);
  if (!review) {
    review = {
      id: `review-local-${Date.now()}`,
      submissionId: submission.id,
      taskId: submission.taskId,
      status: "审核中",
      reviewer: "质检员李",
      decision: "重新校验入队",
      reason: "",
    };
    state.reviews.unshift(review);
  } else {
    review.status = "审核中";
    review.decision = "重新校验入队";
    review.reason = "";
  }
  log(`上传批次已重新校验，等待质检：${submissionBatchLabel(submission)}。`);
}

function approveReview(id) {
  const review = state.reviews.find((item) => item.id === id);
  if (!review) return;
  review.status = "通过";
  review.decision = "通过";
  review.reason = "";
  const submission = state.submissions.find((item) => item.id === review.submissionId);
  if (submission) submission.status = "通过";
  log(`质检审核已通过：${reviewRecordLabel(review)}`);
}

function rejectReview(id) {
  const review = state.reviews.find((item) => item.id === id);
  if (!review) return;
  const reason = (state.reviewRejectDrafts[id] ?? review.reason ?? "").trim();
  if (!reason) {
    log(`驳回前必须填写原因：${reviewRecordLabel(review)}`);
    return;
  }
  review.status = "驳回";
  review.decision = "需补采/返工";
  review.reason = reason;
  const submission = state.submissions.find((item) => item.id === review.submissionId);
  if (submission) submission.status = "质检不通过";
  state.moduleId = "task-intake";
  state.taskOpsTab = "exceptions";
  createIssue("质检驳回", id, "任务管理员", {
    summary: `${submission ? submissionBatchLabel(submission) : reviewRecordLabel(review)}质检驳回需处理`,
    evidence: review.reason,
    nextAction: "任务管理员判断补采、返工或补链；处理完成后重开审核。",
  });
}

function reopenReview(id) {
  const review = state.reviews.find((item) => item.id === id);
  if (!review) return;
  review.status = "待处理";
  review.decision = "重开审核";
  review.reason = "运营确认需要重新审核，已回到待处理。";
  const submission = state.submissions.find((item) => item.id === review.submissionId);
  if (submission) submission.status = "质检中";
  log(`质检已重开，重新进入待处理：${reviewRecordLabel(review)}`);
}

function updateScheduleTaskSelection(taskId, selected) {
  if (!state.scheduleDraft) return;
  const exists = state.scheduleDraft.taskItems.some((item) => item.taskId === taskId);
  if (selected && !exists) {
    const task = taskById(taskId);
    if (task) state.scheduleDraft.taskItems.push(defaultScheduleTaskItem(task));
  }
  if (!selected) {
    state.scheduleDraft.taskItems = state.scheduleDraft.taskItems.filter((item) => item.taskId !== taskId);
  }
  markScheduleDraftChanged();
}

function updateScheduleTaskQuota(taskId, value) {
  const item = state.scheduleDraft?.taskItems.find((entry) => entry.taskId === taskId);
  if (!item) return;
  item.weeklyQuota = parseScheduleQuota(value) || item.weeklyQuota;
  item.plannedHours = estimatePlanItemHours(item.weeklyQuota);
  markScheduleDraftChanged();
}

function updateScheduleTaskPriority(taskId, value) {
  const item = state.scheduleDraft?.taskItems.find((entry) => entry.taskId === taskId);
  if (item) {
    item.priority = value;
    markScheduleDraftChanged();
  }
}

window.addEventListener("beforeunload", (event) => {
  if (!singleTaskDraftHasContent()) return;
  event.preventDefault();
  event.returnValue = SINGLE_TASK_DRAFT_LEAVE_MESSAGE;
});

app.addEventListener("change", (event) => {
  const target = event.target;
  if (target?.dataset?.action === "submission-video-input") {
    handleSubmissionVideoFiles(target.dataset.taskId, target.files);
    target.value = "";
    render();
    return;
  }
  if (target?.dataset?.action === "task-edit-video-input") {
    handleTaskEditVideoFiles(target.dataset.rowId, target.files);
    target.value = "";
    render();
    return;
  }
  if (target?.dataset?.action === "ops-task-edit-video-input") {
    handleOpsTaskEditVideoFiles(target.files);
    target.value = "";
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "material-inbound-photo-input") {
    handleMaterialInboundFiles(target.files);
    target.value = "";
    render();
    return;
  }
  if (target?.dataset?.action === "task-import-input") {
    simulateTaskImport(target.files);
    target.value = "";
    render();
    return;
  }
  if (target?.dataset?.action === "issue-draft-input") {
    if (target.dataset.field === "type") {
      const previous = state.issueDraft;
      state.issueDraft = {
        ...issueDraftFromTemplate(target.value),
        relatedId: previous.relatedId,
        summary: previous.summary,
        impact: previous.impact,
        reporter: previous.reporter,
        assignee: previous.assignee,
        cc: previous.cc,
        attachments: previous.attachments,
      };
      render();
      return;
    }
    state.issueDraft[target.dataset.field] = target.value;
    return;
  }
  if (target?.dataset?.action === "issue-draft-attachment-input") {
    handleIssueDraftFiles(target.files);
    target.value = "";
    render();
    return;
  }
  if (target?.dataset?.action === "schedule-draft-input") {
    if (state.scheduleDraft) {
      state.scheduleDraft[target.dataset.field] = target.value;
      markScheduleDraftChanged();
    }
    return;
  }
  if (target?.dataset?.action === "schedule-bulk-input") {
    updateScheduleBulkField(target.dataset.field, target.value);
    render();
    return;
  }
  if (target?.dataset?.action === "schedule-calendar-filter") {
    updateScheduleCalendarFilter(target.dataset.kind, target.value, target.checked);
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "material-station-date") {
    state.materialStationDate = target.value;
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "material-station-view") {
    state.materialStationView = target.value;
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "material-station-filter") {
    state[target.dataset.field] = target.value;
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "execution-date") {
    state.executionDate = target.value;
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "execution-shift") {
    state.executionShift = target.value;
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "ops-schedule-station") {
    updateOpsScheduleStation(target.value);
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "ops-schedule-add-field") {
    updateOpsScheduleAddField(target.dataset.field, target.value);
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "ops-task-edit-field") {
    updateOpsScheduleTaskEditDraft(target.dataset.field, target.value);
    return;
  }
  if (target?.dataset?.action === "schedule-bulk-task-toggle") {
    toggleBulkScheduleTask(target.dataset.taskId, target.checked);
    render();
    return;
  }
  if (target?.dataset?.action === "schedule-task-toggle") {
    updateScheduleTaskSelection(target.dataset.taskId, target.checked);
    render();
    return;
  }
  if (target?.dataset?.action === "schedule-task-priority") {
    updateScheduleTaskPriority(target.dataset.taskId, target.value);
    render();
    return;
  }
  if (target?.dataset?.action === "task-status-draft") {
    state.taskStatusDrafts[target.dataset.id] = target.value;
    render();
    return;
  }
  if (target?.dataset?.action === "task-pool-filter") {
    state[target.dataset.field] = target.value;
    state.taskPoolPage = 1;
    state.selectedTaskPoolRowId = "";
    render();
    return;
  }
  if (target?.dataset?.action === "project-setting-input") {
    updateProjectSetting(target.dataset.field, target.value);
    return;
  }
  if (target?.dataset?.action === "task-standard-input") {
    updateTaskStandard(target.dataset.index, target.dataset.field, target.value, target.checked);
    if (target.type === "checkbox") renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "release-gate-input") {
    updateReleaseGate(target.dataset.field, target.value, target.checked);
    if (target.type === "checkbox") renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "approval-rule-input") {
    updateApprovalRule(target.dataset.index, target.value);
    return;
  }
  if (target?.dataset?.action === "select-project") {
    state.projectId = target.value;
    state.taskManagementPage = "home";
  }
  if (target?.dataset?.action === "select-role-view") {
    const nextModuleId = defaultModuleForRole(target.value);
    if (!confirmLeaveSingleTaskDraft(nextModuleId)) {
      target.value = state.roleId;
      render();
      return;
    }
    state.roleId = target.value;
    state.moduleId = nextModuleId;
    state.taskManagementPage = "home";
  }
  if (target?.dataset?.action === "single-task-draft") {
    updateSingleTaskDraft(target.dataset.field, target.value);
    if (state.singleTaskSubmitted) render();
  }
  if (target?.dataset?.action === "material-ledger-filter") {
    state[target.dataset.field] = target.value;
    renderPreservingMainScroll();
    return;
  }
  if (target?.dataset?.action === "material-inbound-input") {
    updateMaterialInboundDraft(target.dataset.field, target.value);
  }
  if (target?.dataset?.action === "task-material-edit-input") {
    state.taskMaterialEditDraft[target.dataset.field] = target.value;
  }
  if (target?.dataset?.action === "batch-task-edit-field") {
    updateBatchTaskEditDraft(target.dataset.field, target.value);
    renderPreservingMainScroll();
    return;
  }
  render();
});

app.addEventListener("input", (event) => {
  const target = event.target;
  const composing = isComposingDraftInput(event);
  if (target?.dataset?.action === "select-project") {
    state.projectId = target.value;
    state.taskManagementPage = "home";
  } else if (target?.dataset?.action === "select-role-view") {
    const nextModuleId = defaultModuleForRole(target.value);
    if (!confirmLeaveSingleTaskDraft(nextModuleId)) {
      target.value = state.roleId;
      render();
      return;
    }
    state.roleId = target.value;
    state.moduleId = nextModuleId;
    state.taskManagementPage = "home";
  } else if (target?.dataset?.action === "annotation-search") {
    state.annotationSearch = target.value;
  } else if (target?.dataset?.action === "collector-search") {
    state.collectorSearch = target.value;
  } else if (target?.dataset?.action === "single-task-draft") {
    updateSingleTaskDraft(target.dataset.field, target.value);
    if (composing) return;
    if (state.singleTaskSubmitted) {
      render();
      restoreRenderedInput(`[data-action="single-task-draft"][data-field="${target.dataset.field}"]`, target.value);
    }
    return;
  } else if (target?.dataset?.action === "single-task-material-selection") {
    updateSingleTaskMaterialSelection(target.dataset.key, target.dataset.field, target.value);
    if (composing) return;
    if (state.singleTaskSubmitted) {
      render();
      restoreRenderedInput(`[data-action="single-task-material-selection"][data-key="${target.dataset.key}"][data-field="${target.dataset.field}"]`, target.value);
    }
    return;
  } else if (target?.dataset?.action === "single-task-material-query") {
    state.singleTaskMaterialQuery = target.value;
    if (composing) return;
    render();
    restoreRenderedInput('[data-action="single-task-material-query"]', target.value);
    return;
  } else if (target?.dataset?.action === "task-edit-material-selection") {
    updateTaskMaterialEditSelection(target.dataset.key, target.dataset.field, target.value);
    if (composing) return;
    render();
    restoreRenderedInput(`[data-action="task-edit-material-selection"][data-key="${target.dataset.key}"][data-field="${target.dataset.field}"]`, target.value);
    return;
  } else if (target?.dataset?.action === "task-material-edit-query") {
    state.taskMaterialEditQuery = target.value;
    if (composing) return;
    render();
    restoreRenderedInput('[data-action="task-material-edit-query"]', target.value);
    return;
  } else if (target?.dataset?.action === "station-replenishment-selection") {
    updateStationReplenishmentSelection(target.dataset.key, target.dataset.field, target.value);
    if (composing) return;
    if (state.stationReplenishmentDraft.submitted) {
      renderPreservingMainScroll(() => restoreRenderedInput(`[data-action="station-replenishment-selection"][data-key="${target.dataset.key}"][data-field="${target.dataset.field}"]`, target.value));
    }
    return;
  } else if (target?.dataset?.action === "station-replenishment-query") {
    state.stationReplenishmentDraft.query = target.value;
    if (composing) return;
    renderPreservingMainScroll(() => restoreRenderedInput('[data-action="station-replenishment-query"]', target.value));
    return;
  } else if (target?.dataset?.action === "station-replenishment-note") {
    state.stationReplenishmentDraft.note = target.value;
    return;
  } else if (target?.dataset?.action === "batch-task-edit-field") {
    updateBatchTaskEditDraft(target.dataset.field, target.value);
    if (composing) return;
    if (state.batchTaskEditSubmitted) {
      renderPreservingMainScroll(() => restoreRenderedInput(`[data-action="batch-task-edit-field"][data-field="${target.dataset.field}"]`, target.value));
    }
    return;
  } else if (target?.dataset?.action === "batch-task-material-selection") {
    updateBatchTaskMaterialSelection(target.dataset.key, target.dataset.field, target.value);
    if (composing) return;
    if (state.batchTaskEditSubmitted) {
      renderPreservingMainScroll(() => restoreRenderedInput(`[data-action="batch-task-material-selection"][data-key="${target.dataset.key}"][data-field="${target.dataset.field}"]`, target.value));
    }
    return;
  } else if (target?.dataset?.action === "batch-task-material-query") {
    state.batchTaskMaterialQuery = target.value;
    if (composing) return;
    renderPreservingMainScroll(() => restoreRenderedInput('[data-action="batch-task-material-query"]', target.value));
    return;
  } else if (target?.dataset?.action === "task-pool-query") {
    state.taskPoolQuery = target.value;
    state.taskPoolPage = 1;
    state.selectedTaskPoolRowId = "";
    if (composing) return;
    render();
    restoreRenderedInput('[data-action="task-pool-query"]', target.value);
    return;
  } else if (target?.dataset?.action === "schedule-task-picker-query") {
    state.scheduleTaskPickerQuery = target.value;
    state.scheduleTaskPickerPage = 1;
    if (composing) return;
    render();
    restoreRenderedInput('[data-action="schedule-task-picker-query"]', target.value);
    return;
  } else if (target?.dataset?.action === "material-ledger-query") {
    state.materialLedgerQuery = target.value;
    if (composing) return;
    renderPreservingMainScroll(() => restoreRenderedInput('[data-action="material-ledger-query"]', target.value));
    return;
  } else if (target?.dataset?.action === "material-inbound-input") {
    updateMaterialInboundDraft(target.dataset.field, target.value);
    if (composing || state.materialInboundComposing) return;
    render();
    restoreMaterialInboundInput(target.dataset.field, target.value);
    return;
  } else if (target?.dataset?.action === "task-material-edit-input") {
    state.taskMaterialEditDraft[target.dataset.field] = target.value;
    return;
  } else if (target?.dataset?.action === "ops-task-edit-field") {
    updateOpsScheduleTaskEditDraft(target.dataset.field, target.value);
    return;
  } else if (target?.dataset?.action === "station-execution-note") {
    state.stationExecutionNotes[target.dataset.id] = target.value;
    return;
  } else if (target?.dataset?.action === "issue-draft-input") {
    state.issueDraft[target.dataset.field] = target.value;
    if (composing) return;
    render();
    restoreRenderedInput(`[data-action="issue-draft-input"][data-field="${target.dataset.field}"]`, target.value);
    return;
  } else if (target?.dataset?.action === "issue-resolution-input") {
    const issue = state.issues.find((item) => item.id === target.dataset.id);
    if (issue) issue.resolution = target.value;
    if (composing) return;
    render();
    restoreRenderedInput(`[data-action="issue-resolution-input"][data-id="${target.dataset.id}"]`, target.value);
    return;
  } else if (target?.dataset?.action === "review-reason-input") {
    state.reviewRejectDrafts[target.dataset.id] = target.value;
    if (composing) return;
    render();
    restoreRenderedInput(`[data-action="review-reason-input"][data-id="${target.dataset.id}"]`, target.value);
    return;
  } else if (target?.dataset?.action === "schedule-draft-input") {
    if (state.scheduleDraft) {
      state.scheduleDraft[target.dataset.field] = target.value;
      markScheduleDraftChanged();
    }
    refreshScheduleDraftValidation();
    return;
  } else if (target?.dataset?.action === "schedule-bulk-input") {
    updateScheduleBulkField(target.dataset.field, target.value);
    if (composing) return;
    render();
    restoreRenderedInput(`[data-action="schedule-bulk-input"][data-field="${target.dataset.field}"]`, target.value);
    return;
  } else if (target?.dataset?.action === "schedule-assignment-hours") {
    updateScheduleAssignmentHours(target.dataset.id, target.value);
    return;
  } else if (target?.dataset?.action === "schedule-task-quota") {
    updateScheduleTaskQuota(target.dataset.taskId, target.value);
    return;
  } else if (target?.dataset?.action === "project-setting-input") {
    updateProjectSetting(target.dataset.field, target.value);
    return;
  } else if (target?.dataset?.action === "task-standard-input") {
    updateTaskStandard(target.dataset.index, target.dataset.field, target.value, target.checked);
    return;
  } else if (target?.dataset?.action === "release-gate-input") {
    updateReleaseGate(target.dataset.field, target.value, target.checked);
    return;
  } else if (target?.dataset?.action === "approval-rule-input") {
    updateApprovalRule(target.dataset.index, target.value);
    return;
  } else {
    return;
  }
  if (composing) return;
  render();
  restoreRenderedInput(`[data-action="${target.dataset.action}"]`, target.value);
});

app.addEventListener("compositionstart", (event) => {
  const target = event.target;
  if (!isTextEntryTarget(target)) return;
  state.composingInputKey = inputCompositionKey(target);
  if (target.dataset.action === "material-inbound-input") state.materialInboundComposing = true;
});

app.addEventListener("compositionend", (event) => {
  const target = event.target;
  if (!isTextEntryTarget(target)) return;
  if (target.dataset.action === "material-inbound-input") state.materialInboundComposing = false;
  state.composingInputKey = "";
  target.dispatchEvent(new Event("input", { bubbles: true }));
});

app.addEventListener("dragover", (event) => {
  const zone = event.target.closest('[data-dropzone="material-inbound-photo"], [data-dropzone="submission-video"], [data-dropzone="task-edit-video"], [data-dropzone="ops-task-edit-video"], [data-dropzone="batch-task-import"], [data-schedule-drop="true"]');
  if (!zone) return;
  event.preventDefault();
  zone.classList.add(zone.dataset.scheduleDrop ? "calendar-drop-target" : "dragging");
});

app.addEventListener("dragleave", (event) => {
  const zone = event.target.closest('[data-dropzone="material-inbound-photo"], [data-dropzone="submission-video"], [data-dropzone="task-edit-video"], [data-dropzone="ops-task-edit-video"], [data-dropzone="batch-task-import"], [data-schedule-drop="true"]');
  if (!zone) return;
  zone.classList.remove("dragging", "calendar-drop-target");
});

app.addEventListener("pointerdown", beginSchedulePointerDrag);
document.addEventListener("pointermove", updateSchedulePointerDrag);
document.addEventListener("pointerup", finishSchedulePointerDrag);
app.addEventListener("mousedown", beginSchedulePointerDrag);
document.addEventListener("mousemove", updateSchedulePointerDrag);
document.addEventListener("mouseup", finishSchedulePointerDrag);

app.addEventListener("dragstart", (event) => {
  const taskCard = event.target.closest("[data-schedule-task-id]");
  if (!taskCard) return;
  event.dataTransfer.setData("text/plain", taskCard.dataset.scheduleTaskId);
  if (taskCard.dataset.scheduleAssignmentId) {
    event.dataTransfer.setData("application/x-schedule-assignment", taskCard.dataset.scheduleAssignmentId);
  }
  event.dataTransfer.effectAllowed = "move";
  taskCard.classList.add("dragging-task");
});

app.addEventListener("dragend", () => {
  app.querySelectorAll(".dragging-task, .calendar-drop-target").forEach((node) => {
    node.classList.remove("dragging-task", "calendar-drop-target");
  });
});

app.addEventListener("drop", (event) => {
  const zone = event.target.closest('[data-dropzone="material-inbound-photo"], [data-dropzone="submission-video"], [data-dropzone="task-edit-video"], [data-dropzone="ops-task-edit-video"], [data-dropzone="batch-task-import"], [data-schedule-drop="true"]');
  if (!zone) return;
  event.preventDefault();
  zone.classList.remove("dragging", "calendar-drop-target");
  if (zone.dataset.scheduleDrop) {
    const taskId = event.dataTransfer.getData("text/plain");
    const assignmentId = event.dataTransfer.getData("application/x-schedule-assignment");
    if (taskId) dropScheduledTask(taskId, zone.dataset.station, zone.dataset.date, zone.dataset.shift, assignmentId);
    if (state.opsScheduleEditDraft?.mode === "ops-schedule") renderPreservingMainScroll();
    else render();
    return;
  }
  if (zone.dataset.dropzone === "material-inbound-photo") handleMaterialInboundFiles(event.dataTransfer.files);
  if (zone.dataset.dropzone === "submission-video") handleSubmissionVideoFiles(zone.dataset.taskId, event.dataTransfer.files);
  if (zone.dataset.dropzone === "task-edit-video") handleTaskEditVideoFiles(zone.dataset.rowId, event.dataTransfer.files);
  if (zone.dataset.dropzone === "ops-task-edit-video") handleOpsTaskEditVideoFiles(event.dataTransfer.files);
  if (zone.dataset.dropzone === "batch-task-import") simulateTaskImport(event.dataTransfer.files);
  if (zone.dataset.dropzone === "ops-task-edit-video") renderPreservingMainScroll();
  else render();
});

document.addEventListener("keydown", (event) => {
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
  if (app.querySelector(".batch-import-workbench")) {
    if (event.target?.closest?.("input, textarea, select, [contenteditable='true']")) return;
    const moved = moveSelectedBatchImportRow(event.key === "ArrowDown" ? 1 : -1);
    if (!moved) return;
    event.preventDefault();
    renderPreservingMainScroll(() => {
      focusBatchPreviewPanel();
      scrollSelectedBatchImportRowIntoView();
    });
    return;
  }
  if (event.target?.closest?.("input, textarea, select, button, [contenteditable='true']")) return;
  if (!app.querySelector(".task-pool-main")) return;
  const moved = moveSelectedTaskPoolRow(event.key === "ArrowDown" ? 1 : -1);
  if (!moved) return;
  event.preventDefault();
  renderPreservingMainScroll();
  scrollSelectedTaskPoolRowIntoView();
});

app.addEventListener("click", (event) => {
  if (Date.now() < suppressScheduleDragClickUntil && event.target.closest("[data-schedule-task-id]")) {
    event.preventDefault();
    return;
  }
  const rowTarget = event.target.closest("[data-task-pool-row-id]");
  if (rowTarget && !event.target.closest("button, input, select, textarea, a")) {
    state.selectedTaskPoolRowId = rowTarget.dataset.taskPoolRowId;
    render();
    return;
  }
  const batchRowTarget = event.target.closest("[data-batch-import-row-id]");
  if (batchRowTarget && !event.target.closest("button, input, select, textarea, a")) {
    state.selectedBatchImportRowId = batchRowTarget.dataset.batchImportRowId;
    renderPreservingMainScroll(focusBatchPreviewPanel);
    return;
  }
  const materialRowTarget = event.target.closest("[data-material-row-id]");
  if (materialRowTarget && !event.target.closest("button, input, select, textarea, a")) {
    state.selectedMaterialId = materialRowTarget.dataset.materialRowId;
    renderPreservingMainScroll();
    return;
  }
  const batchPreviewPanel = event.target.closest("[data-batch-preview-panel]");
  if (batchPreviewPanel && !event.target.closest("input, select, textarea, a, [contenteditable='true']")) {
    try {
      batchPreviewPanel.focus({ preventScroll: true });
    } catch {
      batchPreviewPanel.focus();
    }
  }
  const target = event.target.closest("button[data-action]");
  if (!target || target.disabled) return;
  const preserveSystemScroll = Boolean(target.closest(".system-page"));
  const preserveScheduleScroll = Boolean(target.closest(".ops-schedule-page, .schedule-editor-page"));
  const preserveMaterialScroll = Boolean(target.closest(".material-page"));
  const preserveExecutionScroll = Boolean(target.closest(".ops-execution-page"));
  if (target.dataset.permission && !canUseAction(target.dataset.permission)) {
    log(permissionDeniedMessage(target.dataset.permission));
    if (preserveSystemScroll || preserveScheduleScroll || preserveMaterialScroll) renderPreservingMainScroll();
    else render();
    return;
  }
  const action = target.dataset.action;
  const id = target.dataset.id;
  const preserveBatchImportScroll = Boolean(app.querySelector(".batch-import-workbench")) && [
    "open-batch-task-edit",
    "save-batch-task-edit",
    "cancel-batch-task-edit",
    "set-batch-import-decision",
    "select-batch-task-material",
    "select-new-batch-task-material",
    "remove-batch-task-material-selection",
  ].includes(action);
  if (action === "schedule-calendar-preset") {
    applyScheduleCalendarPreset(target.dataset.kind, target.dataset.preset);
    renderPreservingMainScroll();
    return;
  }
  if (action === "edit-project-settings") {
    beginProjectSettingsEdit(target.dataset.section);
  }
  if (action === "cancel-project-settings") {
    cancelProjectSettingsEdit(target.dataset.section);
    log(`已取消编辑${systemSettingSections[target.dataset.section] ?? "项目设置"}，未保存的改动不会生效。`);
  }
  if (action === "save-project-settings") {
    const section = target.dataset.section || "projectConfig";
    const sectionLabel = systemSettingSections[section] ?? "项目设置";
    const saved = saveProjectSettingsEdit(section);
    const settings = currentProjectSettings();
    log(saved
      ? `${currentProject().name} ${sectionLabel}已保存：目标 ${formatHours(settings.targetEffectiveHours)}h，单次采集 ${formatHours(settings.singleCollectionDurationMinutes)}min。`
      : `${currentProject().name} ${sectionLabel}当前没有待保存改动。`);
  }
  if (action === "add-approval-rule") {
    addApprovalRule();
    log("已新增一条审批规则。");
  }
  if (action === "remove-approval-rule") {
    removeApprovalRule(target.dataset.index);
    log("已删除一条审批规则。");
  }
  if (action === "toggle-system-audit") {
    state.systemAuditVisible = !state.systemAuditVisible;
    log(state.systemAuditVisible ? "已打开项目设置变更留痕。" : "已收起项目设置变更留痕。");
  }
  if (action === "select-board-issue") {
    state.selectedBoardIssueId = id;
    renderPreservingMainScroll();
    return;
  }
  if (action === "select-submitted-issue") {
    state.selectedSubmittedIssueId = id;
    renderPreservingMainScroll();
    return;
  }

  if (action === "select-module") {
    if (canAccessModule(id)) {
      if (!confirmLeaveSingleTaskDraft(id)) {
        render();
        return;
      }
      state.moduleId = id;
      if (id === "task-intake") state.taskManagementPage = "home";
    } else {
      log(`${currentRole().name}不需要进入${modules.find((module) => module.id === id)?.name ?? id}。`);
    }
  }
  if (action === "select-role" && roles.some((role) => role.id === id)) {
    const nextModuleId = defaultModuleForRole(id);
    if (!confirmLeaveSingleTaskDraft(nextModuleId)) {
      render();
      return;
    }
    state.roleId = id;
    state.moduleId = nextModuleId;
    state.taskManagementPage = "home";
  }
  if (action === "set-task-management-page") state.taskManagementPage = target.dataset.page || "home";
  if (action === "return-batch-task-import") returnFromBatchTaskImport();
  if (action === "set-list-page") setListPage(target.dataset.list, target.dataset.page);
  if (action === "reset-single-task-draft") resetSingleTaskDraft();
  if (action === "save-single-task") saveSingleTask();
  if (action === "set-task-pool-sort") setTaskPoolSort(target.dataset.key);
  if (action === "select-task-pool-row") state.selectedTaskPoolRowId = id;
  if (action === "open-task-material-edit") {
    if (state.taskMaterialEditDraft.rowId === id) {
      state.taskMaterialEditDraft = taskEditDraftDefaults();
      state.taskMaterialEditQuery = "";
    } else {
      const row = excelTaskPoolRows.find((item) => item.id === id);
      if (row) openTaskMaterialEdit(row);
    }
  }
  if (action === "save-task-material-edit") saveTaskMaterialEdit(id);
  if (action === "cancel-task-material-edit") {
    state.taskMaterialEditDraft = taskEditDraftDefaults();
    state.taskMaterialEditQuery = "";
  }
  if (action === "mark-task-unavailable") markTaskPoolRowUnavailable(id);
  if (action === "reset-task-pool-filters") {
    resetTaskPoolFilters();
    state.selectedTaskPoolRowId = "";
  }
  if (action === "set-batch-import-sheet") {
    state.batchImportSheet = id;
    state.batchImportGroup = "all";
    state.batchImportPage = 1;
    state.selectedBatchImportRowId = batchImportRowsForSheet()[0]?.id ?? "";
  }
  if (action === "set-batch-import-group") {
    state.batchImportGroup = id;
    state.batchImportPage = 1;
    state.selectedBatchImportRowId = batchImportFilteredRows()[0]?.id ?? "";
  }
  if (action === "open-batch-task-edit") {
    const row = batchImportRowById(id);
    if (row) openBatchTaskEdit(row);
  }
  if (action === "save-batch-task-edit") saveBatchTaskEdit(id);
  if (action === "cancel-batch-task-edit") {
    discardBatchTaskEditDraft();
  }
  if (action === "set-batch-import-decision") setBatchImportDecision(id, target.dataset.decision);
  if (action === "confirm-batch-import") {
    addBatchImportLog();
  }
  if (action === "select-single-task-material") {
    const material = state.materials.find((item) => item.id === id);
    if (material) {
      const selections = singleTaskMaterialSelections();
      if (!selections.some((selection) => selection.type === "existing" && selection.materialId === material.id)) {
        selections.push({
          key: `existing-${material.id}`,
          type: "existing",
          materialId: material.id,
          quantity: "1",
        });
      }
      state.singleTaskMaterialQuery = "";
    }
  }
  if (action === "select-new-single-task-material") {
    const materialName = (target.dataset.name || state.singleTaskMaterialQuery).trim();
    if (materialName) {
      singleTaskMaterialSelections().push({
        key: `new-${Date.now()}-${singleTaskMaterialSelections().length}`,
        type: "new",
        name: materialName,
        quantity: "1",
        neededBy: "2026-05-23T10:00",
        spec: "",
      });
      state.singleTaskMaterialQuery = "";
    }
  }
  if (action === "remove-single-task-material-selection") {
    state.singleTaskDraft.materialSelections = singleTaskMaterialSelections().filter((selection) => selection.key !== target.dataset.key);
  }
  if (action === "select-task-edit-material") {
    const material = state.materials.find((item) => item.id === id);
    if (material) {
      const selections = taskMaterialEditSelections();
      if (!selections.some((selection) => selection.type === "existing" && selection.materialId === material.id)) {
        selections.push({
          key: `task-edit-existing-${material.id}`,
          type: "existing",
          materialId: material.id,
          quantity: "1",
        });
      }
      state.taskMaterialEditQuery = "";
    }
  }
  if (action === "select-new-task-edit-material") {
    const materialName = (target.dataset.name || state.taskMaterialEditQuery).trim();
    if (materialName) {
      taskMaterialEditSelections().push({
        key: `task-edit-new-${Date.now()}-${taskMaterialEditSelections().length}`,
        type: "new",
        name: materialName,
        quantity: "1",
        neededBy: "2026-05-23T10:00",
        spec: "",
      });
      state.taskMaterialEditQuery = "";
    }
  }
  if (action === "remove-task-edit-material-selection") {
    state.taskMaterialEditDraft.materialSelections = taskMaterialEditSelections().filter((selection) => selection.key !== target.dataset.key);
  }
  if (action === "clear-single-task-material") {
    state.singleTaskDraft.materialSelections = [];
    state.singleTaskMaterialQuery = "";
  }
  if (action === "select-batch-task-material") {
    const material = state.materials.find((item) => item.id === id);
    if (material) {
      const selections = batchTaskMaterialSelections();
      if (!selections.some((selection) => selection.type === "existing" && selection.materialId === material.id)) {
        selections.push({
          key: `batch-existing-${material.id}`,
          type: "existing",
          materialId: material.id,
          name: material.name,
          quantity: "1",
          ready: true,
        });
      }
      state.batchTaskMaterialQuery = "";
    }
  }
  if (action === "select-new-batch-task-material") {
    const materialName = (target.dataset.name || state.batchTaskMaterialQuery).trim();
    if (materialName) {
      batchTaskMaterialSelections().push({
        key: `batch-new-${Date.now()}-${batchTaskMaterialSelections().length}`,
        type: "new",
        name: materialName,
        quantity: "1",
        neededBy: "2026-05-23T10:00",
        spec: "",
        ready: false,
      });
      state.batchTaskMaterialQuery = "";
    }
  }
  if (action === "remove-batch-task-material-selection") {
    state.batchTaskEditDraft.materialSelections = batchTaskMaterialSelections().filter((selection) => selection.key !== target.dataset.key);
  }
  if (action === "set-review-mode") state.annotationMode = id;
  if (action === "set-task-ops-tab" && canAccessTaskOpsTab(id)) state.taskOpsTab = id;
  if (action === "set-review-sort") state.annotationSort = id;
  if (action === "toggle-review-active") state.annotationOnlyActive = !state.annotationOnlyActive;
  if (action === "set-collector-sort") state.collectorSort = id;
  if (action === "select-material-row") state.selectedMaterialId = id;
  if (action === "use-material-for-inbound") {
    const material = state.materials.find((item) => item.id === id);
    if (material) {
      state.selectedMaterialId = material.id;
      state.materialInboundDraft.materialName = material.name;
      if (state.moduleId !== "material-inbound") state.moduleId = "material-inbound";
    }
  }
  if (action === "use-purchase-request-for-inbound") {
    const request = state.materialPurchaseRequests.find((item) => item.id === id);
    if (request) {
      state.materialInboundDraft.purchaseRequestId = request.id;
      state.materialInboundDraft.materialName = request.materialName;
      state.materialInboundDraft.inboundQuantity = String(request.requestedQuantity || 1);
      state.materialInboundDraft.remark = `${request.source} · 任务 ${request.taskIds.join("、") || "未关联"} · ${request.specification}`;
      state.moduleId = "material-inbound";
    }
  }
  if (action === "clear-purchase-request-inbound") state.materialInboundDraft.purchaseRequestId = "";
  if (action === "add-purchase-link") addPurchaseLinkToRequest(id);
  if (action === "mark-purchase-request-purchased") markPurchaseRequestPurchased(id);
  if (action === "select-submission-task") state.selectedSubmissionTaskId = id;
  if (action === "toggle-collector-available") state.collectorOnlyAvailable = !state.collectorOnlyAvailable;
  if (action === "edit-schedule-plan") openScheduleEditor(id);
  if (action === "save-schedule-plan") saveSchedulePlan(id);
  if (action === "publish-schedule-plan") publishSchedulePlan(id);
  if (action === "cancel-schedule-edit") requestCancelScheduleEditor(id);
  if (action === "remove-schedule-assignment") removeScheduleAssignmentFromDraft(id);
  if (action === "edit-ops-schedule") openOpsScheduleEditor(id);
  if (action === "cancel-ops-schedule-edit") cancelOpsScheduleEditor();
  if (action === "ops-schedule-request-tab") selectOpsScheduleRequestTab(target.dataset.tab);
  if (action === "add-task-to-schedule") addTaskToSchedule(id);
  if (action === "select-schedule-assignment") state.selectedScheduleAssignmentId = id;
  if (action === "ops-schedule-adjustment") logOpsScheduleAdjustment(target.dataset.kind, id);
  if (action === "select-visible-bulk-schedule-tasks") selectVisibleBulkScheduleTasks();
  if (action === "clear-bulk-schedule-tasks") clearBulkScheduleTasks();
  if (action === "apply-bulk-schedule") applyBulkScheduleToDraft();
  if (action === "toggle-review-favorite") {
    state.favoriteReviewCards = state.favoriteReviewCards.includes(id)
      ? state.favoriteReviewCards.filter((item) => item !== id)
      : [...state.favoriteReviewCards, id];
  }
  if (action === "jump") {
    if (isCollectorReviewJump(target)) {
      log("采集员只查看提交回执，质检审核由质检审核员处理。");
      render();
      return;
    }
    const nextRoleId = target.dataset.role && roles.some((role) => role.id === target.dataset.role) ? target.dataset.role : state.roleId;
    let nextModuleId = state.moduleId;
    if (target.dataset.module && canAccessModule(target.dataset.module, nextRoleId)) {
      nextModuleId = target.dataset.module;
    } else if (!target.dataset.module && target.dataset.role) {
      nextModuleId = defaultModuleForRole(nextRoleId);
    }
    if (!confirmLeaveSingleTaskDraft(nextModuleId)) {
      render();
      return;
    }
    if (target.dataset.project) state.projectId = target.dataset.project;
    if (target.dataset.role && roles.some((role) => role.id === target.dataset.role)) {
      state.roleId = target.dataset.role;
    }
    if (target.dataset.taskTab && canAccessTaskOpsTab(target.dataset.taskTab)) {
      state.taskOpsTab = target.dataset.taskTab;
    }
    if (target.dataset.module) {
      if (canAccessModule(target.dataset.module)) {
        state.moduleId = target.dataset.module;
      } else {
        log(`${currentRole().name}没有必要进入${modules.find((module) => module.id === target.dataset.module)?.name ?? target.dataset.module}，请切换对应角色视角。`);
      }
    } else if (target.dataset.role) {
      state.moduleId = defaultModuleForRole();
    }
  }
  if (action === "approve-task") {
    const task = tasks.find((item) => item.id === id);
    if (task) task.status = "可排期";
    log("任务已审核通过，进入正式任务池。");
  }
  if (action === "confirm-candidate-extraction") confirmCandidateExtraction(id);
  if (action === "refresh-task-pool") refreshTaskPoolReadiness();
  if (action === "edit-task-status") editTaskStatus(id);
  if (action === "save-task-status") saveTaskStatus(id);
  if (action === "cancel-task-status-edit") {
    state.editingTaskId = "";
    delete state.taskStatusDrafts[id];
  }
  if (action === "batch-schedule-ready-tasks") batchScheduleReadyTasks();
  if (action === "move-scheduled-task") moveScheduledTask(id, target.dataset.move);
  if (action === "decide-candidate") decideCandidate(id, target.dataset.decision);
  if (action === "submit-material-inbound") submitMaterialInbound();
  if (action === "reset-material-inbound") resetMaterialInbound();
  if (action === "toggle-material-availability") toggleMaterialAvailability(id);
  if (action === "publish-work-order") publishWorkOrder(id);
  if (action === "release-dispatches") releaseDispatches(id);
  if (action === "complete-week-ahead") setProjectWeekFast();
  if (action === "advance-next-week-task") advanceNextWeekTask(id, target.dataset.planId);
  if (action === "bulk-dispatch-action") bulkDispatchAction(target.dataset.kind);
  if (action === "confirm-work-order") confirmWorkOrder(id);
  if (action === "select-execution-dispatch") state.selectedExecutionDispatchId = id;
  if (action === "select-execution-station") state.selectedExecutionStation = target.dataset.station;
  if (action === "confirm-dispatch-material") confirmDispatchMaterial(id);
  if (action === "request-dispatch-replenishment") requestDispatchReplenishment(id);
  if (action === "open-station-exception-confirm") openStationExceptionConfirm(target.dataset.key);
  if (action === "cancel-station-exception-confirm") state.stationExceptionConfirm = null;
  if (action === "confirm-station-exception") confirmStationException(target.dataset.key);
  if (action === "toggle-station-replenishment") toggleStationReplenishment(target.dataset.key);
  if (action === "cancel-station-replenishment") state.stationReplenishmentDraft = defaultStationReplenishmentDraft();
  if (action === "select-station-replenishment-material") selectStationReplenishmentMaterial(id);
  if (action === "select-new-station-replenishment-material") selectNewStationReplenishmentMaterial(target.dataset.name);
  if (action === "remove-station-replenishment-selection") removeStationReplenishmentSelection(target.dataset.key);
  if (action === "submit-station-replenishment") submitStationReplenishment();
  if (action === "edit-station-schedule") openExecutionStationScheduleEditor(target.dataset.key);
  if (action === "start-dispatch-execution") startDispatchExecution(id);
  if (action === "complete-dispatch-execution") completeDispatchExecution(id);
  if (action === "claim-collection-task") claimCollectionTask(id, target.dataset.title, target.dataset.dispatchId);
  if (action === "configure-collection-task") configureCollectionTask(id, target.dataset.title, target.dataset.dispatchId);
  if (action === "start-collection-task") startCollectionTask(id, target.dataset.title, target.dataset.dispatchId);
  if (action === "submit-external-batch") submitExternalBatch();
  if (action === "submit-task-video-batch") submitTaskVideoBatch(target.dataset.taskId);
  if (action === "submit-collection") submitCollection();
  if (action === "submit-collection-task") submitCollection(id, target.dataset.dispatchId);
  if (action === "start-annotation-card") log(`已打开标注任务：${target.dataset.title}`);
  if (action === "start-review-card") log(`已打开审核任务：${target.dataset.title}`);
  if (action === "retry-upload-verify") retryUploadVerify(id);
  if (action === "approve-review") approveReview(id);
  if (action === "reject-review") rejectReview(id);
  if (action === "reopen-review") reopenReview(id);
  if (action === "approve-submission") approveSubmission(id);
  if (action === "reject-submission") {
    state.moduleId = "issues";
    createIssue("质检驳回", id, "任务管理员");
  }
  if (action === "submit-annotation") submitAnnotation(id);
  if (action === "return-annotation") returnAnnotation(id);
  if (action === "advance-issue") advanceIssue(id, target.dataset.status);
  if (action === "notify-issue-owner") notifyIssueOwner(id);
  if (action === "close-issue") closeIssue(id);
  if (action === "apply-issue-template") {
    state.issueDraft = issueDraftFromTemplate(target.dataset.type || "运营登记");
    log(`已套用${state.issueDraft.type}登记模板。`);
  }
  if (action === "reset-issue-draft") state.issueDraft = issueDraftFromTemplate();
  if (action === "create-issue-from-draft") {
    const submitDraft = issueDraftForSubmit(state.issueDraft);
    const createdIssue = createIssue(submitDraft.type, submitDraft.relatedId, submitDraft.owner, submitDraft);
    if (createdIssue) {
      state.selectedSubmittedIssueId = createdIssue.id;
      if (createdIssue.status !== "已关闭" && issueVisibleForRole(createdIssue)) state.selectedBoardIssueId = createdIssue.id;
    }
    state.issueDraft = issueDraftFromTemplate(submitDraft.type);
  }
  if (action === "create-lightweight-issue") createLightweightIssue();
  if (action === "create-issue") createIssue(target.dataset.type || "运营登记");
  if (action === "mock-log") log(target.dataset.message || "已执行演示操作。");

  if (preserveBatchImportScroll || preserveSystemScroll || preserveScheduleScroll || preserveMaterialScroll || preserveExecutionScroll) {
    renderPreservingMainScroll();
  } else {
    render();
  }
});

render();
