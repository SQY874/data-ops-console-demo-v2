# Tabletop Workstation Data Collection Operations Platform — Design Document

## 1. Purpose

This document is for frontend and backend developers. It defines the business boundaries, core modules, data model, page capabilities and API contracts of the "tabletop workstation data collection" operations management platform.

This phase designs only the operations management platform; it does not design the full workstation client, collection app, annotation tool or QC tool. The operations platform must close the following loop:

1. Tasks enter the official task pool.
2. Operations schedules them manually in advance.
3. The system aggregates material demand from the schedule and runs a pre-release check.
4. The task administrator releases work orders.
5. Operations tracks workstation execution, data return, QC and exception closure.

Current code base:

- Module entry: `src/app.mjs`
- Business rules: `src/domain.mjs`
- Demo data: `mock/mockData.mjs`
- Test coverage: `tests/mock-flow.test.mjs`

## 2. System Scope

### 2.1 In scope for this phase

- Task management: single entry, batch import, dedup, review, official task pool.
- Manual scheduling: schedule in advance by weekly plan, date, workstation and task quantity.
- Material management: per-item materials, strong task binding, photo check-in, lightweight available quantity, release conflict gate.
- Work-order dispatch: pre-release check, partial release, generating execution work orders.
- Execution tracking: operations views workstations, collectors, completed quantity and exceptions.
- Data return and QC: operations views submission batches, QC status and rejection reasons.
- Exception closure: unified registration and handling of material, on-site, upload, QC and other issues.

### 2.2 Out of scope for this phase

- Full collector mobile execution flow.
- Automatic dispatch algorithm.

## 3. Overall Business Flow

```mermaid
flowchart LR
  A["Task enters pool"] --> B["Manual scheduling"]
  B --> C["Material availability & conflict check"]
  C --> D["Work-order release"]
  D --> E["Execution tracking"]
  E --> F["Data return & QC"]
  F --> G["Exception closure"]
  G --> B
```

Core principles:

- Whether a task can be done is decided by task review and constraint checks.
- When and at which workstation a task is done is decided by operations' manual advance scheduling.
- Whether a task can be released is decided jointly by task–material binding, material available quantity, SOP, task status and schedule conflicts.
- Materials are managed per item, not as material kits; changing a task's materials requires re-review.
- After a work order is released, the operations platform only tracks execution status; it does not host the full collection execution tool.
- Every exception must be traceable back to a task, schedule, work order, material or submission batch.

## 4. Module Breakdown

| Module | Main users | Core responsibilities | Current code |
| --- | --- | --- | --- |
| Task Center | Task administrator | Task entry, import, dedup, review, task pool | `task-intake` |
| Manual Scheduling Center | Task administrator | Weekly plans, workstation calendar, quantities, priorities | `schedule-dispatch` |
| Material Center | Materials administrator, task administrator | Per-item materials, task binding, pending purchase requests, photo check-in, schedule conflict gate | `materials` + `material-purchase` + `domain.mjs` |
| Work-Order Dispatch Center | Task administrator | Release work orders, partial release, generate dispatch tasks | `workOrders` |
| Execution Tracking Center | Operations team lead, task administrator | View workstation execution, completed quantity, exceptions | `execution` |
| Exception Closure Center | Multiple roles | Register, assign, handle, re-check and close issues | `issues` |

## 5. Task Center Design

### 5.1 Business goals

The Task Center answers three questions:

1. Where do tasks come from: single entry, Excel batch import, external system sync.
2. Can a task be done: are fields complete, is it a duplicate, do constraints pass, does it have materials and an SOP.
3. When does a task enter the official task pool: it must pass review and have a trackable status.

### 5.2 Page capabilities

#### 5.2.1 Task Management home

Entry cards:

- Task pool
- Single task entry
- Batch task import

The home page should show:

- Total tasks
- Collected tasks
- Uncollected tasks
- Tasks missing SOP
- Tasks missing materials
- Unscheduled tasks

#### 5.2.2 Single task entry

Required fields:

- Task ID
- Task name
- Standard description
- Project
- Level-1 scene
- Level-2 scene
- Action type
- Required quantity
- Target effective duration
- Materials

Optional fields:

- SOP
- Collection notes
- Failure criteria
- Reference images or videos
- External task ID

Save rules:

- Cannot save when required fields are incomplete.
- Task ID is unique within a project.
- Target effective duration must be greater than 0; it defines the effective data output target at task creation.
- Selecting materials only establishes the task–material relationship; it does not mean materials are fully kitted.
- The SOP can be added later, but tasks missing an SOP cannot be released.

#### 5.2.3 Batch task import

Import flow:

1. Upload Excel.
2. Backend parses task rows.
3. Field normalization.
4. Required-field validation.
5. Dedup.
6. Constraint check.
7. Generate candidate tasks.
8. Task administrator review.
9. After approval, enter the official task pool.

Import result statuses:

- `parsed`: parsed successfully.
- `parse_failed`: parsing failed.
- `validation_failed`: field validation failed.
- `duplicate_risk`: duplicate risk exists.
- `constraint_failed`: constraints not satisfied.
- `pending_review`: awaiting manual review.
- `approved`: in the pool.
- `rejected`: rejected.
- `needs_fix`: returned for correction.

#### 5.2.4 Official task pool

List fields:

- Collection status
- Task ID
- Task name
- Standard description
- Scene
- Action
- Required quantity
- Material status
- SOP status
- Schedule status
- Work-order status
- QC status

Filtering:

- By status
- By workstation
- By whether materials are fully kitted
- By whether the SOP is complete
- Search by task name, ID, material, SOP

Task details should show:

- Basic info
- Standard description
- SOP
- Bill of materials
- Schedule records
- Work-order records
- Submission batches
- QC records
- Related exceptions

### 5.3 Task state machines

The Task Center should use two state sets: candidate task states and official task states.

#### 5.3.1 Candidate task states

```mermaid
stateDiagram-v2
  [*] --> imported
  imported --> parse_failed
  imported --> validation_failed
  imported --> pending_review
  pending_review --> approved
  pending_review --> duplicate
  pending_review --> needs_fix
  pending_review --> rejected
  needs_fix --> pending_review
  approved --> [*]
  rejected --> [*]
  duplicate --> [*]
```

State descriptions:

| State | Name | Description |
| --- | --- | --- |
| `imported` | Imported | File received; awaiting parsing or basic parsing done |
| `parse_failed` | Parse failed | File format or field parsing failed |
| `validation_failed` | Field failed | Required fields missing or malformed |
| `pending_review` | Pending review | Task administrator can decide whether to admit to the pool |
| `approved` | Approved | Converted to an official task |
| `duplicate` | Duplicate | Duplicates an existing task; cannot enter the pool |
| `needs_fix` | Needs fix | Returned to submitter for correction |
| `rejected` | Rejected | Explicitly not to be done |

#### 5.3.2 Official task states

```mermaid
stateDiagram-v2
  [*] --> ready_to_schedule
  ready_to_schedule --> scheduled
  ready_to_schedule --> blocked
  scheduled --> material_checking
  material_checking --> releasable
  material_checking --> blocked
  releasable --> dispatched
  dispatched --> collecting
  collecting --> submitted
  submitted --> reviewing
  reviewing --> completed
  reviewing --> rejected
  rejected --> ready_to_schedule
  blocked --> ready_to_schedule
  scheduled --> paused
  paused --> scheduled
  scheduled --> canceled
  canceled --> [*]
  completed --> [*]
```

Suggested official states:

| State | Name | Entry condition |
| --- | --- | --- |
| `ready_to_schedule` | Schedulable | Task approved, basic fields complete |
| `blocked` | Blocked | Missing materials, missing SOP, constraint failed or manually paused |
| `scheduled` | Scheduled | Added to a schedule plan |
| `material_checking` | Checking materials | System aggregates material demand after the schedule is saved |
| `releasable` | Releasable | Materials, SOP and task status all pass |
| `dispatched` | Dispatched | Work order or dispatch task generated |
| `collecting` | Collecting | Being executed at a workstation |
| `submitted` | Submitted | Submission batch created |
| `reviewing` | In QC | Batch has entered QC |
| `rejected` | QC rejected | QC failed; needs re-collection, rework or correction |
| `completed` | Completed | QC passed and counted toward completed quantity |
| `paused` | Paused | Manually paused or blocked by an exception |
| `canceled` | Canceled | No longer executed |

### 5.4 Backend data model

#### 5.4.1 `task_import_batch`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Import batch ID |
| `project_id` | string | Project ID |
| `source_type` | string | Excel, API, manual |
| `file_name` | string | Original file name |
| `submitted_by` | string | Submitter |
| `status` | string | Batch status |
| `total_count` | number | Total rows |
| `candidate_count` | number | Candidate count |
| `duplicate_count` | number | Duplicate count |
| `error_count` | number | Error count |
| `created_at` | datetime | Created at |

#### 5.4.2 `task_candidate`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Candidate task ID |
| `batch_id` | string | Import batch ID |
| `project_id` | string | Project ID |
| `external_task_id` | string | External task ID |
| `title` | string | Task name |
| `standard_description` | text | Standard description |
| `scene_l1` | string | Level-1 scene |
| `scene_l2` | string | Level-2 scene |
| `action` | string | Action type |
| `required_quota` | number | Required quantity |
| `duplicate_risk` | string | High, medium, low |
| `matched_task_id` | string | Matched existing task |
| `similarity` | number | Similarity |
| `validation_errors` | json | Field errors |
| `constraint_status` | string | Constraint check status |
| `constraint_score` | number | Constraint score |
| `material_match_status` | string | Material match status |
| `status` | string | Candidate task status |
| `review_decision` | string | Review decision |
| `review_reason` | text | Review reason |

#### 5.4.3 `task`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Task ID |
| `project_id` | string | Project ID |
| `external_task_id` | string | External task ID |
| `title` | string | Task name |
| `standard_description` | text | Standard description |
| `scene_l1` | string | Level-1 scene |
| `scene_l2` | string | Level-2 scene |
| `action` | string | Action type |
| `required_quota` | number | Total required quantity |
| `target_effective_hours` | number | Target effective duration, in hours |
| `status` | string | Official task status |
| `constraint_status` | string | Constraint status |
| `material_status` | string | Material status |
| `sop_status` | string | SOP status |
| `source` | string | Source |
| `created_by` | string | Creator |
| `created_at` | datetime | Created at |
| `updated_at` | datetime | Updated at |

#### 5.4.4 `task_sop`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | SOP ID |
| `task_id` | string | Task ID |
| `content` | text | SOP content |
| `version` | number | Version |
| `status` | string | Draft, active, deprecated |
| `updated_by` | string | Updated by |
| `updated_at` | datetime | Updated at |

### 5.5 Recommended APIs

#### Query the task pool

`GET /api/tasks`

Query parameters:

| Parameter | Description |
| --- | --- |
| `project_id` | Project ID |
| `status` | Task status |
| `material_status` | Material status |
| `sop_status` | SOP status |
| `station_id` | Workstation ID |
| `keyword` | Search keyword |
| `page` | Page number |
| `page_size` | Items per page |

Key response fields:

```json
{
  "items": [],
  "total": 0,
  "summary": {
    "ready_to_schedule": 0,
    "scheduled": 0,
    "blocked": 0,
    "missing_sop": 0,
    "missing_material": 0
  }
}
```

#### Create a single task

`POST /api/tasks`

Backend validation:

- `id`, or the system-generated ID, must be unique.
- `title`, `standard_description`, `project_id`, `target_effective_hours` are required.
- `target_effective_hours` must be greater than 0.
- If materials are bound, verify they exist.
- Initial status is `ready_to_schedule` or `blocked` depending on field completeness.

#### Import tasks

`POST /api/task-import-batches`

Response:

```json
{
  "batch_id": "import-20260520-vn",
  "status": "pending_review",
  "total_count": 100,
  "candidate_count": 92,
  "error_count": 8
}
```

#### Review a candidate task

`POST /api/task-candidates/{id}/decision`

Request body:

```json
{
  "decision": "approved",
  "reason": "Fields complete, not a duplicate; can enter the task pool"
}
```

Backend behavior:

- `approved`: create an official task.
- `duplicate`: record the matched task; do not create an official task.
- `needs_fix`: return to the correction queue.
- `rejected`: terminate.

## 6. Manual Scheduling Center Design

### 6.1 Business goals

The Manual Scheduling Center answers four questions:

1. Which tasks to do this week.
2. How much of each task to do this week.
3. Which tasks go on which day and at which workstation.
4. Which tasks already meet release conditions and which are blocked by materials or SOP.

No automatic dispatch in this phase. The system only provides validation, aggregation, risk warnings and batch helpers; the final schedule is confirmed manually by the task administrator.

### 6.2 Page capabilities

#### 6.2.1 Weekly plan list

Fields:

- Plan name
- Date range
- Project
- Number of planned tasks
- Weekly target quantity
- Estimated hours
- Capacity limit
- Releasable task count
- Tasks waiting on materials
- Status

Actions:

- Create plan
- Edit plan
- Close plan
- View pre-release check

#### 6.2.2 Weekly plan editing

Editable fields:

- Plan name
- Start date
- End date
- Daily available capacity
- Default executing team
- Task bundle
- Weekly target quantity per task
- Priority per task
- Estimated hours per task

Task selection rules:

- Only show tasks in the official pool that are schedulable or fixable.
- Canceled and completed tasks are hidden by default.
- Tasks already in another open plan must show a conflict warning.
- Tasks missing materials or SOP can be added to the plan but cannot be released.

#### 6.2.3 Workstation calendar

Dimensions:

- Rows: dates.
- Columns: workstations.
- Cells: schedule details.

Supported actions:

- Assign a task to a date and workstation.
- Change a task's date.
- Change a task's workstation.
- Modify the day's target quantity.
- Mark as paused.
- View material and SOP blocking reasons.

The current demo stores `assignedStation` and `scheduledDate` on the task object. The production backend should not do this, because a task may be executed across multiple days and workstations. The production model should use a separate `schedule_assignment`.

#### 6.2.4 Pre-release check

Check items:

- Is the task in the official task pool.
- Does the task have an active SOP.
- Has the task's constraint check passed.
- Has the task been matched to materials.
- Has the task–material binding been approved.
- Have the materials been photo-checked-in with an available quantity.
- Does the available material quantity meet this plan's demand.
- Does usage of the same material on the same date across different workstations exceed the available quantity.
- Is the task occupied by another open work order.
- Are there workstation schedule conflicts.

Check results:

- `releasable`: everything can be released.
- `partially_releasable`: some tasks can be released.
- `blocked`: everything is blocked.

### 6.3 Schedule state machine

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> checking
  checking --> blocked
  checking --> partially_releasable
  checking --> releasable
  blocked --> checking
  partially_releasable --> released
  releasable --> released
  released --> in_progress
  in_progress --> completed
  in_progress --> paused
  paused --> in_progress
  in_progress --> closed
  completed --> closed
  closed --> [*]
```

State descriptions:

| State | Name | Description |
| --- | --- | --- |
| `draft` | Draft | Editable; no formal check yet |
| `checking` | Checking | Material, SOP and workstation conflict checks running |
| `blocked` | Not releasable | No task meets release conditions |
| `partially_releasable` | Partially releasable | Some tasks can be released first |
| `releasable` | Releasable | All tasks meet release conditions |
| `released` | Released | Work orders generated |
| `in_progress` | In progress | Work orders have started executing |
| `paused` | Paused | Manually paused or blocked by an exception |
| `completed` | Completed | Plan target completed |
| `closed` | Closed | Plan archived |

### 6.4 Backend data model

#### 6.4.1 `schedule_plan`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Schedule plan ID |
| `project_id` | string | Project ID |
| `title` | string | Plan name |
| `start_date` | date | Start date |
| `end_date` | date | End date |
| `daily_capacity_quota` | number | Daily available capacity |
| `capacity_hours` | number | Available hours |
| `planned_quota` | number | Total planned quantity |
| `planned_hours` | number | Estimated hours |
| `default_executor` | string | Default executing team |
| `status` | string | Plan status |
| `created_by` | string | Creator |
| `created_at` | datetime | Created at |

#### 6.4.2 `schedule_plan_item`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Plan item ID |
| `plan_id` | string | Plan ID |
| `task_id` | string | Task ID |
| `weekly_quota` | number | Weekly target quantity |
| `priority` | string | High, medium, low |
| `planned_hours` | number | Estimated hours |
| `readiness_status` | string | Releasable, waiting on materials, missing SOP, blocked |
| `block_reason` | text | Blocking reason |

Difference between `schedule_plan_item.id` and `task_id`:

- `task_id` is the task master-data ID, representing a long-lived collection task, e.g. "Sort mugs by color".
- `schedule_plan_item.id` is the plan-line ID generated when a task is placed into a schedule plan; it represents this one scheduling arrangement within that plan only.
- The same `task_id` can appear in multiple weekly plans; the target quantity, priority, estimated hours and blocking reason may differ in each plan.
- The workstation calendar's `schedule_assignment` should link to a specific `schedule_plan_item.id`, so it is clear which scheduling round it belongs to, rather than linking only to task master data.

Example:

```text
task_id = task-vn-003
task name = Sort mugs by color

schedule_plan_item.id = item-week21-001
plan_id = plan-week-21
task_id = task-vn-003
weekly_quota = 120

schedule_plan_item.id = item-week22-008
plan_id = plan-week-22
task_id = task-vn-003
weekly_quota = 200
```

#### 6.4.3 `schedule_assignment`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Schedule detail ID |
| `plan_id` | string | Plan ID |
| `plan_item_id` | string | Plan item ID |
| `task_id` | string | Task ID |
| `station_id` | string | Workstation ID |
| `scheduled_date` | date | Scheduled date |
| `target_quota` | number | Target quantity for the day |
| `estimated_hours` | number | Estimated hours |
| `status` | string | Unreleased, released, in progress, paused, completed, canceled |

#### 6.4.4 `workstation`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Workstation ID |
| `project_id` | string | Project ID |
| `name` | string | Workstation name |
| `team` | string | Team |
| `status` | string | Available, disabled, under maintenance |
| `capacity_quota_per_day` | number | Daily capacity |

### 6.5 Core scheduling rules

#### 6.5.1 Plan save rules

- Plan name, start date, end date and daily available capacity are required.
- End date cannot be earlier than start date.
- At least one task must be selected.
- Each task's weekly target quantity must be greater than 0.
- A plan can be saved with blocked tasks, but the blocking reason must be stated.

#### 6.5.2 Workstation assignment rules

- Multiple tasks can be scheduled at the same workstation on the same date, but total estimated hours cannot exceed the workstation's daily capacity.
- The same task can be split across multiple dates or workstations.
- Within one plan, the sum of all `schedule_assignment.target_quota` cannot exceed that task's `weekly_quota`.
- Released schedule details cannot be deleted directly; they can only be canceled or adjusted, generating a change record.

#### 6.5.3 Release rules

- Only `releasable` plan items can be released.
- When `partially_releasable`, only release the items that meet the conditions.
- Items missing materials, missing SOP or failing constraints remain in the plan.
- After photo check-in completes, the system recalculates releasability and same-day workstation conflicts.
- After a task's materials change it must be re-reviewed and cannot be released until approved.
- Release generates a `work_order` and `work_order_item`s.

#### 6.5.4 Material demand and conflict calculation

Task–material binding definition:

```text
Materials needed for one workstation to execute a task = task_material_binding.required_quantity
```

Pre-release conflict check definition:

```text
Same-day, same-workstation material demand = max(required_quantity of this material across all tasks at this workstation on this date)
Same-day total material demand = sum(same-day, same-workstation demand across all workstations on that date)
If same-day total material demand > material_availability.available_quantity, the material is in conflict
```

Default rules:

- Multiple tasks at the same workstation on the same date are assumed to run sequentially, so take the maximum demand for a material rather than summing.
- Tasks at different workstations on the same date may run in parallel, so demand for the same material is summed across workstations.
- Different dates do not conflict by default.
- If morning/afternoon or hourly scheduling is supported later, replace "date" with "time slot" and keep the same formula.

The current code already has approximate weekly-plan material demand logic: `materialDemandForPlan(plan, materials, taskMaterialLinks)`. The production backend needs to add date- and workstation-level conflict checks on top of it.

### 6.6 Recommended APIs

#### Query weekly plans

`GET /api/schedule-plans`

Query parameters:

| Parameter | Description |
| --- | --- |
| `project_id` | Project ID |
| `status` | Plan status |
| `start_date` | Start date |
| `end_date` | End date |

#### Create a plan

`POST /api/schedule-plans`

Request body:

```json
{
  "project_id": "vn-tabletop",
  "title": "Tabletop workstation collection, week 21 schedule",
  "start_date": "2026-05-22",
  "end_date": "2026-05-28",
  "daily_capacity_quota": 160,
  "default_executor": "Shijingshan Team 1"
}
```

#### Save plan items

`PUT /api/schedule-plans/{plan_id}/items`

Request body:

```json
{
  "items": [
    {
      "task_id": "task-vn-002",
      "weekly_quota": 180,
      "priority": "medium",
      "planned_hours": 43
    }
  ]
}
```

#### Save workstation calendar assignments

`PUT /api/schedule-plans/{plan_id}/assignments`

Request body:

```json
{
  "assignments": [
    {
      "task_id": "task-vn-002",
      "station_id": "station-01",
      "scheduled_date": "2026-05-22",
      "target_quota": 60,
      "estimated_hours": 14
    }
  ]
}
```

#### Run the pre-release check

`POST /api/schedule-plans/{plan_id}/release-check`

Response:

```json
{
  "status": "partially_releasable",
  "total_task_count": 5,
  "ready_task_count": 3,
  "blocked_task_count": 2,
  "blocked_items": [
    {
      "task_id": "task-vn-001",
      "reason": "Mug not photo-checked-in or insufficient available quantity"
    }
  ],
  "material_rows": [],
  "material_conflicts": [
    {
      "material_id": "mat-cup-001",
      "material_name": "Mug",
      "scheduled_date": "2026-05-22",
      "available_quantity": 1,
      "required_quantity": 2,
      "conflict_stations": ["station-01", "station-02"],
      "reason": "Usage across different workstations on the same date exceeds available quantity"
    }
  ]
}
```

#### Release a plan

`POST /api/schedule-plans/{plan_id}/release`

Request body:

```json
{
  "release_mode": "ready_only",
  "task_ids": ["task-vn-002", "task-vn-003", "task-vn-006"]
}
```

Backend behavior:

- Verify the selected tasks are still releasable.
- Create the work order.
- Create work-order items.
- Create material reservation records.
- Update plan item statuses.
- Write an operation log.

## 7. Material Center Design

### 7.1 Business goals

The Material Center is not a full inventory system; it is the release-gate module of the collection operations platform. It answers four questions:

1. Which individual materials each task needs.
2. Whether the materials bound to a task have been approved.
3. Whether materials have been photo-checked-in and have an available quantity.
4. Whether the current schedule causes the same material to conflict across workstations.

No heavy inventory features in this phase: no storage locations, inbound/outbound slips, returns, shrinkage or vendor settlement. Material quantities only serve release decisions and workstation material lists.

### 7.2 Confirmed design principles

- Materials are managed per item, not as kits.
- The inventory model is lightweight, caring only about the available quantity, operational status and photo check-in records needed for the release gate.
- Check-in is a one-time "photo submission" event, not a main material status; a successful photo check-in increases the available quantity.
- Tasks and materials are strongly bound; changing a task's materials requires re-review.
- When executing a task, the workstation needs to see the task's bill of materials.
- Usage of the same material on the same date across different workstations cannot exceed the available quantity.
- Multiple tasks at the same workstation on the same date run sequentially by default and can share the same material.
- Material demand quantity comes from `required_quantity` on the task binding, because some tasks need several of the same item.

### 7.3 Page capabilities

#### 7.3.1 Per-item material ledger

List fields:

- Material ID
- Material name
- Unit
- Available quantity
- Material status
- Material image
- Latest check-in time
- Today's usage
- Future plans
- Owner
- Remarks

Filtering:

- Search by material name or ID.
- Filter by material status.
- Filter by owner.
- Filter by whether bound to tasks.

No complex storage locations or inventory ledger need to be shown in this phase. The backend can keep operation logs, but the frontend only shows what operations needs for decisions.

#### 7.3.2 Task–material binding

The task detail page should show the bill of materials:

- Material name
- Quantity required by the task
- Required or optional
- Binding version
- Review status
- Image or example
- Notes

Binding rules:

- A task can bind multiple individual materials.
- A task can bind multiple units of the same material, expressed via `required_quantity`.
- Once a task is approved, the current material binding version is considered part of the task definition.
- Adding, removing or replacing materials must create a new binding version and set the task to "needs re-review".
- Until the binding re-review passes, the task cannot be released.

#### 7.3.3 Pending purchase requests

Entry name: **Pending Purchase Requests (待采购需求)**

Users: task administrator, materials administrator.

State rules:

- Materials in pending purchase requests have only two states: `Pending Purchase / Purchased` (`待采购 / 已采购`).
- `Pending Purchase` means not yet bought and must still be handled.
- Clicking **Mark as Purchased (标为已采购)** changes the state to `Purchased` and the material disappears from the pending purchase list.
- Photo check-in is a later check-in action, not a third state in the pending purchase list.

Purchase link rules:

- If the material was bought before and the purchase request or the material ledger already has a `purchase_link`, the list shows a **Go Purchase (去采购)** button that opens the link in a new window.
- If the material has no previous purchase link, the list shows an **Add Purchase Link (添加购买链接)** button; after adding a link you can **Go Purchase**.
- New material demand from creation, import or task material edits defaults to `Pending Purchase` with an empty purchase link.

List fields:

- Material name
- Source task
- Required quantity
- Source type
- Needed-by check-in date
- Owner
- Purchase link action
- Mark-as-purchased action

#### 7.3.4 Photo check-in

Check-in uses a single entry point, without distinguishing "restocking an existing material" from "first check-in of a new material". A successful submission means the material is checked in; there is no separate "pending check-in / checked-in" main status.

Entry name: **Photo Check-in (拍照入库)**

Form fields:

| Field | Required | Description |
| --- | --- | --- |
| `material_name` | Required | Search existing material names; if none exists, a new material is created automatically on submit |
| `inbound_quantity` | Required | Quantity checked in this time; must be greater than 0 |
| `photos` | Required | At least 1; supports taking a photo or uploading |
| `remark` | Optional | Additional notes |
| `submitted_by` | Automatic | Current logged-in user |

Interaction rules:

- The user searches existing materials in the material-name input.
- On a match, select the existing material and check in.
- With no results, allow creating a new material directly with the entered name.
- New materials do not require specs; the default unit can be `piece` (`件`) and the material owner can maintain it later if needed.
- Taking or uploading a photo is required; cannot submit without a photo.
- On success, create a check-in record and increase the material's `available_quantity`.
- On success, the system recalculates material status, schedule conflicts and the pre-release check.

Frontend photo capture can use a lightweight file input:

```html
<input type="file" accept="image/*" capture="environment" />
```

On desktop this behaves as an image upload; on mobile it can open the camera directly.

#### 7.3.5 Material operational status

The main material status reflects operational availability, not the purchasing or check-in stage.

| State | Name | Description | Usable for release? |
| --- | --- | --- | --- |
| `idle` | Idle | Has available quantity; no current schedule or usage reservation | Yes |
| `planned` | Planned | Reserved by future schedules or pending work orders | Depends on remaining available quantity |
| `in_use` | In use | A workstation task is using this material on the current date | Depends on remaining available quantity |
| `need_replenishment` | Needs replenishment | Quantity needed by current or future schedules exceeds the available quantity | No, or only partial release |
| `unavailable` | Unavailable | Manually disabled, untrustworthy, or problems with photos/info | No |

The status should preferably be computed by the system:

- When `available_quantity <= 0` and there is schedule demand, show `need_replenishment`.
- When there is a same-day cross-workstation material conflict, show `need_replenishment` with the conflict date and workstations.
- When a workstation is using it on the current date, show `in_use`.
- When reserved by future schedules or pending work orders, show `planned`.
- When there is available quantity and no reservation, show `idle`.
- When manually disabled, show `unavailable` and block release.

#### 7.3.5 Schedule material check

The scheduling page and pre-release check page should show:

- Materials needed by tasks in the plan.
- Available quantity of each material.
- Workstation usage per date.
- Conflict dates.
- Conflict workstations.
- Blocking reasons.

Example:

| Date | Workstation | Task | Material | Required quantity | Decision |
| --- | --- | --- | --- | --- | --- |
| 2026-05-22 | Station 01 | Task A | Mug | 1 | Allowed |
| 2026-05-22 | Station 02 | Task B | Mug | 1 | Conflict if available mugs = 1 |
| 2026-05-22 | Station 01 | Task A + Task B | Mug | max(1, 1) | Allowed; sequential at the same workstation |
| 2026-05-22 | Station 03 | Task C | Mug | 3 | Needs at least 3 mugs |

#### 7.3.6 Work-order material snapshot

After a task is released to a workstation, a material snapshot must be frozen. The snapshot is used for workstation display and does not change automatically when material master data is later modified.

Snapshot fields:

- Task ID
- Work order ID
- Workstation ID
- Material ID
- Material name
- Quantity
- Image
- Notes
- Binding version

### 7.4 Material state machines

#### 7.4.1 Per-item material operational status

```mermaid
stateDiagram-v2
  [*] --> idle
  idle --> planned
  planned --> in_use
  in_use --> idle
  planned --> need_replenishment
  idle --> need_replenishment
  in_use --> need_replenishment
  need_replenishment --> idle
  idle --> unavailable
  planned --> unavailable
  in_use --> unavailable
  need_replenishment --> unavailable
  unavailable --> idle
```

Notes:

- `idle`, `planned`, `in_use` and `need_replenishment` are mainly computed by the system from available quantity, schedules and work-order reservations.
- `unavailable` can be set manually, for disabling, untrustworthy photos, materials not meeting task requirements, etc.
- Photo check-in is not a state transition; it increases the available quantity and triggers a status recalculation.

#### 7.4.2 Task–material binding status

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_review
  pending_review --> approved
  pending_review --> rejected
  approved --> needs_review
  needs_review --> pending_review
  rejected --> draft
```

Binding state descriptions:

| State | Name | Description |
| --- | --- | --- |
| `draft` | Draft | Task being created or edited |
| `pending_review` | Pending review | Waiting for the task administrator to confirm the material binding |
| `approved` | Approved | Can take part in the pre-release check |
| `needs_review` | Needs re-review | Task materials changed and need re-review |
| `rejected` | Rejected | Material binding does not meet task requirements |

### 7.5 Backend data model

#### 7.5.1 `material`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Material ID |
| `project_id` | string | Project ID |
| `name` | string | Material name |
| `unit` | string | Unit |
| `image_url` | string | Material image |
| `owner` | string | Owner |
| `status` | string | Idle, planned, in use, needs replenishment, unavailable |
| `available_quantity` | number | Quantity available for release |
| `latest_inbound_at` | datetime | Latest check-in time |
| `latest_photo_url` | string | Latest check-in photo |
| `remark` | text | Remarks |

#### 7.5.2 `task_material_binding`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Binding ID |
| `task_id` | string | Task ID |
| `material_id` | string | Material ID |
| `required_quantity` | number | Quantity of this material needed for one workstation to execute the task |
| `is_required` | boolean | Whether required |
| `binding_version` | number | Binding version |
| `review_status` | string | Draft, pending review, approved, needs re-review, rejected |
| `reviewed_by` | string | Reviewer |
| `reviewed_at` | datetime | Review time |
| `review_reason` | text | Review reason |

#### 7.5.3 `material_schedule_lock`

A lightweight reservation record used for the pre-release check and released work-order reservations; it does not serve as a full inventory ledger.

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Reservation ID |
| `project_id` | string | Project ID |
| `material_id` | string | Material ID |
| `schedule_date` | date | Scheduled date |
| `station_id` | string | Workstation ID |
| `task_id` | string | Task ID |
| `plan_id` | string | Schedule plan ID |
| `work_order_id` | string | Work order ID |
| `quantity` | number | Reserved quantity |
| `source` | string | Schedule, work order |
| `status` | string | Expected reservation, released reservation, canceled |

#### 7.5.4 `material_inbound_record`

The check-in record is an event table recording photo check-in actions; it is not the main material status.

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Check-in record ID |
| `project_id` | string | Project ID |
| `material_id` | string | Material ID |
| `material_name` | string | Material name at submission |
| `inbound_quantity` | number | Quantity checked in this time |
| `photo_urls` | json | Check-in photos, at least 1 |
| `remark` | text | Remarks |
| `submitted_by` | string | Submitter |
| `submitted_at` | datetime | Submission time |

#### 7.5.5 `work_order_material_snapshot`

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Snapshot ID |
| `work_order_id` | string | Work order ID |
| `task_id` | string | Task ID |
| `station_id` | string | Workstation ID |
| `material_id` | string | Material ID |
| `material_name` | string | Material name at release |
| `quantity` | number | Quantity at release |
| `image_url` | string | Image at release |
| `binding_version` | number | Task–material binding version |

### 7.6 Material conflict algorithm

Inputs:

- Schedule plan.
- Schedule details.
- Task–material bindings.
- Material available quantities.

Steps:

1. Find all non-canceled `schedule_assignment`s in the plan.
2. Use `task_id` to find approved `task_material_binding`s.
3. Group by `scheduled_date + material_id + station_id`.
4. For each group, take that workstation's maximum `required_quantity` for the material on that day.
5. Then sum across all workstations by `scheduled_date + material_id`.
6. If the summed demand exceeds `material.available_quantity`, a conflict is raised.

Pseudocode:

```text
for each date, material:
  total_required = 0
  for each station on date:
    station_required = max(required_quantity of tasks on this station/date/material)
    total_required += station_required
  if total_required > available_quantity:
    block release
```

### 7.7 Recommended APIs

#### Query the material list

`GET /api/materials`

Query parameters:

| Parameter | Description |
| --- | --- |
| `project_id` | Project ID |
| `status` | Material status |
| `keyword` | Name, ID |
| `owner` | Owner |

#### Photo check-in

`POST /api/material-inbounds`

Request body:

```json
{
  "project_id": "vn-tabletop",
  "material_name": "Mug",
  "inbound_quantity": 3,
  "photo_urls": ["https://example.com/materials/cup-inbound-001.jpg"],
  "remark": "First check-in of white mugs"
}
```

Backend behavior:

- First search existing materials by project and material name.
- On a match, create a check-in record for that material.
- With no match, create a new material with default unit `piece` (`件`); the initial status is recalculated by the system.
- Add the check-in quantity to `material.available_quantity`.
- At least 1 photo; reject the submission without photos.
- After submission, recalculate material operational status, schedule conflicts and the pre-release check.

#### Save task–material bindings

`PUT /api/tasks/{task_id}/material-bindings`

Request body:

```json
{
  "bindings": [
    {
      "material_id": "mat-cup-001",
      "required_quantity": 3,
      "is_required": true
    }
  ],
  "change_reason": "Task needs 3 mugs"
}
```

Backend behavior:

- Create a new binding version.
- Set the task–material binding status to `needs_review` or `pending_review`.
- Recalculate the pre-release check for unreleased schedules.
- Released work orders are not modified automatically.

#### Review task–material bindings

`POST /api/tasks/{task_id}/material-bindings/{binding_version}/review`

Request body:

```json
{
  "decision": "approved",
  "reason": "Materials match the task SOP"
}
```

#### Run the material conflict check

`POST /api/schedule-plans/{plan_id}/material-conflict-check`

Response:

```json
{
  "status": "blocked",
  "conflicts": [
    {
      "material_id": "mat-cup-001",
      "material_name": "Mug",
      "scheduled_date": "2026-05-22",
      "available_quantity": 1,
      "required_quantity": 2,
      "stations": [
        {
          "station_id": "station-01",
          "required_quantity": 1,
          "task_ids": ["task-a"]
        },
        {
          "station_id": "station-02",
          "required_quantity": 1,
          "task_ids": ["task-b"]
        }
      ]
    }
  ]
}
```

## 8. Frontend / Backend Responsibilities

### 8.1 Frontend focus

- Task pool table: filtering, sorting, detail drawer.
- Single task entry form: required-field validation, material search and selection.
- Batch import page: batch list, candidate task review.
- Weekly plan editor: task selection, target quantity, priority, capacity estimation.
- Workstation calendar: dates, workstations, drag-and-drop or quick adjustment of schedule details.
- Material ledger: per-item materials, available quantity, operational status, bound tasks, latest check-in photo.
- Photo check-in: single entry that supports searching existing materials and creating a new material by name when not found.
- Task bill of materials: binding version, required quantity, review status.
- Pre-release check page: releasable, waiting on materials, missing SOP, reasons for same-day workstation material conflicts.

### 8.2 Backend focus

- Task state transitions must be controlled by the backend.
- Import, dedup and constraint checks need async jobs or batch processing.
- Schedule saving, material demand calculation and the pre-release check must be idempotent.
- Task–material binding changes must be versioned and trigger task re-review.
- Photo check-in must create a check-in record containing at least the material name, check-in quantity and photo.
- Material status should preferably be computed by the system from available quantity, schedule reservations and usage.
- Material conflict checks must be computed by date, workstation and task-required quantity.
- Work-order release needs transactional protection.
- Schedule details cannot be physically deleted after release.
- A material snapshot must be frozen when a work order is released.
- All key actions write audit logs.

## 9. Open Questions

1. Are there a fixed 12 workstations, or can each project configure a different number?
2. Is the task target quantity "number of videos", "number of action repetitions" or "number of valid samples"?
3. Must SOPs be versioned and frozen into work orders?
4. Does the work-order material snapshot use the latest check-in photo, or can the material owner maintain a separate main image?
5. Who reviews task–material bindings: the task administrator alone, or jointly with the material owner?
6. After a work order is released, may operations change the schedule directly, or must it go through a change request?
7. After QC rejection, does the task go back to the original plan for re-collection, or is a new re-collection task generated?
