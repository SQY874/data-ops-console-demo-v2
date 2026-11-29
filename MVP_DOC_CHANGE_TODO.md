# Changes Needed to Align with the MVP Design Document

Source document: `https://psi-robot.feishu.cn/docx/UCIldOGLlondrrxtHKycNM3UnTg`
Retrieved with: `lark-cli docs +fetch --api-version v2`
Document title: Data Collection Operations Management System MVP Design Document (Short Version) (数据采集运营管理系统 MVP 设计文档（简版）)
Document updated: 2026-05-21

## Overall Conclusion

The current `data-ops-console-demo-v2` already covers much of the task operations chain, but its scope is larger than the MVP document. It needs to be narrowed from a "full task operations / submission / QC / exception demo" to a "VN/Tabletop main-path MVP", with GoPro, Pico, issue routing and the annotation/review workbench downgraded to later phases or lightweight entry points.

The MVP main path should become:

```text
Task submission/import
  -> Task review/dedup
  -> Schedulable task pool
  -> Long-term scheduling
  -> Short-term/shift scheduling
  -> Automatic pre-release check
  -> Workstation execution
  -> Result return/statistics
```

## P0 Must-Fix

### 1. Narrow project scope to the VN/Tabletop main path

Changes:

- The main views of the home page, Task Management, scheduling, execution and materials should default to and focus on VN/Tabletop.
- GoPro keeps only a lightweight entry for outsourced submission/upload/link registration; full capability moves to P1.
- Pico is deferred and should not appear in the MVP main path with full scheduling, QC exceptions and issue closure.
- Copy should avoid presenting GoPro/Pico as equal priority to VN.

Current inconsistencies:

- In the current mock, Pico has projects, tasks, schedules, work orders, dispatches, submissions, QC and exceptions.
- In the current task operations center, GoPro/Pico take part in the import, review, QC and exception demos.

### 2. Role model: rename "Operations Team Lead" to "Group Lead"

The roles in the document are:

- Operations management
- Task administrator
- Group lead (小组长)
- Collector
- Materials/purchasing coordinator
- Annotator
- QC/reviewer

Changes:

- Rename the current `Operations Team Lead (运营组长)` role and adjust its responsibilities to `Group Lead (小组长)`.
- Group lead responsibilities focus on on-site execution and short-term adjustments: short-term/shift scheduling, workstation/collector assignment, progress logging, and handling low-risk on-site issues.
- The group lead cannot approve tasks into the pool, cannot modify long-term targets, and cannot close major issues.
- `ops-lead` permissions need to be split/narrowed: no participation in annotation QC, and no equal access to task import & dedup.

Current inconsistencies:

- Currently `ops-lead` can enter `task-intake`, `schedule-dispatch`, `submissions`, `annotation-review`, `issues`.
- Currently `ops-lead` can submit task lists, participate in annotation QC and submit video batches — permissions are too broad.

### 3. Team and account management must enter the MVP in minimal form

The document states clearly that "this part must be in the MVP, but only as a minimal version".

Add:

- A team/account management page, or a minimal account table inside **Team & Rules (团队与规则)**.
- Fields at minimum:
  - Account / ID
  - Name
  - Role
  - Team
  - Assigned projects/workstations
  - Supervising group lead
- Login method display:
  - Task administrator / group lead / management: Feishu login preferred
  - Collector / annotator / reviewer: platform username and password
  - Vendor lead: Feishu or platform account, to be confirmed during GoPro design

Current inconsistencies:

- **Team & Rules** currently mainly holds a role-permission matrix and project thresholds; it lacks the MVP fields for accounts, teams, workstation scope and reporting relationships.

### 4. Split scheduling into long-term and short-term/shift scheduling

Changes:

- The task administrator owns long-term scheduling at week/month granularity.
- The group lead owns short-term scheduling at day/shift/workstation granularity.
- Pages need to support:
  - Task pool
  - Weekly/monthly long-term plan
  - Daily/shift short-term plan
  - Workstation task list
  - Drag-and-drop adjustment of short-term schedules
  - Automatically triggering the pre-release check after adjustments

Current inconsistencies:

- There are weekly plans, task bundles and a pre-release check, but short-term/shift/workstation-level scheduling is not explicit enough.
- Copy still leans toward "the task administrator arranges scheduling and release"; the group lead's short-term adjustment responsibility is not prominent.
- There is no real expression of "shift refresh, carry-over of unfinished work, and workstation list updates after adjustments".

### 5. Pre-release check should be automated, not manual item-by-item confirmation

Changes:

- Pre-release check results are generated automatically by the system.
- Check items include:
  - Whether the task has passed review
  - Whether there is an executing party
  - Whether materials are available
  - Whether there are major exceptions
  - Whether there are minor risks
- Blocking items prevent release; minor risks can be shown as warnings and a role with permission can confirm to proceed.

Current state:

- Material gates and partial-release logic exist, but checks are still material-centric and lack task-review, executing-party, major-exception and minor-risk dimensions.

### 6. On-site execution should be organized by workstation; collectors should not claim tasks manually

The document states clearly: "On-site execution is organized by workstation; collectors are not required to claim tasks manually."

Changes:

- Change the collector side from "claim collection task" to "view the current workstation/shift tasks and execute".
- The workstation web page should show:
  - Current workstation
  - Current shift task list
  - Minimum tasks to complete today
  - Task currently being collected
  - Collected duration / progress
  - Whether materials are available
  - Requesting the group lead's help when materials cannot be found or a task cannot be collected
- Shift logic should express:
  - Refresh by time
  - Carry-over of unfinished work
  - Timestamps for progress and collection duration
  - Notifying affected workstations after group-lead adjustments

Current inconsistencies:

- There is currently `claimCollectionTask`, a **Claim Collection Task (领取采集任务)** action, and claim entries on collection task cards.
- Dispatches currently carry a "collector claims/takes" mental model, which conflicts with the document.

### 7. Material master data should live in the platform database; purchase links should not exist by default

Changes:

- The materials page should present platform-internal master data, not use Feishu Bitable as the master data source.
- The materials page should be mobile-first and support photo upload.
- Purchase links should not exist from the start.
- The material flow should be:

```text
Pending confirmation -> Pending purchase -> Purchasing -> Arrived -> Accepted
```

- Purchase links are only maintained in the "Purchasing / Purchased" stages.

Current inconsistencies:

- Many current pending-purchase samples already carry a `purchaseLink`.
- Material states are already rich, but the "pending confirmation" stage and the mobile, photo-first page positioning are not clear.

### 8. VN/Tabletop does not need a separate data submission page

The document states clearly: "VN/Tabletop does not need a separate data submission page; results flow back from workstation execution or the existing data platform."

Changes:

- Hide or remove the separate **Data Submission (数据提交)** workbench for VN.
- VN result return should hang off workstation execution or statistics return.
- Only GoPro keeps submission/upload/link registration.
- Pico is deferred.

Current inconsistencies:

- The README says "data submission supports selecting project -> task, with the operations team lead dragging videos in to submit to QC".
- The current `renderSubmissionUploadWorkbench` is generic project–task video submission logic, conflicting with VN not needing a separate data submission page.

### 9. Do not rebuild a full annotation and review workbench

The document requires reusing the existing data platform first.

Changes:

- Annotators only see pending annotation tasks, annotation history and continue-annotating.
- QC/reviewers only see pending review tasks, review history and review results.
- Task-level feedback is not operated by annotators/reviewers; it is handled by the task administrator, R&D or operations decision roles.
- The complex QC, upload return and exception-reopen capabilities in the current demo should be downgraded to "jump to / view / return summary", not a full workbench.

Current inconsistencies:

- **Task Management** currently has **Upload Return (上传回传)**, **QC Review (质检审核)** and **Exception Closure (异常闭环)** tabs.
- Reviewers can currently enter `task-intake` and handle upload validation, review reopening and other operations, which amounts to rebuilding a workbench.

## P1 Changes / Additions

### 10. Defer GoPro outsourcing capability to P1

Changes:

- GoPro keeps an entry for outsourced submission/upload/link registration.
- Do not build out the full GoPro scheduling, QC and exception chain in P0.
- The vendor lead's login method is undecided; do not hard-code it in the current MVP.

### 11. Make the mobile materials page more explicit

Add:

- A mobile view for purchasing coordinators.
- Prioritize photo upload for arrival/acceptance.
- Material risk notes with different visible views for the group lead, collector, task administrator and management.

### 12. Basic statistics integration

Add:

- Result return/statistics as the closing step of the main path.
- VN statistics should come from workstation execution or the existing data platform's return, not a separate submission page.
- The management dashboard should be read-only health, risk summaries and issue drill-down.

## P2 Deferred

### 13. Downgrade issue registration and Feishu notifications to lightweight features

Changes:

- Issue registration is not a P0 main path.
- No complex issue-routing system.
- The system automatically fills in:
  - Reporter
  - Reporter role
  - Source stage
  - Related task/workstation/material
- Users only fill in:
  - Issue category
  - Issue description
  - Images/evidence
  - Assigned handler
- Feishu notifications are only used to push to the responsible person and do not block the P0 main flow.

Current inconsistencies:

- Issue handling is already fairly complete, with state flows, history, close, reopen, exception closure, etc., exceeding the lightweight P2 design.

### 14. Defer Pico adaptation

Changes:

- Downgrade Pico out of the P0/P1 main flow.
- Current Pico scheduling, work-order, dispatch, QC and issue data should be deleted, hidden or marked as "placeholder for later adaptation".

## Explicitly Out of Scope for Now

The following should not be further strengthened in the MVP demo:

- Full annotation system
- Full review system
- Complex warehousing system
- Fully automated purchasing
- Automatic multi-project capacity optimization
- Making issue routing a P0 main path
- Forcing VN to keep a separate data submission page

## Suggested Implementation Order

1. First change the information architecture and roles: `Operations Team Lead -> Group Lead`, narrow permissions, make VN the default priority.
2. Then change the main path: task pool, review, long-term scheduling, short-term/shift scheduling, pre-release check, workstation execution, return statistics.
3. Remove or hide conflicting entry points: VN data submission, Pico full chain, complex QC/exception workbench.
4. Add the minimal team/account version.
5. Adjust material flow states and purchase-link logic.
6. Finally update the README, tests and screenshots so the demo narrative matches the MVP document.
