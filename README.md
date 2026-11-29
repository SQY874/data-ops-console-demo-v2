# Data Collection Operations Management System — Frontend Demo

> Originally created by [xuanyu-psi](https://github.com/xuanyu-psi); copied here with permission. Documentation translated to English. The demo UI itself is in Chinese, so UI labels below are given as English with the original Chinese in parentheses.

This is a standalone, runnable frontend demo with no dependency on login, a backend service or a database. It is meant to help frontend colleagues, operations staff and vendor leads quickly understand how the system is supposed to be used.

## Getting Started

```bash
cd data-ops-console-demo-v2
npm start
```

Open:

```text
http://127.0.0.1:4174
```

## Tests

```bash
npm test
```

Test coverage:

- Every role has an entry point, required features and a closed-loop completion standard.
- Every core feature has an owner, required states and a completion marker.
- Demo data for tasks, scheduling, materials, release, submission, QC and issue handling is linked end to end.
- The Task Management module contains the task administrator's closed loop: `Overview / Task Pool / Import & Dedup / Task Review / Dispatch Work Orders / Exception Closure` (`总览 / 任务池 / 导入查重 / 任务审核 / 下发工单 / 异常闭环`). The operations team lead does not enter Task Management and only sees published schedules and on-site execution.
- The operations team lead handles on-site order intake, receiving materials at workstations, progress feedback, and reporting material top-ups and issues. Dedicated collection, annotation and QC roles are no longer shown as separate back-office views.
- Weekly planning lets you pick task bundles first, then automatically aggregates `task <-> material` many-to-many material demand, inventory reservations and shortages.
- The pre-release check supports partial release: fully-kitted tasks can generate work orders first, while tasks missing materials stay in the plan waiting for purchase-request handling and photo check-in. The sidebar is split into `Material Ledger / Pending Purchase Requests / Photo Check-in` (`物料台账 / 待采购需求 / 拍照入库`).
- When this week's execution runs ahead, fully-kitted standby tasks from next week can be pulled into this week, automatically generating additional work orders.
- Workstation-type tasks are held from release when materials are not ready; outsourced-type tasks go through external delivery into QC and issue feedback.

## Page Principles

- The left side shows only the business modules available to the current role, not every back-office capability. The task administrator, operations team lead, materials administrator and operations management each see only the entry points they need.
- The **Task Management (任务管理)** module hosts the cloud-platform task operations center: task dedup, import into the pool, candidate review, official tasks, work-order dispatch and exception closure are all demonstrated within this one module.
- **Scheduling & Release (排期与发布)** is organized around task bundles rather than people; personnel and workstations are assigned only when work orders are released and dispatched.
- **Pending Purchase Requests (待采购需求)** is a shared entry point for the task administrator and the materials administrator. A request has only two states, `Pending Purchase / Purchased` (`待采购 / 已采购`). If a historical purchase link exists it shows **Go Purchase (去采购)**; otherwise it first shows **Add Purchase Link (添加购买链接)**. After purchasing, **Mark as Purchased (标为已采购)** removes it from the pending list. `Material Ledger / Photo Check-in` remain materials-administrator entry points.
- After choosing a **Role View (角色视角)** at the top, that role's workflow appears in the middle. Clicking a workflow node jumps to the corresponding module and highlights the action that role currently needs to take.
- Management views business metrics and risks and also maintains project-level settings. **Team & Rules (团队与规则)** focuses on three workspaces, `Project Configuration / Task Limit Standards / Release & Approval Rules` (`项目配置 / 任务限制标准 / 发布与审批规则`). Saved results are shown by default and forms only appear in edit mode; they cover total target effective duration, per-task target duration, per-session collection duration, task-type limit standards, release gates and approval rules. Management can act on behalf of others for tasks, scheduling, on-site and material-ledger actions, but photo check-in belongs only to the materials administrator. The task administrator handles task intake, dedup review, the task pool, task material demand, pending purchase requests, schedule dispatch and task exception closure, and does not directly enter the material ledger, photo check-in or on-site execution. The operations team lead only takes over published schedules and on-site execution: they can receive work orders, confirm workstation materials, update workstation status, request material top-ups and report on-site issues, but cannot manage tasks or materials themselves. The materials administrator maintains the per-item ledger and pending purchase requests in the materials module and does photo check-in; after check-in the system automatically refreshes the pre-release check, and the task administrator decides whether to release.
- Detailed explanations are collected in the **Role Workflow Guide (角色流程说明)** at the bottom; daily operations are done through modules and workflow jumps.
- No login and no backend needed; all state comes from local demo data.
- When connecting a real backend later, replace the demo data source first without changing the main page flows.
