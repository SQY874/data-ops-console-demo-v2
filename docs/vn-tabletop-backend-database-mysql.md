# 数据采集运营管理系统后端数据库实现方案（VN/Tabletop MVP）

## 1. 文档目标

本文档定义 VN/Tabletop 桌面工位采集 MVP 的后端数据库实现方案。数据库默认使用 MySQL，目标是让后端可以据此完成建表、接口实现、状态流转控制和发布前校验。

本文档只覆盖 VN/Tabletop 桌面工位采集主链路，不考虑 GoPro 和 Pico，不设计外采供应商交付、独立数据提交页、Pico 试采流程或完整标注/质检工作台。

## 2. MVP 业务主线

```text
任务导入/提交
  -> 任务审核/查重
  -> 可排期任务池
  -> 长期排期
  -> 短期/班次/工位排期
  -> 发布前自动检查
  -> 工单发布
  -> 工位执行
  -> 结果回流/统计
```

核心原则：

- 任务、物料、排期、工单、执行结果都进入平台 MySQL 数据库。
- 飞书只作为登录、通知或协作入口，不作为物料主数据或任务主数据来源。
- 发布前检查由后端自动生成，阻塞项不能发布，轻微风险可由有权限角色确认继续。
- 现场执行按工位和班次组织，采集员不手动领取任务。
- VN/Tabletop 结果从工位执行或现有数据平台回流，不设计独立上传提交页。
- 异常只做轻量登记、分派、关闭，不做复杂问题流转系统。

## 3. MySQL 约定

| 项 | 约定 |
| --- | --- |
| 表名和字段名 | 使用 `snake_case` |
| 主键 | 使用 `VARCHAR(64)` 业务 ID，兼容当前 demo 数据 |
| 时间 | 使用 `DATETIME(3)` |
| 日期 | 使用 `DATE` |
| 数量 | 整数数量用 `INT`，有效时长和进度用 `DECIMAL(10,2)` |
| 扩展字段 | 使用 MySQL `JSON` |
| 软删除 | MVP 默认不做软删除，已发布业务数据通过状态取消 |

公共字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 主键 |
| `created_at` | `DATETIME(3)` | 创建时间 |
| `updated_at` | `DATETIME(3)` | 更新时间 |
| `created_by` | `VARCHAR(64)` | 创建人，关键操作表必填 |
| `updated_by` | `VARCHAR(64)` | 最后更新人，关键操作表建议保留 |

## 4. 数据域总览

| 数据域 | 表 |
| --- | --- |
| 项目、账号、团队 | `project`、`project_setting`、`team`、`account`、`account_scope`、`workstation` |
| 任务入池 | `task_import_batch`、`task_candidate`、`task`、`task_sop` |
| 物料主数据 | `material`、`task_material_binding`、`material_purchase_request`、`material_inbound_record`、`material_schedule_lock` |
| 长短期排期 | `schedule_plan`、`schedule_plan_item`、`schedule_assignment` |
| 发布检查与工单 | `release_check`、`release_check_item`、`work_order`、`work_order_item`、`work_order_material_snapshot` |
| 工位执行与回流 | `station_execution_record`、`execution_progress_log`、`result_sync_batch`、`task_result_metric` |
| 轻量异常与审计 | `issue`、`issue_attachment`、`operation_audit_log` |

关键关系：

- `task_candidate` 是导入后的审核候选，不等同于正式任务；审核通过后创建 `task`。
- `task` 是任务主数据，可以多次进入不同排期。
- `schedule_plan_item` 是某个任务进入某个长期计划后的计划行。
- `schedule_assignment` 是具体日期、班次、工位上的短期排期明细。
- `work_order_item` 从已发布的排期明细生成，发布后不可物理删除。
- `work_order_material_snapshot` 冻结发布时物料清单，不随物料主数据后续修改自动变化。

## 5. 项目、账号、团队

### 5.1 `project`

项目主数据。MVP 默认只有 VN/Tabletop 项目，但仍保留项目维度，便于权限和统计隔离。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 项目 ID |
| `name` | `VARCHAR(128)` | 项目名称 |
| `kind` | `VARCHAR(32)` | 项目类型，固定为 `station` |
| `status` | `VARCHAR(32)` | `active`、`paused`、`closed` |
| `owner_account_id` | `VARCHAR(64)` | 项目负责人 |
| `target_effective_hours` | `DECIMAL(10,2)` | 项目目标有效时长 |
| `remark` | `TEXT` | 备注 |

建议索引：`idx_project_status(status)`。

### 5.2 `project_setting`

项目规则和发布门禁配置。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 设置 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `rule_version` | `VARCHAR(32)` | 规则版本 |
| `default_task_effective_hours` | `DECIMAL(10,2)` | 单任务默认目标有效时长 |
| `single_collection_duration_minutes` | `INT` | 单次采集时长 |
| `min_task_effective_hours` | `DECIMAL(10,2)` | 单任务最小目标 |
| `max_task_effective_hours` | `DECIMAL(10,2)` | 单任务最大目标 |
| `release_gate_config` | `JSON` | 发布门禁配置 |
| `capacity_config` | `JSON` | 产能配置 |
| `task_type_standards` | `JSON` | 任务类型限制标准 |
| `status` | `VARCHAR(32)` | `active`、`archived` |

建议约束：同一项目只能有一个 `active` 配置。

### 5.3 `team`

运营团队或班组。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 团队 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `name` | `VARCHAR(128)` | 团队名称 |
| `leader_account_id` | `VARCHAR(64)` | 小组长账号 ID |
| `status` | `VARCHAR(32)` | `active`、`disabled` |
| `remark` | `TEXT` | 备注 |

建议索引：`idx_team_project(project_id, status)`。

### 5.4 `account`

平台账号。任务管理员、小组长、管理层优先飞书登录；采集员可使用平台账号密码。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 账号 ID |
| `account_code` | `VARCHAR(64)` | 账号或工号 |
| `name` | `VARCHAR(128)` | 姓名 |
| `role` | `VARCHAR(32)` | `management`、`task_admin`、`team_lead`、`collector`、`material_admin`、`qc_viewer` |
| `team_id` | `VARCHAR(64)` | 所属团队 |
| `manager_account_id` | `VARCHAR(64)` | 上级小组长或负责人 |
| `login_type` | `VARCHAR(32)` | `feishu`、`password` |
| `feishu_open_id` | `VARCHAR(128)` | 飞书用户 open_id |
| `password_hash` | `VARCHAR(255)` | 密码哈希，仅平台账号使用 |
| `status` | `VARCHAR(32)` | `active`、`disabled` |

建议索引：`uk_account_code(account_code)`、`idx_account_role(role, status)`、`idx_account_feishu_open_id(feishu_open_id)`。

### 5.5 `account_scope`

账号可访问项目、团队、工位范围。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 范围 ID |
| `account_id` | `VARCHAR(64)` | 账号 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `team_id` | `VARCHAR(64)` | 可访问团队 |
| `station_id` | `VARCHAR(64)` | 可访问工位 |
| `scope_type` | `VARCHAR(32)` | `project`、`team`、`station` |

建议索引：`idx_account_scope_account(account_id)`、`idx_account_scope_project(project_id, scope_type)`。

### 5.6 `workstation`

桌面采集工位。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 工位 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `team_id` | `VARCHAR(64)` | 所属团队 |
| `name` | `VARCHAR(128)` | 工位名称 |
| `station_code` | `VARCHAR(64)` | 工位编号 |
| `capacity_effective_hours_per_shift` | `DECIMAL(10,2)` | 单班次有效时长产能 |
| `status` | `VARCHAR(32)` | `active`、`maintenance`、`disabled` |
| `remark` | `TEXT` | 备注 |

建议索引：`uk_workstation_code(project_id, station_code)`、`idx_workstation_team(team_id, status)`。

## 6. 任务入池

### 6.1 `task_import_batch`

任务导入批次。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 导入批次 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `source_type` | `VARCHAR(32)` | `excel`、`manual`、`api` |
| `file_name` | `VARCHAR(255)` | 原始文件名 |
| `file_url` | `VARCHAR(512)` | 文件地址 |
| `submitted_by` | `VARCHAR(64)` | 提交人账号 ID |
| `status` | `VARCHAR(32)` | `received`、`parsing`、`pending_review`、`completed`、`failed` |
| `total_count` | `INT` | 总行数 |
| `candidate_count` | `INT` | 候选数 |
| `duplicate_count` | `INT` | 重复风险数 |
| `error_count` | `INT` | 错误数 |
| `error_summary` | `TEXT` | 错误摘要 |

建议索引：`idx_task_import_project(project_id, created_at)`、`idx_task_import_status(status)`。

### 6.2 `task_candidate`

候选任务。用于承载导入解析、查重、字段校验和人工审核结果。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 候选任务 ID |
| `batch_id` | `VARCHAR(64)` | 导入批次 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `external_task_id` | `VARCHAR(128)` | 外部任务编号 |
| `title` | `VARCHAR(255)` | 任务名称 |
| `standard_description` | `TEXT` | 标准描述 |
| `scene_l1` | `VARCHAR(128)` | 一级场景 |
| `scene_l2` | `VARCHAR(128)` | 二级场景 |
| `action` | `VARCHAR(128)` | 动作类型 |
| `required_quota` | `INT` | 需求量 |
| `target_effective_hours` | `DECIMAL(10,2)` | 目标有效时长 |
| `raw_payload` | `JSON` | 原始行数据 |
| `validation_errors` | `JSON` | 字段错误 |
| `duplicate_risk` | `VARCHAR(32)` | `none`、`low`、`medium`、`high` |
| `matched_task_id` | `VARCHAR(64)` | 命中的已有任务 |
| `similarity` | `DECIMAL(6,4)` | 相似度 |
| `constraint_status` | `VARCHAR(32)` | `passed`、`warning`、`failed` |
| `constraint_score` | `DECIMAL(6,2)` | 约束得分 |
| `material_match_status` | `VARCHAR(32)` | `matched`、`missing`、`needs_review` |
| `collection_readiness` | `VARCHAR(32)` | `ready`、`not_ready` |
| `status` | `VARCHAR(32)` | `pending_review`、`approved`、`duplicate`、`needs_fix`、`rejected` |
| `review_decision` | `VARCHAR(32)` | 审核结论 |
| `review_reason` | `TEXT` | 审核原因 |
| `reviewed_by` | `VARCHAR(64)` | 审核人 |
| `reviewed_at` | `DATETIME(3)` | 审核时间 |

建议索引：`idx_task_candidate_batch(batch_id, status)`、`idx_task_candidate_project(project_id, status)`、`idx_task_candidate_matched(matched_task_id)`。

### 6.3 `task`

正式任务池。只有审核通过的任务进入该表。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 任务 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `candidate_id` | `VARCHAR(64)` | 来源候选任务 ID |
| `external_task_id` | `VARCHAR(128)` | 外部任务编号 |
| `title` | `VARCHAR(255)` | 任务名称 |
| `standard_description` | `TEXT` | 标准描述 |
| `scene_l1` | `VARCHAR(128)` | 一级场景 |
| `scene_l2` | `VARCHAR(128)` | 二级场景 |
| `action` | `VARCHAR(128)` | 动作类型 |
| `required_quota` | `INT` | 总需求量 |
| `target_effective_hours` | `DECIMAL(10,2)` | 目标有效时长 |
| `current_effective_hours` | `DECIMAL(10,2)` | 已完成有效时长 |
| `status` | `VARCHAR(32)` | `ready_to_schedule`、`blocked`、`scheduled`、`dispatched`、`collecting`、`completed`、`paused`、`canceled` |
| `constraint_status` | `VARCHAR(32)` | `passed`、`warning`、`failed` |
| `material_status` | `VARCHAR(32)` | `ready`、`missing`、`needs_review` |
| `sop_status` | `VARCHAR(32)` | `ready`、`missing`、`draft` |
| `readiness_reason` | `TEXT` | 不可采集原因 |
| `source_type` | `VARCHAR(32)` | `excel`、`manual`、`api` |

建议索引：`uk_task_external(project_id, external_task_id)`、`idx_task_project_status(project_id, status)`、`idx_task_readiness(project_id, material_status, sop_status)`、`idx_task_title(title)`。

### 6.4 `task_sop`

任务 SOP。SOP 需要版本化，发布时可冻结到工单。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | SOP ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `version` | `INT` | 版本号 |
| `content` | `TEXT` | SOP 内容 |
| `attachment_urls` | `JSON` | 图片、视频或文件 |
| `status` | `VARCHAR(32)` | `draft`、`active`、`archived` |

建议索引：`uk_task_sop_version(task_id, version)`、`idx_task_sop_active(task_id, status)`。

## 7. 物料主数据

### 7.1 `material`

单品物料主数据。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 物料 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `name` | `VARCHAR(255)` | 物料名称 |
| `unit` | `VARCHAR(32)` | 单位，默认 `件` |
| `specification` | `VARCHAR(255)` | 规格 |
| `image_url` | `VARCHAR(512)` | 主图 |
| `owner_account_id` | `VARCHAR(64)` | 负责人 |
| `status` | `VARCHAR(32)` | `idle`、`planned`、`in_use`、`need_replenishment`、`unavailable` |
| `available_quantity` | `INT` | 可用于发布数量 |
| `reserved_quantity` | `INT` | 已发布或待发布占用数量 |
| `latest_inbound_at` | `DATETIME(3)` | 最近入库时间 |
| `latest_photo_url` | `VARCHAR(512)` | 最近入库照片 |
| `remark` | `TEXT` | 备注 |

建议索引：`uk_material_name(project_id, name)`、`idx_material_status(project_id, status)`。

### 7.2 `task_material_binding`

任务和物料强绑定关系。任务换物料必须产生新版本并重新审核。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 绑定 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `material_id` | `VARCHAR(64)` | 物料 ID |
| `required_quantity` | `INT` | 单个工位执行该任务所需数量 |
| `quantity_per_100` | `INT` | 每 100 目标量估算消耗 |
| `loss_factor` | `DECIMAL(6,2)` | 损耗系数 |
| `is_required` | `TINYINT(1)` | 是否必需 |
| `binding_version` | `INT` | 绑定版本 |
| `review_status` | `VARCHAR(32)` | `draft`、`pending_review`、`approved`、`needs_review`、`rejected` |
| `reviewed_by` | `VARCHAR(64)` | 审核人 |
| `reviewed_at` | `DATETIME(3)` | 审核时间 |
| `review_reason` | `TEXT` | 审核原因 |

建议索引：`idx_binding_task_version(task_id, binding_version)`、`idx_binding_material(material_id)`、`idx_binding_review(task_id, review_status)`。

### 7.3 `material_purchase_request`

轻量待采购需求。需求只保留 `pending_purchase` 和 `purchased` 两种状态；采购链接不能默认存在，可由任务管理员或物料管理员在待采购阶段补充。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 采购需求 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `material_id` | `VARCHAR(64)` | 物料 ID，未建物料时可为空 |
| `material_name` | `VARCHAR(255)` | 物料名称 |
| `requested_quantity` | `INT` | 需求数量 |
| `source_type` | `VARCHAR(32)` | `task_binding`、`release_check`、`manual` |
| `source_id` | `VARCHAR(64)` | 来源 ID |
| `status` | `VARCHAR(32)` | `pending_purchase`、`purchased` |
| `purchase_link` | `VARCHAR(512)` | 采购链接；有历史链接时用于“去采购”，无链接时先补充 |
| `purchased_at` | `DATETIME(3)` | 标为已采购时间 |
| `purchased_by_account_id` | `VARCHAR(64)` | 标为已采购操作人 |
| `owner_account_id` | `VARCHAR(64)` | 负责人 |
| `remark` | `TEXT` | 备注 |

建议索引：`idx_purchase_project_status(project_id, status)`、`idx_purchase_material(material_id)`。

### 7.4 `material_inbound_record`

拍照入库事件。入库成功后增加 `material.available_quantity`。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 入库记录 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `material_id` | `VARCHAR(64)` | 物料 ID |
| `material_name` | `VARCHAR(255)` | 提交时物料名称 |
| `inbound_quantity` | `INT` | 本次入库数量 |
| `photo_urls` | `JSON` | 入库照片，至少 1 张 |
| `remark` | `TEXT` | 备注 |
| `submitted_by` | `VARCHAR(64)` | 提交人 |
| `submitted_at` | `DATETIME(3)` | 提交时间 |

建议索引：`idx_inbound_material(material_id, submitted_at)`、`idx_inbound_project(project_id, submitted_at)`。

### 7.5 `material_schedule_lock`

物料占用记录，用于发布前检查和已发布工单占用，不承担完整库存流水职责。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 占用 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `material_id` | `VARCHAR(64)` | 物料 ID |
| `schedule_date` | `DATE` | 排期日期 |
| `shift_code` | `VARCHAR(32)` | 班次 |
| `station_id` | `VARCHAR(64)` | 工位 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `plan_id` | `VARCHAR(64)` | 长期计划 ID |
| `assignment_id` | `VARCHAR(64)` | 短期排期 ID |
| `work_order_id` | `VARCHAR(64)` | 工单 ID |
| `quantity` | `INT` | 占用数量 |
| `source_type` | `VARCHAR(32)` | `schedule`、`work_order` |
| `status` | `VARCHAR(32)` | `planned`、`locked`、`released`、`canceled` |

建议索引：`idx_material_lock_check(project_id, schedule_date, shift_code, material_id, station_id)`、`idx_material_lock_work_order(work_order_id)`。

## 8. 长短期排期

### 8.1 `schedule_plan`

长期排期计划，粒度为周或月，由任务管理员维护。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 计划 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `title` | `VARCHAR(255)` | 计划名称 |
| `plan_type` | `VARCHAR(32)` | `weekly`、`monthly` |
| `start_date` | `DATE` | 开始日期 |
| `end_date` | `DATE` | 结束日期 |
| `default_team_id` | `VARCHAR(64)` | 默认执行团队 |
| `daily_capacity_quota` | `INT` | 日目标量容量 |
| `capacity_effective_hours` | `DECIMAL(10,2)` | 可用有效工时 |
| `planned_quota` | `INT` | 计划总量 |
| `planned_effective_hours` | `DECIMAL(10,2)` | 预计有效时长 |
| `status` | `VARCHAR(32)` | `draft`、`checking`、`blocked`、`partially_releasable`、`releasable`、`released`、`in_progress`、`closed` |
| `saved_revision` | `INT` | 保存版本 |
| `published_revision` | `INT` | 已发布版本 |

建议索引：`idx_schedule_plan_project(project_id, start_date, end_date)`、`idx_schedule_plan_status(project_id, status)`。

### 8.2 `schedule_plan_item`

长期计划任务项。它代表某个正式任务在某个计划内的目标量和优先级。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 计划任务项 ID |
| `plan_id` | `VARCHAR(64)` | 计划 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `weekly_quota` | `INT` | 本计划目标量 |
| `priority` | `VARCHAR(32)` | `high`、`medium`、`low` |
| `planned_effective_hours` | `DECIMAL(10,2)` | 预计有效时长 |
| `readiness_status` | `VARCHAR(32)` | `releasable`、`waiting_material`、`missing_sop`、`blocked` |
| `block_reason` | `TEXT` | 阻塞原因 |
| `status` | `VARCHAR(32)` | `draft`、`scheduled`、`released`、`completed`、`canceled` |

建议索引：`uk_plan_item_task(plan_id, task_id)`、`idx_plan_item_status(plan_id, status)`。

### 8.3 `schedule_assignment`

短期/班次/工位排期明细，由小组长负责维护，任务管理员可查看和发布检查。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 排期明细 ID |
| `plan_id` | `VARCHAR(64)` | 长期计划 ID |
| `plan_item_id` | `VARCHAR(64)` | 计划任务项 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `team_id` | `VARCHAR(64)` | 执行团队 |
| `station_id` | `VARCHAR(64)` | 工位 ID |
| `scheduled_date` | `DATE` | 日期 |
| `shift_code` | `VARCHAR(32)` | `day`、`night` 或自定义班次 |
| `sequence_no` | `INT` | 工位内执行顺序 |
| `target_quota` | `INT` | 当班目标量 |
| `estimated_effective_hours` | `DECIMAL(10,2)` | 预计有效时长 |
| `status` | `VARCHAR(32)` | `unreleased`、`released`、`in_progress`、`paused`、`completed`、`canceled` |
| `change_reason` | `TEXT` | 调整原因 |

建议索引：`idx_assignment_station_date(plan_id, scheduled_date, shift_code, station_id)`、`idx_assignment_task(task_id, status)`、`idx_assignment_plan_item(plan_item_id)`。

排期规则：

- 同一任务可以拆到多个日期、班次、工位。
- 同一计划内，某任务所有 `schedule_assignment.target_quota` 合计不能超过 `schedule_plan_item.weekly_quota`。
- 已发布排期不能物理删除，只能取消或生成调整记录。
- 小组长可以调整短期排期，但不能修改长期目标量。

## 9. 发布检查与工单

### 9.1 `release_check`

发布前检查批次。每次保存排期或物料入库后可重新生成。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 检查 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `plan_id` | `VARCHAR(64)` | 计划 ID |
| `revision` | `INT` | 检查版本 |
| `status` | `VARCHAR(32)` | `releasable`、`partially_releasable`、`blocked` |
| `total_item_count` | `INT` | 检查项数量 |
| `ready_item_count` | `INT` | 可发布项数量 |
| `blocked_item_count` | `INT` | 阻塞项数量 |
| `warning_item_count` | `INT` | 警告项数量 |
| `summary` | `JSON` | 汇总信息 |

建议索引：`idx_release_check_plan(plan_id, revision)`、`idx_release_check_status(project_id, status)`。

### 9.2 `release_check_item`

发布前检查明细。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 明细 ID |
| `release_check_id` | `VARCHAR(64)` | 检查 ID |
| `plan_id` | `VARCHAR(64)` | 计划 ID |
| `plan_item_id` | `VARCHAR(64)` | 计划任务项 ID |
| `assignment_id` | `VARCHAR(64)` | 排期明细 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `station_id` | `VARCHAR(64)` | 工位 ID |
| `check_type` | `VARCHAR(32)` | `task_approved`、`executor_ready`、`material_ready`、`sop_ready`、`major_issue`、`minor_risk`、`station_conflict` |
| `result` | `VARCHAR(32)` | `passed`、`warning`、`blocked` |
| `reason` | `TEXT` | 原因 |
| `detail` | `JSON` | 结构化详情 |

建议索引：`idx_release_item_check(release_check_id, result)`、`idx_release_item_assignment(assignment_id)`、`idx_release_item_task(task_id, check_type)`。

发布检查口径：

- 阻塞项：任务未审核、无执行对象、物料不可用、SOP 缺失、存在未关闭重大异常、工位冲突。
- 警告项：轻微风险、目标量接近上限、近期有低风险异常。
- `blocked` 明细不能发布。
- `warning` 明细可由任务管理员或管理层确认继续，小组长不能确认发布风险。

### 9.3 `work_order`

工单主表。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 工单 ID |
| `code` | `VARCHAR(64)` | 工单编号 |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `plan_id` | `VARCHAR(64)` | 来源计划 |
| `release_check_id` | `VARCHAR(64)` | 来源发布检查 |
| `title` | `VARCHAR(255)` | 工单标题 |
| `target_team_id` | `VARCHAR(64)` | 目标团队 |
| `planned_quota` | `INT` | 计划量 |
| `completed_quota` | `INT` | 已完成量 |
| `planned_effective_hours` | `DECIMAL(10,2)` | 计划有效时长 |
| `status` | `VARCHAR(32)` | `draft`、`released`、`in_progress`、`paused`、`completed`、`closed`、`canceled` |
| `released_by` | `VARCHAR(64)` | 发布人 |
| `released_at` | `DATETIME(3)` | 发布时间 |

建议索引：`uk_work_order_code(code)`、`idx_work_order_plan(plan_id, status)`、`idx_work_order_project(project_id, status)`。

### 9.4 `work_order_item`

工单任务项，从可发布的 `schedule_assignment` 生成。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 工单项 ID |
| `work_order_id` | `VARCHAR(64)` | 工单 ID |
| `plan_id` | `VARCHAR(64)` | 计划 ID |
| `plan_item_id` | `VARCHAR(64)` | 计划任务项 ID |
| `assignment_id` | `VARCHAR(64)` | 排期明细 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `station_id` | `VARCHAR(64)` | 工位 ID |
| `scheduled_date` | `DATE` | 日期 |
| `shift_code` | `VARCHAR(32)` | 班次 |
| `target_quota` | `INT` | 目标量 |
| `completed_quota` | `INT` | 已完成量 |
| `status` | `VARCHAR(32)` | `released`、`in_progress`、`paused`、`completed`、`canceled` |
| `sop_snapshot` | `JSON` | 发布时 SOP 摘要 |

建议索引：`idx_work_order_item_order(work_order_id, status)`、`idx_work_order_item_station(scheduled_date, shift_code, station_id)`、`idx_work_order_item_task(task_id, status)`。

### 9.5 `work_order_material_snapshot`

发布时冻结物料清单。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 快照 ID |
| `work_order_id` | `VARCHAR(64)` | 工单 ID |
| `work_order_item_id` | `VARCHAR(64)` | 工单项 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `station_id` | `VARCHAR(64)` | 工位 ID |
| `material_id` | `VARCHAR(64)` | 物料 ID |
| `material_name` | `VARCHAR(255)` | 发布时物料名称 |
| `quantity` | `INT` | 发布时所需数量 |
| `unit` | `VARCHAR(32)` | 单位 |
| `image_url` | `VARCHAR(512)` | 发布时图片 |
| `binding_version` | `INT` | 绑定版本 |

建议索引：`idx_work_order_material_item(work_order_item_id)`、`idx_work_order_material_material(material_id)`。

## 10. 工位执行与结果回流

### 10.1 `station_execution_record`

工位执行记录。采集员看到的是当前工位/班次任务，不需要手动领取。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 执行记录 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `work_order_id` | `VARCHAR(64)` | 工单 ID |
| `work_order_item_id` | `VARCHAR(64)` | 工单项 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `station_id` | `VARCHAR(64)` | 工位 ID |
| `shift_code` | `VARCHAR(32)` | 班次 |
| `scheduled_date` | `DATE` | 日期 |
| `collector_account_id` | `VARCHAR(64)` | 采集员 |
| `status` | `VARCHAR(32)` | `waiting`、`material_confirming`、`collecting`、`paused`、`finished` |
| `target_quota` | `INT` | 目标量 |
| `completed_quota` | `INT` | 完成量 |
| `collected_effective_hours` | `DECIMAL(10,2)` | 已采有效时长 |
| `material_confirmed_at` | `DATETIME(3)` | 工位物料确认时间 |
| `started_at` | `DATETIME(3)` | 开始时间 |
| `finished_at` | `DATETIME(3)` | 完成时间 |

建议索引：`idx_execution_station_date(station_id, scheduled_date, shift_code, status)`、`idx_execution_work_order(work_order_id, status)`、`idx_execution_task(task_id, status)`。

### 10.2 `execution_progress_log`

执行进度日志。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 日志 ID |
| `execution_record_id` | `VARCHAR(64)` | 执行记录 ID |
| `event_type` | `VARCHAR(32)` | `start`、`progress`、`pause`、`resume`、`finish`、`material_issue` |
| `completed_quota_delta` | `INT` | 本次新增完成量 |
| `effective_hours_delta` | `DECIMAL(10,2)` | 本次新增有效时长 |
| `note` | `TEXT` | 备注 |
| `evidence_urls` | `JSON` | 现场图片或证据 |

建议索引：`idx_progress_execution(execution_record_id, created_at)`、`idx_progress_event(event_type, created_at)`。

### 10.3 `result_sync_batch`

结果回流批次。用于承载从工位执行或现有数据平台同步回来的统计。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 回流批次 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `source_type` | `VARCHAR(32)` | `station_execution`、`data_platform` |
| `source_ref` | `VARCHAR(255)` | 外部批次或任务引用 |
| `status` | `VARCHAR(32)` | `received`、`processing`、`completed`、`failed` |
| `item_count` | `INT` | 回流明细数 |
| `effective_hours` | `DECIMAL(10,2)` | 回流有效时长 |
| `error_summary` | `TEXT` | 错误摘要 |
| `synced_at` | `DATETIME(3)` | 同步时间 |

建议索引：`idx_result_sync_project(project_id, synced_at)`、`idx_result_sync_status(status)`。

### 10.4 `task_result_metric`

任务级结果统计。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 统计 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `task_id` | `VARCHAR(64)` | 任务 ID |
| `work_order_item_id` | `VARCHAR(64)` | 工单项 ID |
| `result_sync_batch_id` | `VARCHAR(64)` | 回流批次 ID |
| `metric_date` | `DATE` | 统计日期 |
| `completed_quota` | `INT` | 完成量 |
| `effective_hours` | `DECIMAL(10,2)` | 有效时长 |
| `passed_hours` | `DECIMAL(10,2)` | 已通过有效时长 |
| `rejected_hours` | `DECIMAL(10,2)` | 被驳回有效时长 |
| `quality_status` | `VARCHAR(32)` | `pending`、`passed`、`rejected` |

建议索引：`uk_task_metric_daily(task_id, work_order_item_id, metric_date)`、`idx_task_metric_project(project_id, metric_date)`。

## 11. 轻量异常与审计

### 11.1 `issue`

轻量问题登记。只覆盖登记、分派、处理、关闭，不做复杂流程。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 问题 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `source_type` | `VARCHAR(32)` | `task`、`material`、`schedule`、`work_order`、`execution` |
| `source_id` | `VARCHAR(64)` | 来源 ID |
| `task_id` | `VARCHAR(64)` | 关联任务 |
| `station_id` | `VARCHAR(64)` | 关联工位 |
| `material_id` | `VARCHAR(64)` | 关联物料 |
| `category` | `VARCHAR(64)` | 问题分类 |
| `severity` | `VARCHAR(32)` | `high`、`medium`、`low` |
| `summary` | `VARCHAR(255)` | 问题摘要 |
| `description` | `TEXT` | 问题说明 |
| `status` | `VARCHAR(32)` | `open`、`processing`、`closed`、`canceled` |
| `reporter_account_id` | `VARCHAR(64)` | 上报人 |
| `assignee_account_id` | `VARCHAR(64)` | 处理人 |
| `resolution` | `TEXT` | 处理结论 |
| `reported_at` | `DATETIME(3)` | 上报时间 |
| `closed_at` | `DATETIME(3)` | 关闭时间 |

建议索引：`idx_issue_project_status(project_id, status, severity)`、`idx_issue_task(task_id, status)`、`idx_issue_assignee(assignee_account_id, status)`。

### 11.2 `issue_attachment`

问题证据附件。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 附件 ID |
| `issue_id` | `VARCHAR(64)` | 问题 ID |
| `file_name` | `VARCHAR(255)` | 文件名 |
| `file_type` | `VARCHAR(64)` | 文件类型 |
| `file_url` | `VARCHAR(512)` | 文件地址 |
| `uploaded_by` | `VARCHAR(64)` | 上传人 |
| `uploaded_at` | `DATETIME(3)` | 上传时间 |

建议索引：`idx_issue_attachment(issue_id)`。

### 11.3 `operation_audit_log`

关键动作审计日志。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `VARCHAR(64)` | 日志 ID |
| `project_id` | `VARCHAR(64)` | 项目 ID |
| `actor_account_id` | `VARCHAR(64)` | 操作人 |
| `action` | `VARCHAR(64)` | 操作类型 |
| `entity_type` | `VARCHAR(64)` | 实体类型 |
| `entity_id` | `VARCHAR(64)` | 实体 ID |
| `before_data` | `JSON` | 变更前 |
| `after_data` | `JSON` | 变更后 |
| `client_ip` | `VARCHAR(64)` | 客户端 IP |
| `created_at` | `DATETIME(3)` | 操作时间 |

建议索引：`idx_audit_entity(entity_type, entity_id, created_at)`、`idx_audit_actor(actor_account_id, created_at)`、`idx_audit_project(project_id, created_at)`。

## 12. 发布前检查算法

输入：

- `schedule_plan`
- `schedule_plan_item`
- `schedule_assignment`
- `task`
- `task_sop`
- `task_material_binding`
- `material`
- `material_schedule_lock`
- 未关闭重大 `issue`

检查步骤：

1. 找到计划内未取消的 `schedule_assignment`。
2. 校验任务必须存在且状态允许排期或发布。
3. 校验任务 SOP 必须为 `active`。
4. 校验任务物料绑定必须为 `approved`。
5. 按 `scheduled_date + shift_code + material_id + station_id` 分组，取同一工位同一班次内同物料最大需求量。
6. 再按 `scheduled_date + shift_code + material_id` 汇总所有工位需求。
7. 如果汇总需求大于 `material.available_quantity`，生成 `material_ready = blocked`。
8. 校验工位状态、班次冲突和未关闭重大异常。
9. 生成 `release_check` 和 `release_check_item`。

物料冲突口径：

```text
同日同班次同工位物料需求 = max(该工位该班次所有任务对该物料的 required_quantity)
同日同班次物料总需求 = sum(所有工位的同日同班次同物料需求)
如果总需求 > material.available_quantity，则阻塞发布
```

发布事务：

1. 锁定计划和最新发布检查版本。
2. 只允许发布 `passed` 或已确认 `warning` 的排期明细。
3. 创建 `work_order`。
4. 创建 `work_order_item`。
5. 创建 `work_order_material_snapshot`。
6. 创建或更新 `material_schedule_lock` 为发布占用。
7. 更新排期、计划项、任务状态。
8. 写入 `operation_audit_log`。

## 13. 推荐接口

### 13.1 任务接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/tasks` | 查询正式任务池 |
| `POST` | `/api/tasks` | 创建单个任务 |
| `GET` | `/api/tasks/{task_id}` | 查询任务详情 |
| `POST` | `/api/task-import-batches` | 创建导入批次 |
| `GET` | `/api/task-import-batches/{batch_id}/candidates` | 查询候选任务 |
| `POST` | `/api/task-candidates/{candidate_id}/decision` | 审核候选任务 |

### 13.2 排期接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/schedule-plans` | 查询长期计划 |
| `POST` | `/api/schedule-plans` | 创建长期计划 |
| `PUT` | `/api/schedule-plans/{plan_id}/items` | 保存计划任务项 |
| `PUT` | `/api/schedule-plans/{plan_id}/assignments` | 保存短期/班次/工位排期 |
| `POST` | `/api/schedule-plans/{plan_id}/release-check` | 运行发布前检查 |
| `POST` | `/api/schedule-plans/{plan_id}/release` | 发布计划生成工单 |

### 13.3 物料接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/materials` | 查询物料台账 |
| `POST` | `/api/materials` | 新建物料 |
| `PUT` | `/api/tasks/{task_id}/material-bindings` | 保存任务物料绑定 |
| `POST` | `/api/tasks/{task_id}/material-bindings/{binding_version}/review` | 审核物料绑定 |
| `GET` | `/api/material-purchase-requests?status=pending_purchase` | 查询待采购需求 |
| `PATCH` | `/api/material-purchase-requests/{request_id}/purchase-link` | 添加或更新购买链接 |
| `POST` | `/api/material-purchase-requests/{request_id}/mark-purchased` | 标为已采购，并从待采购列表移除 |
| `POST` | `/api/material-inbounds` | 拍照入库 |
| `POST` | `/api/schedule-plans/{plan_id}/material-conflict-check` | 物料冲突检查 |

### 13.4 执行与回流接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/stations/{station_id}/current-tasks` | 查询当前工位/班次任务 |
| `POST` | `/api/execution-records/{id}/progress` | 登记执行进度 |
| `POST` | `/api/issues` | 上报现场、物料或任务问题 |
| `GET` | `/api/result-sync-batches` | 查询结果回流批次 |
| `GET` | `/api/tasks/{task_id}/result-metrics` | 查询任务结果统计 |

## 14. 权限规则

| 角色 | 允许 | 不允许 |
| --- | --- | --- |
| 管理层 | 查看项目、风险、统计，确认部分风险继续发布 | 直接代替采集员执行任务 |
| 任务管理员 | 任务入池审核、长期排期、发布检查、待采购需求、工单发布 | 拍照入库、现场采集 |
| 小组长 | 短期排期、工位调整、执行进度、低风险问题处理 | 任务入池审核、修改长期目标、确认发布阻塞项 |
| 采集员 | 查看工位任务、登记执行进度、上报问题 | 手动领任务、改排期、审核任务 |
| 物料管理员 | 物料台账、待采购需求、拍照入库 | 发布工单、修改任务目标 |

## 15. 测试和验收场景

1. 任务导入后生成 `task_import_batch` 和 `task_candidate`，审核通过后生成 `task`。
2. 任务缺 SOP 时可进入计划，但发布检查生成阻塞项。
3. 任务物料绑定为 `needs_review` 时，发布检查生成阻塞项。
4. 同日同班次同物料跨工位需求超过可用数量时，发布检查生成物料阻塞项。
5. 拍照入库后，`material.available_quantity` 增加，并重新计算未发布计划检查结果。
6. 小组长调整短期排期后，系统重新生成发布前检查。
7. 发布计划时创建工单、工单项、物料快照和物料占用，并写审计日志。
8. 工位执行记录按工位/班次展示，不出现采集员手动领任务。
9. 结果回流更新 `task_result_metric` 和 `task.current_effective_hours`。
10. 未关闭高严重级问题关联任务或工位时，发布检查生成阻塞项。

## 16. 后端实现顺序

1. 建立项目、账号、团队、工位基础表。
2. 实现任务导入、候选审核、正式任务池。
3. 实现物料主数据、任务物料绑定、拍照入库。
4. 实现长期计划、短期排期和发布前检查。
5. 实现工单发布事务和物料快照。
6. 实现工位执行记录和进度日志。
7. 实现结果回流统计。
8. 实现轻量问题登记和审计日志。

## 17. 明确不做

- 不设计 GoPro 外采流程。
- 不设计 Pico 试采流程。
- 不设计 VN 独立数据提交页。
- 不把飞书多维表格作为物料主数据源。
- 不做复杂仓储系统，例如库位、出库单、退库、供应商结算。
- 不做完整标注和质检工作台。
- 不做自动派单算法。
