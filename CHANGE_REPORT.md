# data-ops-console-demo-v2 Change Report

Baseline directory: `/Users/psibot/Documents/data-ops-console-demo`
Compared directory: `/Users/psibot/Documents/data-ops-console-demo-v2`
Generated: 2026-05-21

## Startup Status

- v2 is running at `http://127.0.0.1:4175`
- `http://127.0.0.1:4175/` returns `HTTP/1.1 200 OK`
- Port `4174` already has a service responding, so to avoid confusion with the existing instance v2 was explicitly started on `4175`.
- Test command: `node --test tests/*.test.mjs`
- Test result: all 22 tests passed.

## Overall Differences

`git diff --no-index --stat` statistics:

- 16 files or assets changed
- 4,340 lines added, 436 lines deleted
- Main changes are concentrated in:
  - `src/app.mjs`: ~2,536 lines added; the largest expansion of frontend functionality
  - `src/styles.css`: ~1,246 lines added; styles for new modules and tables/workbenches
  - `mock/mockData.mjs`: ~500 lines added; fills in task, scheduling, material, dispatch, submission, QC and exception data
  - `tests/mock-flow.test.mjs`: ~307 lines added; covers the new flows
  - `src/domain.mjs`: ~112 lines added; adds material demand, partial release and project closed-loop calculations

File-level differences:

- New in v2: `PRODUCT_REVIEW_README.md`
- New in v2: `outputs-dispatch-flow-verified.png`
- New screenshots in v2:
  - `screenshots/material-procurement-v2.png`
  - `screenshots/schedule-dispatch-compact-table.png`
  - `screenshots/schedule-dispatch-gate-table-fixed.png`
  - `screenshots/schedule-dispatch-gate-table-focused.png`
  - `screenshots/schedule-task-picker-compact-focused.png`
  - `screenshots/schedule-task-picker-compact.png`
  - `screenshots/task-pool-layout-fixed.png`
- Only in the original: `AGENTS.md`
- Text modified: `README.md`, `mock/mockData.mjs`, `src/app.mjs`, `src/domain.mjs`, `src/styles.css`, `tests/mock-flow.test.mjs`

## Core Functional Changes

### 1. Task Management upgraded from a single entry point to a full task operations center

v2 adds a complete V1 demo flow inside the **Task Management (任务管理)** module:

- Overview
- Task Pool
- Import & Dedup
- Task Review
- Dispatch Work Orders
- Upload Return
- QC Review
- Exception Closure

Related code entry points:

- New `taskOpsTabs` in `src/app.mjs`
- New `renderTaskOpsOverview`, `renderTaskOpsPool`, `renderTaskOpsImport`, `renderTaskOpsReview`, `renderTaskOpsDispatch`, `renderTaskOpsUploads`, `renderTaskOpsQuality`, `renderTaskOpsExceptions`
- New interaction handlers for candidate-task decisions, dispatch release, work-order confirmation, collection claiming, upload retry, review reopening, etc.

### 2. Scheduling & Release now driven by task bundles and material gates

The original scheduling leaned toward project-level plans and work-order status; v2 instead selects task bundles in the weekly plan and computes material demand from the task–material many-to-many relationship.

New capabilities:

- Weekly plan task details
- Task bundle selection
- Task quota editing
- Pulling next week's standby tasks forward
- Pre-release material details
- Releasing fully-kitted tasks first
- Keeping tasks with missing materials in the plan while waiting for asynchronous purchase and acceptance

Related code entry points:

- New `renderScheduleEditor` in `src/app.mjs`
- New `renderSchedulePlanTaskTable` in `src/app.mjs`
- New `materialDemandForPlan` in `src/domain.mjs`
- New `taskMaterialReady` in `src/domain.mjs`
- New `planReleaseSummary` in `src/domain.mjs`
- Extended `canReleaseWorkOrder` in `src/domain.mjs`

### 3. Materials module upgraded from status display to a purchasing workbench

v2 strengthens the material-preparation view, splitting it into queues closer to real handling: per-item ledger, pending purchase requests, photo check-in, daily stocktake, reuse rules, and reservations/shortages.

New capabilities:

- Pending purchase requests keep only two states: `Pending Purchase / Purchased` (`待采购 / 已采购`)
- Materials with an existing purchase link show **Go Purchase (去采购)**; those without show **Add Purchase Link (添加购买链接)**
- Each pending purchase request supports **Mark as Purchased (标为已采购)** and is removed from the pending list once done
- Photo check-in upload area
- Hints for reusing historical purchase links
- Weekly plan demand, inventory reservation and shortage calculation
- Display of material reuse rules

Related code entry points:

- New `renderMaterialPurchaseRequests` in `src/app.mjs`
- New `purchaseLinkForRequest` in `src/app.mjs`
- New `markPurchaseRequestPurchased` in `src/app.mjs`
- New styles such as `material-purchase-panel`, `material-purchase-item`, `purchase-request-link` in `src/styles.css`

### 4. Data submission now uploads video batches by project and task

The original already had submission and QC data; v2 adds a workbench where the operations team lead selects `project -> task` and drags videos in to submit them to QC.

New capabilities:

- Select the task to submit
- Drag-and-drop or file-picker video selection
- Generate a local video batch
- Automatically enter the QC queue
- Mark the related dispatch status as submitted

Related code entry points:

- New `renderSubmissionUploadWorkbench` in `src/app.mjs`
- New `handleSubmissionVideoFiles` in `src/app.mjs`
- New `submitTaskVideoBatch` in `src/app.mjs`
- New `enqueueSubmissionReview` in `src/app.mjs`
- New `markTaskDispatchesSubmitted` in `src/app.mjs`

### 5. Role boundaries tightened again

v2 explicitly limits the task administrator to task-operations duties: they no longer directly enter the material ledger, photo check-in, collection, upload, annotation, QC or other role duties. Pending purchase requests, as a follow-up to task material demand, are handled jointly by the task administrator and the materials administrator.

Changes:

- The task administrator's entry point is explicitly **Task Management (任务管理)**
- The task administrator can enter `task-intake`, `material-purchase`, `schedule-dispatch`
- The materials administrator only handles `materials`, `issues`
- Collectors cannot jump into the QC review page; they only see submission receipts and flow status
- The operations team lead still takes over execution for internal workstations and external vendors, but QC review permissions are further separated

Related code entry points:

- New `isCollectorReviewJump` in `src/app.mjs`
- New `openRoleModule` in `src/app.mjs`
- New role-boundary tests in `tests/mock-flow.test.mjs`

## Mock Data Model Changes

Array size comparison:

| Dataset | Original | v2 | Change |
|---|---:|---:|---:|
| projects | 3 | 3 | unchanged |
| tasks | 4 | 8 | +4 |
| schedulePlans | 2 | 3 | +1 |
| materials | 3 | 6 | +3 |
| workOrders | 2 | 4 | +2 |
| submissions | 2 | 3 | +1 |
| reviews | 2 | 3 | +1 |
| annotationJobs | 2 | 3 | +1 |
| issues | 2 | 3 | +1 |
| taskImportBatches | 0 | 3 | new |
| taskCandidates | 0 | 5 | new |
| taskMaterialLinks | 0 | 8 | new |
| taskDispatches | 0 | 3 | new |

Key new models:

- `taskImportBatches`: task import batches
- `taskCandidates`: candidate tasks pending review, including duplicate risk, matched tasks, validation errors and decision status
- `taskMaterialLinks`: task–material many-to-many relationship, supporting material-demand aggregation by task bundle
- `taskDispatches`: dispatch tasks, linking work orders, collectors, devices, completed quantity and exceptions

## Business Semantics Changes

v2's main storyline upgrades from "showing the project production chain" to "demonstrating how the task operations center closes the loop":

1. Tasks are imported from external lists, deduplicated, validated and reviewed first, then enter the task pool.
2. Scheduling selects task bundles rather than scheduling by person first.
3. Materials automatically aggregate demand by task bundle; fully-kitted tasks can be partially released.
4. After work-order release, dispatches are generated, and collectors claim and execute them.
5. The operations team lead submits video batches by project and task.
6. QC review, rejection and exception closure are in the same task operations view.

## Documentation Changes

`README.md` updates the demo positioning and page principles:

- "Frontend demo" replaces "frontend mock"
- States that the Task Management module contains the full V1 demo
- States that scheduling is centered on task bundles
- States that material preparation is an independent asynchronous queue
- States that data submission is organized by project and task
- States the narrowed task-administrator responsibilities

v2 also adds `PRODUCT_REVIEW_README.md` for product-review notes.

## Test Changes

v2 tests expand from the original flow checks to more detailed role and task-operations checks.

New or strengthened coverage:

- Every project has a concrete demo flow and referential integrity
- Weekly plans aggregate shared materials and support partial release
- Collectors cannot jump into QC review
- Materials-administrator purchase queue and photo upload
- Operations team lead submits videos by project and task
- Schedule editing is visible, and the pre-release check refreshes automatically after material acceptance
- The Task Management module contains the full task operations center demo
- Task-administrator responsibility boundaries are tightened

Run in the v2 directory:

```bash
node --test tests/*.test.mjs
```

Result: 22 passed, 0 failed.

## Notes

- Neither directory is a git repository; this report is based on `git diff --no-index` and a directory-level `diff -qr`.
- `package.json`, `index.html` and `scripts/serve.mjs` have no substantive differences; startup is unchanged.
- The `package.json` name in v2 is still `data-ops-console-demo`, not `data-ops-console-demo-v2`.
- `AGENTS.md` from the original directory was not synced to v2; if v2 also needs local collaboration rules, add it separately.
- v2 adds several screenshots and verification images; they are demo/review assets and do not affect runtime.
