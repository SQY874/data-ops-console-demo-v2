# Data Collection Operations Management System — Backend Database Implementation Plan (VN/Tabletop MVP)

## 1. Purpose

This document defines the backend database implementation plan for the VN/Tabletop desktop-workstation collection MVP. The database defaults to MySQL. The goal is for the backend to be able to create tables, implement APIs, control state transitions and run pre-release validation based on this document.

This document covers only the VN/Tabletop desktop-workstation collection main path. It does not consider GoPro or Pico, and does not design outsourced vendor delivery, a separate data submission page, the Pico trial-collection flow or a full annotation/QC workbench.

## 2. MVP Business Flow

```text
Task import/submission
  -> Task review/dedup
  -> Schedulable task pool
  -> Long-term scheduling
  -> Short-term/shift/workstation scheduling
  -> Automatic pre-release check
  -> Work-order release
  -> Workstation execution
  -> Result return/statistics
```

Core principles:

- Tasks, materials, schedules, work orders and execution results all go into the platform's MySQL database.
- Feishu is used only for login, notifications or collaboration entry points, not as the source of material or task master data.
- The pre-release check is generated automatically by the backend; blocking items cannot be released, and minor risks can be confirmed to proceed by a role with permission.
- On-site execution is organized by workstation and shift; collectors do not claim tasks manually.
- VN/Tabletop results flow back from workstation execution or the existing data platform; no separate upload/submission page is designed.
- Exceptions only support lightweight registration, assignment and closing, not a complex issue-routing system.

## 3. MySQL Conventions

| Item | Convention |
| --- | --- |
| Table and column names | Use `snake_case` |
| Primary keys | Use `VARCHAR(64)` business IDs, compatible with the current demo data |
| Timestamps | Use `DATETIME(3)` |
| Dates | Use `DATE` |
| Quantities | Integer quantities use `INT`; effective durations and progress use `DECIMAL(10,2)` |
| Extension fields | Use MySQL `JSON` |
| Soft delete | No soft delete by default in the MVP; released business data is canceled via status |

Common columns:

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Primary key |
| `created_at` | `DATETIME(3)` | Created at |
| `updated_at` | `DATETIME(3)` | Updated at |
| `created_by` | `VARCHAR(64)` | Creator; required for key operation tables |
| `updated_by` | `VARCHAR(64)` | Last updater; recommended for key operation tables |

## 4. Data Domain Overview

| Data domain | Tables |
| --- | --- |
| Projects, accounts, teams | `project`, `project_setting`, `team`, `account`, `account_scope`, `workstation` |
| Task intake | `task_import_batch`, `task_candidate`, `task`, `task_sop` |
| Material master data | `material`, `task_material_binding`, `material_purchase_request`, `material_inbound_record`, `material_schedule_lock` |
| Long-/short-term scheduling | `schedule_plan`, `schedule_plan_item`, `schedule_assignment` |
| Release check and work orders | `release_check`, `release_check_item`, `work_order`, `work_order_item`, `work_order_material_snapshot` |
| Workstation execution and return | `station_execution_record`, `execution_progress_log`, `result_sync_batch`, `task_result_metric` |
| Lightweight issues and audit | `issue`, `issue_attachment`, `operation_audit_log` |

Key relationships:

- `task_candidate` is a review candidate after import, not an official task; a `task` is created after approval.
- `task` is task master data and can enter different schedules multiple times.
- `schedule_plan_item` is the plan line created when a task enters a long-term plan.
- `schedule_assignment` is a short-term schedule detail for a specific date, shift and workstation.
- `work_order_item` is generated from released schedule details and cannot be physically deleted after release.
- `work_order_material_snapshot` freezes the bill of materials at release time and does not change automatically when material master data is later modified.

## 5. Projects, Accounts, Teams

### 5.1 `project`

Project master data. The MVP has only the VN/Tabletop project by default, but the project dimension is kept for permission and statistics isolation.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Project ID |
| `name` | `VARCHAR(128)` | Project name |
| `kind` | `VARCHAR(32)` | Project type, fixed as `station` |
| `status` | `VARCHAR(32)` | `active`, `paused`, `closed` |
| `owner_account_id` | `VARCHAR(64)` | Project owner |
| `target_effective_hours` | `DECIMAL(10,2)` | Project target effective duration |
| `remark` | `TEXT` | Remarks |

Suggested index: `idx_project_status(status)`.

### 5.2 `project_setting`

Project rules and release-gate configuration.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Setting ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `rule_version` | `VARCHAR(32)` | Rule version |
| `default_task_effective_hours` | `DECIMAL(10,2)` | Default per-task target effective duration |
| `single_collection_duration_minutes` | `INT` | Per-session collection duration |
| `min_task_effective_hours` | `DECIMAL(10,2)` | Per-task minimum target |
| `max_task_effective_hours` | `DECIMAL(10,2)` | Per-task maximum target |
| `release_gate_config` | `JSON` | Release-gate configuration |
| `capacity_config` | `JSON` | Capacity configuration |
| `task_type_standards` | `JSON` | Task-type limit standards |
| `status` | `VARCHAR(32)` | `active`, `archived` |

Suggested constraint: each project can have only one `active` configuration.

### 5.3 `team`

Operations team or crew.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Team ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `name` | `VARCHAR(128)` | Team name |
| `leader_account_id` | `VARCHAR(64)` | Group lead account ID |
| `status` | `VARCHAR(32)` | `active`, `disabled` |
| `remark` | `TEXT` | Remarks |

Suggested index: `idx_team_project(project_id, status)`.

### 5.4 `account`

Platform accounts. Task administrators, group leads and management prefer Feishu login; collectors can use platform username and password.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Account ID |
| `account_code` | `VARCHAR(64)` | Account or employee number |
| `name` | `VARCHAR(128)` | Name |
| `role` | `VARCHAR(32)` | `management`, `task_admin`, `team_lead`, `collector`, `material_admin`, `qc_viewer` |
| `team_id` | `VARCHAR(64)` | Team |
| `manager_account_id` | `VARCHAR(64)` | Supervising group lead or manager |
| `login_type` | `VARCHAR(32)` | `feishu`, `password` |
| `feishu_open_id` | `VARCHAR(128)` | Feishu user open_id |
| `password_hash` | `VARCHAR(255)` | Password hash; platform accounts only |
| `status` | `VARCHAR(32)` | `active`, `disabled` |

Suggested indexes: `uk_account_code(account_code)`, `idx_account_role(role, status)`, `idx_account_feishu_open_id(feishu_open_id)`.

### 5.5 `account_scope`

The projects, teams and workstations an account can access.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Scope ID |
| `account_id` | `VARCHAR(64)` | Account ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `team_id` | `VARCHAR(64)` | Accessible team |
| `station_id` | `VARCHAR(64)` | Accessible workstation |
| `scope_type` | `VARCHAR(32)` | `project`, `team`, `station` |

Suggested indexes: `idx_account_scope_account(account_id)`, `idx_account_scope_project(project_id, scope_type)`.

### 5.6 `workstation`

Desktop collection workstation.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Workstation ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `team_id` | `VARCHAR(64)` | Team |
| `name` | `VARCHAR(128)` | Workstation name |
| `station_code` | `VARCHAR(64)` | Workstation code |
| `capacity_effective_hours_per_shift` | `DECIMAL(10,2)` | Effective-hour capacity per shift |
| `status` | `VARCHAR(32)` | `active`, `maintenance`, `disabled` |
| `remark` | `TEXT` | Remarks |

Suggested indexes: `uk_workstation_code(project_id, station_code)`, `idx_workstation_team(team_id, status)`.

## 6. Task Intake

### 6.1 `task_import_batch`

Task import batch.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Import batch ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `source_type` | `VARCHAR(32)` | `excel`, `manual`, `api` |
| `file_name` | `VARCHAR(255)` | Original file name |
| `file_url` | `VARCHAR(512)` | File URL |
| `submitted_by` | `VARCHAR(64)` | Submitter account ID |
| `status` | `VARCHAR(32)` | `received`, `parsing`, `pending_review`, `completed`, `failed` |
| `total_count` | `INT` | Total rows |
| `candidate_count` | `INT` | Candidate count |
| `duplicate_count` | `INT` | Duplicate-risk count |
| `error_count` | `INT` | Error count |
| `error_summary` | `TEXT` | Error summary |

Suggested indexes: `idx_task_import_project(project_id, created_at)`, `idx_task_import_status(status)`.

### 6.2 `task_candidate`

Candidate tasks. Holds import parsing, dedup, field validation and manual review results.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Candidate task ID |
| `batch_id` | `VARCHAR(64)` | Import batch ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `external_task_id` | `VARCHAR(128)` | External task ID |
| `title` | `VARCHAR(255)` | Task name |
| `standard_description` | `TEXT` | Standard description |
| `scene_l1` | `VARCHAR(128)` | Level-1 scene |
| `scene_l2` | `VARCHAR(128)` | Level-2 scene |
| `action` | `VARCHAR(128)` | Action type |
| `required_quota` | `INT` | Required quantity |
| `target_effective_hours` | `DECIMAL(10,2)` | Target effective duration |
| `raw_payload` | `JSON` | Raw row data |
| `validation_errors` | `JSON` | Field errors |
| `duplicate_risk` | `VARCHAR(32)` | `none`, `low`, `medium`, `high` |
| `matched_task_id` | `VARCHAR(64)` | Matched existing task |
| `similarity` | `DECIMAL(6,4)` | Similarity |
| `constraint_status` | `VARCHAR(32)` | `passed`, `warning`, `failed` |
| `constraint_score` | `DECIMAL(6,2)` | Constraint score |
| `material_match_status` | `VARCHAR(32)` | `matched`, `missing`, `needs_review` |
| `collection_readiness` | `VARCHAR(32)` | `ready`, `not_ready` |
| `status` | `VARCHAR(32)` | `pending_review`, `approved`, `duplicate`, `needs_fix`, `rejected` |
| `review_decision` | `VARCHAR(32)` | Review decision |
| `review_reason` | `TEXT` | Review reason |
| `reviewed_by` | `VARCHAR(64)` | Reviewer |
| `reviewed_at` | `DATETIME(3)` | Review time |

Suggested indexes: `idx_task_candidate_batch(batch_id, status)`, `idx_task_candidate_project(project_id, status)`, `idx_task_candidate_matched(matched_task_id)`.

### 6.3 `task`

Official task pool. Only approved tasks enter this table.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Task ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `candidate_id` | `VARCHAR(64)` | Source candidate task ID |
| `external_task_id` | `VARCHAR(128)` | External task ID |
| `title` | `VARCHAR(255)` | Task name |
| `standard_description` | `TEXT` | Standard description |
| `scene_l1` | `VARCHAR(128)` | Level-1 scene |
| `scene_l2` | `VARCHAR(128)` | Level-2 scene |
| `action` | `VARCHAR(128)` | Action type |
| `required_quota` | `INT` | Total required quantity |
| `target_effective_hours` | `DECIMAL(10,2)` | Target effective duration |
| `current_effective_hours` | `DECIMAL(10,2)` | Completed effective duration |
| `status` | `VARCHAR(32)` | `ready_to_schedule`, `blocked`, `scheduled`, `dispatched`, `collecting`, `completed`, `paused`, `canceled` |
| `constraint_status` | `VARCHAR(32)` | `passed`, `warning`, `failed` |
| `material_status` | `VARCHAR(32)` | `ready`, `missing`, `needs_review` |
| `sop_status` | `VARCHAR(32)` | `ready`, `missing`, `draft` |
| `readiness_reason` | `TEXT` | Reason the task cannot be collected |
| `source_type` | `VARCHAR(32)` | `excel`, `manual`, `api` |

Suggested indexes: `uk_task_external(project_id, external_task_id)`, `idx_task_project_status(project_id, status)`, `idx_task_readiness(project_id, material_status, sop_status)`, `idx_task_title(title)`.

### 6.4 `task_sop`

Task SOP. SOPs are versioned and can be frozen into work orders at release.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | SOP ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `version` | `INT` | Version number |
| `content` | `TEXT` | SOP content |
| `attachment_urls` | `JSON` | Images, videos or files |
| `status` | `VARCHAR(32)` | `draft`, `active`, `archived` |

Suggested indexes: `uk_task_sop_version(task_id, version)`, `idx_task_sop_active(task_id, status)`.

## 7. Material Master Data

### 7.1 `material`

Per-item material master data.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Material ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `name` | `VARCHAR(255)` | Material name |
| `unit` | `VARCHAR(32)` | Unit; default `piece` (`件`) |
| `specification` | `VARCHAR(255)` | Specification |
| `image_url` | `VARCHAR(512)` | Main image |
| `owner_account_id` | `VARCHAR(64)` | Owner |
| `status` | `VARCHAR(32)` | `idle`, `planned`, `in_use`, `need_replenishment`, `unavailable` |
| `available_quantity` | `INT` | Quantity available for release |
| `reserved_quantity` | `INT` | Quantity reserved by released or pending releases |
| `latest_inbound_at` | `DATETIME(3)` | Latest check-in time |
| `latest_photo_url` | `VARCHAR(512)` | Latest check-in photo |
| `remark` | `TEXT` | Remarks |

Suggested indexes: `uk_material_name(project_id, name)`, `idx_material_status(project_id, status)`.

### 7.2 `task_material_binding`

Strong binding between tasks and materials. Changing a task's materials must create a new version and require re-review.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Binding ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `material_id` | `VARCHAR(64)` | Material ID |
| `required_quantity` | `INT` | Quantity needed for one workstation to execute the task |
| `quantity_per_100` | `INT` | Estimated consumption per 100 target units |
| `loss_factor` | `DECIMAL(6,2)` | Loss factor |
| `is_required` | `TINYINT(1)` | Whether required |
| `binding_version` | `INT` | Binding version |
| `review_status` | `VARCHAR(32)` | `draft`, `pending_review`, `approved`, `needs_review`, `rejected` |
| `reviewed_by` | `VARCHAR(64)` | Reviewer |
| `reviewed_at` | `DATETIME(3)` | Review time |
| `review_reason` | `TEXT` | Review reason |

Suggested indexes: `idx_binding_task_version(task_id, binding_version)`, `idx_binding_material(material_id)`, `idx_binding_review(task_id, review_status)`.

### 7.3 `material_purchase_request`

Lightweight pending purchase requests. Requests have only two states, `pending_purchase` and `purchased`. A purchase link must not exist by default; it can be added by the task administrator or materials administrator during the pending-purchase stage.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Purchase request ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `material_id` | `VARCHAR(64)` | Material ID; may be empty if the material does not exist yet |
| `material_name` | `VARCHAR(255)` | Material name |
| `requested_quantity` | `INT` | Requested quantity |
| `source_type` | `VARCHAR(32)` | `task_binding`, `release_check`, `manual` |
| `source_id` | `VARCHAR(64)` | Source ID |
| `status` | `VARCHAR(32)` | `pending_purchase`, `purchased` |
| `purchase_link` | `VARCHAR(512)` | Purchase link; used for "Go Purchase" when a historical link exists, otherwise added first |
| `purchased_at` | `DATETIME(3)` | Time marked as purchased |
| `purchased_by_account_id` | `VARCHAR(64)` | Who marked it as purchased |
| `owner_account_id` | `VARCHAR(64)` | Owner |
| `remark` | `TEXT` | Remarks |

Suggested indexes: `idx_purchase_project_status(project_id, status)`, `idx_purchase_material(material_id)`.

### 7.4 `material_inbound_record`

Photo check-in event. A successful check-in increases `material.available_quantity`.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Check-in record ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `material_id` | `VARCHAR(64)` | Material ID |
| `material_name` | `VARCHAR(255)` | Material name at submission |
| `inbound_quantity` | `INT` | Quantity checked in this time |
| `photo_urls` | `JSON` | Check-in photos, at least 1 |
| `remark` | `TEXT` | Remarks |
| `submitted_by` | `VARCHAR(64)` | Submitter |
| `submitted_at` | `DATETIME(3)` | Submission time |

Suggested indexes: `idx_inbound_material(material_id, submitted_at)`, `idx_inbound_project(project_id, submitted_at)`.

### 7.5 `material_schedule_lock`

Material reservation records, used for the pre-release check and released work-order reservations; not a full inventory ledger.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Reservation ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `material_id` | `VARCHAR(64)` | Material ID |
| `schedule_date` | `DATE` | Scheduled date |
| `shift_code` | `VARCHAR(32)` | Shift |
| `station_id` | `VARCHAR(64)` | Workstation ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `plan_id` | `VARCHAR(64)` | Long-term plan ID |
| `assignment_id` | `VARCHAR(64)` | Short-term schedule ID |
| `work_order_id` | `VARCHAR(64)` | Work order ID |
| `quantity` | `INT` | Reserved quantity |
| `source_type` | `VARCHAR(32)` | `schedule`, `work_order` |
| `status` | `VARCHAR(32)` | `planned`, `locked`, `released`, `canceled` |

Suggested indexes: `idx_material_lock_check(project_id, schedule_date, shift_code, material_id, station_id)`, `idx_material_lock_work_order(work_order_id)`.

## 8. Long- and Short-term Scheduling

### 8.1 `schedule_plan`

Long-term schedule plan at weekly or monthly granularity, maintained by the task administrator.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Plan ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `title` | `VARCHAR(255)` | Plan name |
| `plan_type` | `VARCHAR(32)` | `weekly`, `monthly` |
| `start_date` | `DATE` | Start date |
| `end_date` | `DATE` | End date |
| `default_team_id` | `VARCHAR(64)` | Default executing team |
| `daily_capacity_quota` | `INT` | Daily target-quantity capacity |
| `capacity_effective_hours` | `DECIMAL(10,2)` | Available effective hours |
| `planned_quota` | `INT` | Total planned quantity |
| `planned_effective_hours` | `DECIMAL(10,2)` | Estimated effective duration |
| `status` | `VARCHAR(32)` | `draft`, `checking`, `blocked`, `partially_releasable`, `releasable`, `released`, `in_progress`, `closed` |
| `saved_revision` | `INT` | Saved revision |
| `published_revision` | `INT` | Published revision |

Suggested indexes: `idx_schedule_plan_project(project_id, start_date, end_date)`, `idx_schedule_plan_status(project_id, status)`.

### 8.2 `schedule_plan_item`

Long-term plan task item. Represents an official task's target quantity and priority within a plan.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Plan item ID |
| `plan_id` | `VARCHAR(64)` | Plan ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `weekly_quota` | `INT` | Target quantity in this plan |
| `priority` | `VARCHAR(32)` | `high`, `medium`, `low` |
| `planned_effective_hours` | `DECIMAL(10,2)` | Estimated effective duration |
| `readiness_status` | `VARCHAR(32)` | `releasable`, `waiting_material`, `missing_sop`, `blocked` |
| `block_reason` | `TEXT` | Blocking reason |
| `status` | `VARCHAR(32)` | `draft`, `scheduled`, `released`, `completed`, `canceled` |

Suggested indexes: `uk_plan_item_task(plan_id, task_id)`, `idx_plan_item_status(plan_id, status)`.

### 8.3 `schedule_assignment`

Short-term / shift / workstation schedule details, maintained by the group lead; the task administrator can view them and run release checks.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Schedule detail ID |
| `plan_id` | `VARCHAR(64)` | Long-term plan ID |
| `plan_item_id` | `VARCHAR(64)` | Plan item ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `team_id` | `VARCHAR(64)` | Executing team |
| `station_id` | `VARCHAR(64)` | Workstation ID |
| `scheduled_date` | `DATE` | Date |
| `shift_code` | `VARCHAR(32)` | `day`, `night` or a custom shift |
| `sequence_no` | `INT` | Execution order within the workstation |
| `target_quota` | `INT` | Target quantity for the shift |
| `estimated_effective_hours` | `DECIMAL(10,2)` | Estimated effective duration |
| `status` | `VARCHAR(32)` | `unreleased`, `released`, `in_progress`, `paused`, `completed`, `canceled` |
| `change_reason` | `TEXT` | Reason for adjustment |

Suggested indexes: `idx_assignment_station_date(plan_id, scheduled_date, shift_code, station_id)`, `idx_assignment_task(task_id, status)`, `idx_assignment_plan_item(plan_item_id)`.

Scheduling rules:

- The same task can be split across multiple dates, shifts and workstations.
- Within one plan, the sum of a task's `schedule_assignment.target_quota` cannot exceed `schedule_plan_item.weekly_quota`.
- Released schedules cannot be physically deleted; they can only be canceled or produce an adjustment record.
- The group lead can adjust short-term schedules but cannot change the long-term target quantity.

## 9. Release Check and Work Orders

### 9.1 `release_check`

Pre-release check batch. Can be regenerated after each schedule save or material check-in.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Check ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `plan_id` | `VARCHAR(64)` | Plan ID |
| `revision` | `INT` | Check revision |
| `status` | `VARCHAR(32)` | `releasable`, `partially_releasable`, `blocked` |
| `total_item_count` | `INT` | Number of check items |
| `ready_item_count` | `INT` | Number of releasable items |
| `blocked_item_count` | `INT` | Number of blocked items |
| `warning_item_count` | `INT` | Number of warning items |
| `summary` | `JSON` | Summary information |

Suggested indexes: `idx_release_check_plan(plan_id, revision)`, `idx_release_check_status(project_id, status)`.

### 9.2 `release_check_item`

Pre-release check details.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Detail ID |
| `release_check_id` | `VARCHAR(64)` | Check ID |
| `plan_id` | `VARCHAR(64)` | Plan ID |
| `plan_item_id` | `VARCHAR(64)` | Plan item ID |
| `assignment_id` | `VARCHAR(64)` | Schedule detail ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `station_id` | `VARCHAR(64)` | Workstation ID |
| `check_type` | `VARCHAR(32)` | `task_approved`, `executor_ready`, `material_ready`, `sop_ready`, `major_issue`, `minor_risk`, `station_conflict` |
| `result` | `VARCHAR(32)` | `passed`, `warning`, `blocked` |
| `reason` | `TEXT` | Reason |
| `detail` | `JSON` | Structured details |

Suggested indexes: `idx_release_item_check(release_check_id, result)`, `idx_release_item_assignment(assignment_id)`, `idx_release_item_task(task_id, check_type)`.

Release check definitions:

- Blocking items: task not approved, no executing party, materials unavailable, SOP missing, an unclosed major exception exists, workstation conflict.
- Warning items: minor risk, target quantity close to the limit, recent low-risk exceptions.
- `blocked` details cannot be released.
- `warning` details can be confirmed to proceed by the task administrator or management; the group lead cannot confirm release risks.

### 9.3 `work_order`

Work order main table.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Work order ID |
| `code` | `VARCHAR(64)` | Work order code |
| `project_id` | `VARCHAR(64)` | Project ID |
| `plan_id` | `VARCHAR(64)` | Source plan |
| `release_check_id` | `VARCHAR(64)` | Source release check |
| `title` | `VARCHAR(255)` | Work order title |
| `target_team_id` | `VARCHAR(64)` | Target team |
| `planned_quota` | `INT` | Planned quantity |
| `completed_quota` | `INT` | Completed quantity |
| `planned_effective_hours` | `DECIMAL(10,2)` | Planned effective duration |
| `status` | `VARCHAR(32)` | `draft`, `released`, `in_progress`, `paused`, `completed`, `closed`, `canceled` |
| `released_by` | `VARCHAR(64)` | Released by |
| `released_at` | `DATETIME(3)` | Release time |

Suggested indexes: `uk_work_order_code(code)`, `idx_work_order_plan(plan_id, status)`, `idx_work_order_project(project_id, status)`.

### 9.4 `work_order_item`

Work order task item, generated from releasable `schedule_assignment`s.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Work order item ID |
| `work_order_id` | `VARCHAR(64)` | Work order ID |
| `plan_id` | `VARCHAR(64)` | Plan ID |
| `plan_item_id` | `VARCHAR(64)` | Plan item ID |
| `assignment_id` | `VARCHAR(64)` | Schedule detail ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `station_id` | `VARCHAR(64)` | Workstation ID |
| `scheduled_date` | `DATE` | Date |
| `shift_code` | `VARCHAR(32)` | Shift |
| `target_quota` | `INT` | Target quantity |
| `completed_quota` | `INT` | Completed quantity |
| `status` | `VARCHAR(32)` | `released`, `in_progress`, `paused`, `completed`, `canceled` |
| `sop_snapshot` | `JSON` | SOP summary at release |

Suggested indexes: `idx_work_order_item_order(work_order_id, status)`, `idx_work_order_item_station(scheduled_date, shift_code, station_id)`, `idx_work_order_item_task(task_id, status)`.

### 9.5 `work_order_material_snapshot`

Bill of materials frozen at release.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Snapshot ID |
| `work_order_id` | `VARCHAR(64)` | Work order ID |
| `work_order_item_id` | `VARCHAR(64)` | Work order item ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `station_id` | `VARCHAR(64)` | Workstation ID |
| `material_id` | `VARCHAR(64)` | Material ID |
| `material_name` | `VARCHAR(255)` | Material name at release |
| `quantity` | `INT` | Required quantity at release |
| `unit` | `VARCHAR(32)` | Unit |
| `image_url` | `VARCHAR(512)` | Image at release |
| `binding_version` | `INT` | Binding version |

Suggested indexes: `idx_work_order_material_item(work_order_item_id)`, `idx_work_order_material_material(material_id)`.

## 10. Workstation Execution and Result Return

### 10.1 `station_execution_record`

Workstation execution record. Collectors see the current workstation/shift tasks and do not need to claim them manually.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Execution record ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `work_order_id` | `VARCHAR(64)` | Work order ID |
| `work_order_item_id` | `VARCHAR(64)` | Work order item ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `station_id` | `VARCHAR(64)` | Workstation ID |
| `shift_code` | `VARCHAR(32)` | Shift |
| `scheduled_date` | `DATE` | Date |
| `collector_account_id` | `VARCHAR(64)` | Collector |
| `status` | `VARCHAR(32)` | `waiting`, `material_confirming`, `collecting`, `paused`, `finished` |
| `target_quota` | `INT` | Target quantity |
| `completed_quota` | `INT` | Completed quantity |
| `collected_effective_hours` | `DECIMAL(10,2)` | Collected effective duration |
| `material_confirmed_at` | `DATETIME(3)` | Workstation material confirmation time |
| `started_at` | `DATETIME(3)` | Start time |
| `finished_at` | `DATETIME(3)` | Finish time |

Suggested indexes: `idx_execution_station_date(station_id, scheduled_date, shift_code, status)`, `idx_execution_work_order(work_order_id, status)`, `idx_execution_task(task_id, status)`.

### 10.2 `execution_progress_log`

Execution progress log.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Log ID |
| `execution_record_id` | `VARCHAR(64)` | Execution record ID |
| `event_type` | `VARCHAR(32)` | `start`, `progress`, `pause`, `resume`, `finish`, `material_issue` |
| `completed_quota_delta` | `INT` | Completed quantity added this time |
| `effective_hours_delta` | `DECIMAL(10,2)` | Effective duration added this time |
| `note` | `TEXT` | Notes |
| `evidence_urls` | `JSON` | On-site images or evidence |

Suggested indexes: `idx_progress_execution(execution_record_id, created_at)`, `idx_progress_event(event_type, created_at)`.

### 10.3 `result_sync_batch`

Result return batch. Holds statistics synced back from workstation execution or the existing data platform.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Return batch ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `source_type` | `VARCHAR(32)` | `station_execution`, `data_platform` |
| `source_ref` | `VARCHAR(255)` | External batch or task reference |
| `status` | `VARCHAR(32)` | `received`, `processing`, `completed`, `failed` |
| `item_count` | `INT` | Number of returned items |
| `effective_hours` | `DECIMAL(10,2)` | Returned effective duration |
| `error_summary` | `TEXT` | Error summary |
| `synced_at` | `DATETIME(3)` | Sync time |

Suggested indexes: `idx_result_sync_project(project_id, synced_at)`, `idx_result_sync_status(status)`.

### 10.4 `task_result_metric`

Task-level result statistics.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Metric ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `task_id` | `VARCHAR(64)` | Task ID |
| `work_order_item_id` | `VARCHAR(64)` | Work order item ID |
| `result_sync_batch_id` | `VARCHAR(64)` | Return batch ID |
| `metric_date` | `DATE` | Metric date |
| `completed_quota` | `INT` | Completed quantity |
| `effective_hours` | `DECIMAL(10,2)` | Effective duration |
| `passed_hours` | `DECIMAL(10,2)` | Passed effective duration |
| `rejected_hours` | `DECIMAL(10,2)` | Rejected effective duration |
| `quality_status` | `VARCHAR(32)` | `pending`, `passed`, `rejected` |

Suggested indexes: `uk_task_metric_daily(task_id, work_order_item_id, metric_date)`, `idx_task_metric_project(project_id, metric_date)`.

## 11. Lightweight Issues and Audit

### 11.1 `issue`

Lightweight issue registration. Covers only registration, assignment, handling and closing; no complex workflow.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Issue ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `source_type` | `VARCHAR(32)` | `task`, `material`, `schedule`, `work_order`, `execution` |
| `source_id` | `VARCHAR(64)` | Source ID |
| `task_id` | `VARCHAR(64)` | Related task |
| `station_id` | `VARCHAR(64)` | Related workstation |
| `material_id` | `VARCHAR(64)` | Related material |
| `category` | `VARCHAR(64)` | Issue category |
| `severity` | `VARCHAR(32)` | `high`, `medium`, `low` |
| `summary` | `VARCHAR(255)` | Issue summary |
| `description` | `TEXT` | Issue description |
| `status` | `VARCHAR(32)` | `open`, `processing`, `closed`, `canceled` |
| `reporter_account_id` | `VARCHAR(64)` | Reporter |
| `assignee_account_id` | `VARCHAR(64)` | Assignee |
| `resolution` | `TEXT` | Resolution |
| `reported_at` | `DATETIME(3)` | Report time |
| `closed_at` | `DATETIME(3)` | Close time |

Suggested indexes: `idx_issue_project_status(project_id, status, severity)`, `idx_issue_task(task_id, status)`, `idx_issue_assignee(assignee_account_id, status)`.

### 11.2 `issue_attachment`

Issue evidence attachments.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Attachment ID |
| `issue_id` | `VARCHAR(64)` | Issue ID |
| `file_name` | `VARCHAR(255)` | File name |
| `file_type` | `VARCHAR(64)` | File type |
| `file_url` | `VARCHAR(512)` | File URL |
| `uploaded_by` | `VARCHAR(64)` | Uploaded by |
| `uploaded_at` | `DATETIME(3)` | Upload time |

Suggested index: `idx_issue_attachment(issue_id)`.

### 11.3 `operation_audit_log`

Audit log of key actions.

| Column | Type | Description |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | Log ID |
| `project_id` | `VARCHAR(64)` | Project ID |
| `actor_account_id` | `VARCHAR(64)` | Actor |
| `action` | `VARCHAR(64)` | Action type |
| `entity_type` | `VARCHAR(64)` | Entity type |
| `entity_id` | `VARCHAR(64)` | Entity ID |
| `before_data` | `JSON` | Before change |
| `after_data` | `JSON` | After change |
| `client_ip` | `VARCHAR(64)` | Client IP |
| `created_at` | `DATETIME(3)` | Action time |

Suggested indexes: `idx_audit_entity(entity_type, entity_id, created_at)`, `idx_audit_actor(actor_account_id, created_at)`, `idx_audit_project(project_id, created_at)`.

## 12. Pre-release Check Algorithm

Inputs:

- `schedule_plan`
- `schedule_plan_item`
- `schedule_assignment`
- `task`
- `task_sop`
- `task_material_binding`
- `material`
- `material_schedule_lock`
- Unclosed major `issue`s

Check steps:

1. Find non-canceled `schedule_assignment`s in the plan.
2. Verify the task exists and its status allows scheduling or release.
3. Verify the task SOP is `active`.
4. Verify the task–material binding is `approved`.
5. Group by `scheduled_date + shift_code + material_id + station_id` and take the maximum demand for the same material within the same workstation and shift.
6. Then sum across all workstations by `scheduled_date + shift_code + material_id`.
7. If the summed demand exceeds `material.available_quantity`, produce `material_ready = blocked`.
8. Check workstation status, shift conflicts and unclosed major exceptions.
9. Generate `release_check` and `release_check_item`s.

Material conflict definition:

```text
Same-day, same-shift, same-workstation material demand = max(required_quantity of this material across all tasks at this workstation in this shift)
Same-day, same-shift total material demand = sum(same-day, same-shift, same-material demand across all workstations)
If total demand > material.available_quantity, block release
```

Release transaction:

1. Lock the plan and the latest release-check revision.
2. Only release schedule details that are `passed` or have a confirmed `warning`.
3. Create `work_order`.
4. Create `work_order_item`s.
5. Create `work_order_material_snapshot`s.
6. Create or update `material_schedule_lock` as release reservations.
7. Update schedule, plan item and task statuses.
8. Write `operation_audit_log`.

## 13. Recommended APIs

### 13.1 Task APIs

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/tasks` | Query the official task pool |
| `POST` | `/api/tasks` | Create a single task |
| `GET` | `/api/tasks/{task_id}` | Get task details |
| `POST` | `/api/task-import-batches` | Create an import batch |
| `GET` | `/api/task-import-batches/{batch_id}/candidates` | Query candidate tasks |
| `POST` | `/api/task-candidates/{candidate_id}/decision` | Review a candidate task |

### 13.2 Scheduling APIs

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/schedule-plans` | Query long-term plans |
| `POST` | `/api/schedule-plans` | Create a long-term plan |
| `PUT` | `/api/schedule-plans/{plan_id}/items` | Save plan items |
| `PUT` | `/api/schedule-plans/{plan_id}/assignments` | Save short-term/shift/workstation schedules |
| `POST` | `/api/schedule-plans/{plan_id}/release-check` | Run the pre-release check |
| `POST` | `/api/schedule-plans/{plan_id}/release` | Release a plan and generate work orders |

### 13.3 Material APIs

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/materials` | Query the material ledger |
| `POST` | `/api/materials` | Create a material |
| `PUT` | `/api/tasks/{task_id}/material-bindings` | Save task–material bindings |
| `POST` | `/api/tasks/{task_id}/material-bindings/{binding_version}/review` | Review material bindings |
| `GET` | `/api/material-purchase-requests?status=pending_purchase` | Query pending purchase requests |
| `PATCH` | `/api/material-purchase-requests/{request_id}/purchase-link` | Add or update the purchase link |
| `POST` | `/api/material-purchase-requests/{request_id}/mark-purchased` | Mark as purchased and remove from the pending list |
| `POST` | `/api/material-inbounds` | Photo check-in |
| `POST` | `/api/schedule-plans/{plan_id}/material-conflict-check` | Material conflict check |

### 13.4 Execution and Return APIs

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/stations/{station_id}/current-tasks` | Get current workstation/shift tasks |
| `POST` | `/api/execution-records/{id}/progress` | Log execution progress |
| `POST` | `/api/issues` | Report on-site, material or task issues |
| `GET` | `/api/result-sync-batches` | Query result return batches |
| `GET` | `/api/tasks/{task_id}/result-metrics` | Query task result statistics |

## 14. Permission Rules

| Role | Allowed | Not allowed |
| --- | --- | --- |
| Management | View projects, risks and statistics; confirm proceeding with release despite some risks | Execute tasks directly in place of collectors |
| Task administrator | Task intake review, long-term scheduling, release checks, pending purchase requests, work-order release | Photo check-in, on-site collection |
| Group lead | Short-term scheduling, workstation adjustments, execution progress, handling low-risk issues | Task intake review, changing long-term targets, confirming release-blocking items |
| Collector | View workstation tasks, log execution progress, report issues | Claim tasks manually, change schedules, review tasks |
| Materials administrator | Material ledger, pending purchase requests, photo check-in | Release work orders, change task targets |

## 15. Test and Acceptance Scenarios

1. Task import generates `task_import_batch` and `task_candidate`; approval generates a `task`.
2. A task missing an SOP can enter a plan, but the release check produces a blocking item.
3. When a task–material binding is `needs_review`, the release check produces a blocking item.
4. When cross-workstation demand for the same material in the same day and shift exceeds the available quantity, the release check produces a material blocking item.
5. After photo check-in, `material.available_quantity` increases and check results for unreleased plans are recalculated.
6. After the group lead adjusts a short-term schedule, the system regenerates the pre-release check.
7. Releasing a plan creates work orders, work-order items, material snapshots and material reservations, and writes an audit log.
8. Workstation execution records are shown by workstation/shift, with no manual task claiming by collectors.
9. Result return updates `task_result_metric` and `task.current_effective_hours`.
10. When an unclosed high-severity issue is linked to a task or workstation, the release check produces a blocking item.

## 16. Backend Implementation Order

1. Build the project, account, team and workstation base tables.
2. Implement task import, candidate review and the official task pool.
3. Implement material master data, task–material binding and photo check-in.
4. Implement long-term plans, short-term scheduling and the pre-release check.
5. Implement the work-order release transaction and material snapshots.
6. Implement workstation execution records and progress logs.
7. Implement result-return statistics.
8. Implement lightweight issue registration and audit logs.

## 17. Explicitly Out of Scope

- No GoPro outsourced-collection flow.
- No Pico trial-collection flow.
- No separate VN data submission page.
- Feishu Bitable is not used as the material master data source.
- No complex warehousing system, e.g. storage locations, outbound slips, returns, vendor settlement.
- No full annotation and QC workbench.
- No automatic dispatch algorithm.
