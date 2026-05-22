export function projectProgress(project) {
  if (!project.target) return 0;
  return Math.min(100, Math.round((project.collected / project.target) * 100));
}

export function materialRisk(material) {
  if (material.purchaseStatus !== "已到货" && material.purchaseStatus !== "链接可用") return "blocked";
  if (material.acceptanceStatus !== "已验收" && material.acceptanceStatus !== "已确认") return "blocked";
  return "clear";
}

export function materialAvailableQuantity(material) {
  if (!material || materialRisk(material) === "blocked") return 0;
  return Number.isFinite(material.stockQuantity) ? material.stockQuantity : material.requiredQuantity ?? 0;
}

export function materialSummary(materials) {
  const blocked = materials.filter((item) => materialRisk(item) === "blocked").length;
  return {
    total: materials.length,
    blocked,
    ready: materials.length - blocked,
  };
}

export function materialDemandForPlan(plan, materials, taskMaterialLinks) {
  const planItems = plan?.taskItems ?? [];
  const materialMap = new Map(materials.map((material) => [material.id, material]));
  const rows = new Map();

  planItems.forEach((planItem) => {
    taskMaterialLinks
      .filter((link) => link.taskId === planItem.taskId)
      .forEach((link) => {
        const material = materialMap.get(link.materialId);
        if (!material) return;
        const quota = Number.parseInt(planItem.weeklyQuota, 10) || 0;
        const quantity = Math.ceil((quota / 100) * (link.quantityPer100 ?? 1) * (link.lossFactor ?? material.lossFactor ?? 1));
        const row = rows.get(material.id) ?? {
          material,
          materialId: material.id,
          name: material.name,
          unit: material.unit ?? "件",
          requiredQuantity: 0,
          availableQuantity: materialAvailableQuantity(material),
          shortageQuantity: 0,
          allocations: [],
        };
        row.requiredQuantity += quantity;
        row.allocations.push({
          taskId: planItem.taskId,
          weeklyQuota: quota,
          requiredQuantity: quantity,
          priority: planItem.priority ?? "中",
        });
        rows.set(material.id, row);
      });
  });

  return [...rows.values()].map((row) => ({
    ...row,
    reservedQuantity: Math.min(row.requiredQuantity, row.availableQuantity),
    shortageQuantity: Math.max(row.requiredQuantity - row.availableQuantity, 0),
  }));
}

export function taskMaterialReady(taskId, plan, materials, taskMaterialLinks) {
  const demandRows = materialDemandForPlan(plan, materials, taskMaterialLinks)
    .filter((row) => row.allocations.some((allocation) => allocation.taskId === taskId));
  if (!demandRows.length) return true;
  return demandRows.every((row) => materialRisk(row.material) === "clear" && row.shortageQuantity === 0);
}

export function planReleaseSummary(plan, materials, taskMaterialLinks) {
  const taskItems = plan?.taskItems ?? [];
  const readyTaskIds = taskItems
    .filter((item) => taskMaterialReady(item.taskId, plan, materials, taskMaterialLinks))
    .map((item) => item.taskId);
  const blockedTaskIds = taskItems
    .filter((item) => !readyTaskIds.includes(item.taskId))
    .map((item) => item.taskId);
  const materialRows = materialDemandForPlan(plan, materials, taskMaterialLinks);
  return {
    totalTaskCount: taskItems.length,
    readyTaskCount: readyTaskIds.length,
    blockedTaskCount: blockedTaskIds.length,
    readyTaskIds,
    blockedTaskIds,
    materialRows,
    shortageCount: materialRows.filter((row) => row.shortageQuantity > 0 || materialRisk(row.material) === "blocked").length,
  };
}

export function projectIssues(projectId, issues) {
  return issues.filter((issue) => issue.projectId === projectId && issue.status !== "已关闭");
}

export function canReleaseWorkOrder(workOrder, materials, taskMaterialLinks = [], schedulePlans = []) {
  if (workOrder.taskIds?.length && taskMaterialLinks.length) {
    const plan = schedulePlans.find((item) => item.id === workOrder.planId) ?? {
      id: workOrder.planId ?? workOrder.id,
      projectId: workOrder.projectId,
      taskItems: workOrder.taskIds.map((taskId) => ({
        taskId,
        weeklyQuota: workOrder.taskQuotas?.[taskId] ?? Math.round(workOrder.plannedQuota / workOrder.taskIds.length),
      })),
    };
    return !workOrder.blocker && workOrder.taskIds.every((taskId) => taskMaterialReady(taskId, plan, materials, taskMaterialLinks));
  }
  const scopedMaterialIds = new Set(workOrder.materialIds ?? []);
  const scopedTaskIds = new Set(workOrder.taskIds ?? []);
  const hasExplicitScope = scopedMaterialIds.size > 0 || scopedTaskIds.size > 0;
  const projectMaterials = materials.filter((item) => {
    if (!hasExplicitScope) return item.projectId === workOrder.projectId;
    return scopedMaterialIds.has(item.id) || scopedTaskIds.has(item.taskId);
  });
  return projectMaterials.every((item) => materialRisk(item) === "clear") && !workOrder.blocker;
}

export function roleClosureComplete(role) {
  return Boolean(
    role.entry
    && role.scope
    && role.doneWhen
    && role.mustHave.length >= 4
    && role.can?.length
    && role.cannot?.length
  );
}

export function featureClosureComplete(row) {
  const [feature, owner, mustHave, doneWhen] = row;
  return Boolean(feature && owner && mustHave && doneWhen);
}

export function flowClosed({ tasks, schedulePlans, materials, workOrders, submissions, reviews, issues, annotationJobs = [] }) {
  return {
    hasTasks: tasks.length > 0,
    hasSchedule: schedulePlans.length > 0,
    hasMaterialGate: materials.length > 0,
    hasDispatch: workOrders.length > 0,
    hasSubmission: submissions.length > 0,
    hasAnnotation: annotationJobs.length > 0,
    hasReview: reviews.length > 0,
    hasIssueLoop: issues.length > 0,
  };
}

export function projectFlowClosed(projectId, { tasks, schedulePlans, materials, workOrders, taskDispatches = [], submissions, reviews, issues, annotationJobs = [] }) {
  const projectTasks = tasks.filter((task) => task.projectId === projectId);
  const taskIds = new Set(projectTasks.map((task) => task.id));
  const projectSubmissions = submissions.filter((submission) => submission.projectId === projectId && taskIds.has(submission.taskId));
  const submissionIds = new Set(projectSubmissions.map((submission) => submission.id));
  return {
    hasTasks: projectTasks.length > 0,
    hasSchedule: schedulePlans.some((plan) => plan.projectId === projectId),
    hasMaterialGate: materials.some((material) => material.projectId === projectId),
    hasDispatch: workOrders.some((order) => order.projectId === projectId)
      && taskDispatches.some((dispatch) => dispatch.projectId === projectId && taskIds.has(dispatch.taskId)),
    hasSubmission: projectSubmissions.length > 0,
    hasAnnotation: annotationJobs.some((job) => job.projectId === projectId && taskIds.has(job.taskId)),
    hasReview: reviews.some((review) => taskIds.has(review.taskId) && (!review.submissionId || submissionIds.has(review.submissionId))),
    hasIssueLoop: issues.some((issue) => issue.projectId === projectId),
  };
}
