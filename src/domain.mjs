export function projectProgress(project) {
  if (!project.target) return 0;
  return Math.min(100, Math.round((project.collected / project.target) * 100));
}

function hasOperationalStatus(material) {
  return Boolean(material?.status);
}

function materialRawAvailableQuantity(material) {
  return material?.availableQuantity ?? material?.available_quantity ?? material?.stockQuantity ?? material?.requiredQuantity ?? 0;
}

export function materialRisk(material) {
  if (!material) return "blocked";
  if (hasOperationalStatus(material)) {
    if (material.status === "unavailable") return "blocked";
    if (materialRawAvailableQuantity(material) <= 0) return "blocked";
    return "clear";
  }
  if (material.purchaseStatus !== "已到货" && material.purchaseStatus !== "链接可用") return "blocked";
  if (material.acceptanceStatus !== "已验收" && material.acceptanceStatus !== "已确认") return "blocked";
  return "clear";
}

export function materialAvailableQuantity(material) {
  if (!material || materialRisk(material) === "blocked") return 0;
  return materialRawAvailableQuantity(material);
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
  const materialMap = new Map(materials.map((material) => [material.id, material]));
  const scheduleAssignments = (plan?.scheduleAssignments ?? []).filter((assignment) => !["canceled", "已取消"].includes(assignment.status));
  const planItems = plan?.taskItems ?? [];

  if (scheduleAssignments.length && !planItems.length) {
    const stationRows = new Map();

    scheduleAssignments.forEach((assignment) => {
      taskMaterialLinks
        .filter((link) => link.taskId === assignment.taskId)
        .filter((link) => !link.reviewStatus || link.reviewStatus === "approved" || link.reviewStatus === "已通过")
        .forEach((link) => {
          const material = materialMap.get(link.materialId);
          if (!material) return;
          const requiredQuantity = Math.max(1, Math.ceil(link.requiredQuantity ?? link.quantityPer100 ?? 1));
          const key = `${assignment.date}__${link.materialId}__${assignment.station}`;
          const row = stationRows.get(key) ?? {
            material,
            materialId: material.id,
            date: assignment.date,
            station: assignment.station,
            unit: material.unit ?? "件",
            requiredQuantity: 0,
            taskIds: [],
            assignmentIds: [],
          };
          row.requiredQuantity = Math.max(row.requiredQuantity, requiredQuantity);
          if (!row.taskIds.includes(assignment.taskId)) row.taskIds.push(assignment.taskId);
          if (!row.assignmentIds.includes(assignment.id)) row.assignmentIds.push(assignment.id);
          stationRows.set(key, row);
        });
    });

    const rows = new Map();
    stationRows.forEach((stationRow) => {
      const key = `${stationRow.date}__${stationRow.materialId}`;
      const row = rows.get(key) ?? {
        material: stationRow.material,
        materialId: stationRow.materialId,
        name: stationRow.material.name,
        unit: stationRow.unit,
        date: stationRow.date,
        requiredQuantity: 0,
        availableQuantity: materialAvailableQuantity(stationRow.material),
        shortageQuantity: 0,
        allocations: [],
      };
      row.requiredQuantity += stationRow.requiredQuantity;
      row.allocations.push({
        taskId: stationRow.taskIds[0],
        taskIds: stationRow.taskIds,
        assignmentIds: stationRow.assignmentIds,
        station: stationRow.station,
        date: stationRow.date,
        requiredQuantity: stationRow.requiredQuantity,
        priority: "中",
      });
      rows.set(key, row);
    });

    return [...rows.values()].map((row) => ({
      ...row,
      reservedQuantity: Math.min(row.requiredQuantity, row.availableQuantity),
      shortageQuantity: Math.max(row.requiredQuantity - row.availableQuantity, 0),
    }));
  }

  const rows = new Map();

  planItems.forEach((planItem) => {
    taskMaterialLinks
      .filter((link) => link.taskId === planItem.taskId)
      .filter((link) => !link.reviewStatus || link.reviewStatus === "approved" || link.reviewStatus === "已通过")
      .forEach((link) => {
        const material = materialMap.get(link.materialId);
        if (!material) return;
        const quota = Number.parseInt(planItem.weeklyQuota, 10) || 0;
        const quantity = Math.ceil((quota / 100) * (link.quantityPer100 ?? link.requiredQuantity ?? 1) * (link.lossFactor ?? material.lossFactor ?? 1));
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

function allocationIncludesTask(allocation, taskId) {
  return allocation.taskId === taskId || allocation.taskIds?.includes(taskId);
}

export function taskMaterialReady(taskId, plan, materials, taskMaterialLinks) {
  const taskLinks = taskMaterialLinks.filter((link) => link.taskId === taskId);
  if (taskLinks.some((link) => link.reviewStatus && link.reviewStatus !== "approved" && link.reviewStatus !== "已通过")) return false;
  const demandRows = materialDemandForPlan(plan, materials, taskMaterialLinks)
    .filter((row) => row.allocations.some((allocation) => allocationIncludesTask(allocation, taskId)));
  if (!demandRows.length) return true;
  return demandRows.every((row) => materialRisk(row.material) === "clear" && row.shortageQuantity === 0);
}

export function planReleaseSummary(plan, materials, taskMaterialLinks) {
  const taskItems = plan?.taskItems?.length
    ? plan.taskItems
    : [...new Set((plan?.scheduleAssignments ?? []).map((assignment) => assignment.taskId))]
      .map((taskId) => ({ taskId }));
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
