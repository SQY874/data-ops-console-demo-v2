# 桌面工位采集运营管理平台设计文档

## 1. 文档目标

本文档面向前端和后端开发，用于定义“桌面工位采集”运营管理平台的业务边界、核心模块、数据模型、页面能力和接口契约。

本期只设计运营管理平台，不设计完整工位端、采集 App、标注工具或质检工具。运营平台需要能完成以下闭环：

1. 任务进入正式任务池。
2. 运营提前做人工排期。
3. 系统根据排期汇总物料需求并做发布前检查。
4. 任务管理员发布工单。
5. 运营侧追踪工位执行、回传、质检和异常闭环。

当前代码基础：

- 模块入口：`src/app.mjs`
- 业务规则：`src/domain.mjs`
- 演示数据：`mock/mockData.mjs`
- 测试覆盖：`tests/mock-flow.test.mjs`

## 2. 系统范围

### 2.1 本期包含

- 任务管理：单个录入、批量导入、查重、审核、正式任务池。
- 人工排期：按周计划、日期、工位、任务量提前排期。
- 物料管理：物料主数据、任务物料关系、库存、采购、到货、验收、缺口。
- 工单下发：发布前检查、部分发布、生成执行工单。
- 执行追踪：运营侧查看工位、采集员、完成量、异常。
- 回传质检：运营侧查看提交批次、质检状态、驳回原因。
- 异常闭环：物料、现场、上传、质检等问题统一登记和处理。

### 2.2 本期不包含

- 采集员移动端完整执行流程。
- 工位设备控制、相机控制、视频上传 SDK。
- 标注工具内部交互。
- 质检工具内部抽样和播放器能力。
- 自动派单算法。

## 3. 总体业务主线

```mermaid
flowchart LR
  A["任务入池"] --> B["人工排期"]
  B --> C["物料齐套检查"]
  C --> D["工单发布"]
  D --> E["执行追踪"]
  E --> F["数据回传与质检"]
  F --> G["异常闭环"]
  G --> B
```

核心原则：

- 任务是否能做，由任务审核和约束检查决定。
- 任务何时做、在哪个工位做，由运营人工提前排期决定。
- 任务能否发布，由物料、SOP、任务状态和排期状态共同决定。
- 工单发布后，运营平台只追踪执行状态，不承载完整采集执行工具。
- 所有异常必须能关联回任务、排期、工单、物料或提交批次。

## 4. 模块拆分

| 模块 | 主要用户 | 核心职责 | 当前代码对应 |
| --- | --- | --- | --- |
| 任务中心 | 任务管理员 | 任务录入、导入、查重、审核、任务池 | `task-intake` |
| 人工排期中心 | 任务管理员 | 周计划、工位日历、任务量、优先级 | `schedule-dispatch` |
| 物料中心 | 物料采购员、任务管理员 | 采购、到货、验收、缺口、发布前检查 | `materials` + `domain.mjs` |
| 工单下发中心 | 任务管理员 | 发布工单、部分发布、生成派工任务 | `workOrders` |
| 执行追踪中心 | 运营组长、任务管理员 | 查看工位执行、采集员、完成量、异常 | `execution` |
| 回传质检中心 | 运营组长、质检审核员 | 查看提交批次、质检结果、驳回 | `submissions` / `reviews` |
| 异常闭环中心 | 多角色 | 登记、分派、处理、复核、关闭问题 | `issues` |

## 5. 任务中心设计

### 5.1 业务目标

任务中心解决三个问题：

1. 任务从哪里来：单个录入、Excel 批量导入、外部系统同步。
2. 任务能不能做：字段是否完整、是否重复、约束是否通过、是否有物料和 SOP。
3. 任务什么时候进入正式任务池：必须经过审核并形成可追踪状态。

### 5.2 页面能力

#### 5.2.1 任务管理首页

入口卡片：

- 任务池
- 单个任务录入
- 批量任务导入

首页需要展示：

- 全部任务数
- 已采集任务数
- 未采集任务数
- 缺 SOP 任务数
- 缺物料任务数
- 未排期任务数

#### 5.2.2 单个任务录入

必填字段：

- 任务 ID
- 任务名称
- 标准描述
- 所属项目
- 一级场景
- 二级场景
- 动作类型
- 需求量
- 物料

选填字段：

- SOP
- 采集注意事项
- 失败判定
- 参考图片或视频
- 外部任务编号

保存规则：

- 必填字段不完整时不能保存。
- 任务 ID 在项目内唯一。
- 选择物料后，只表示建立任务物料关系，不表示物料已齐套。
- SOP 可后补，但缺 SOP 的任务不能发布。

#### 5.2.3 批量任务导入

导入流程：

1. 上传 Excel。
2. 后端解析任务行。
3. 字段标准化。
4. 必填字段校验。
5. 查重。
6. 约束检查。
7. 生成候选任务。
8. 任务管理员审核。
9. 审核通过后进入正式任务池。

导入结果状态：

- `parsed`：解析成功。
- `parse_failed`：解析失败。
- `validation_failed`：字段校验失败。
- `duplicate_risk`：存在重复风险。
- `constraint_failed`：约束不通过。
- `pending_review`：等待人工审核。
- `approved`：已入池。
- `rejected`：已拒绝。
- `needs_fix`：退回修正。

#### 5.2.4 正式任务池

列表字段：

- 采集状态
- 任务 ID
- 任务名称
- 标准描述
- 场景
- 动作
- 需求量
- 物料状态
- SOP 状态
- 排期状态
- 工单状态
- 质检状态

筛选能力：

- 按状态筛选
- 按工位筛选
- 按物料是否齐套筛选
- 按 SOP 是否完整筛选
- 按任务名称、ID、物料、SOP 搜索

任务详情需要展示：

- 基础信息
- 标准描述
- SOP
- 物料清单
- 排期记录
- 工单记录
- 提交批次
- 质检记录
- 关联异常

### 5.3 任务状态机

任务中心建议拆成两个状态：候选任务状态和正式任务状态。

#### 5.3.1 候选任务状态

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

状态说明：

| 状态 | 中文名 | 说明 |
| --- | --- | --- |
| `imported` | 已导入 | 文件已接收，等待解析或已完成基础解析 |
| `parse_failed` | 解析失败 | 文件格式或字段解析失败 |
| `validation_failed` | 字段失败 | 必填字段缺失、格式错误 |
| `pending_review` | 待审核 | 可由任务管理员判断是否入池 |
| `approved` | 已批准 | 转为正式任务 |
| `duplicate` | 重复任务 | 和已有任务重复，不能入池 |
| `needs_fix` | 需修正 | 退回提交方修正 |
| `rejected` | 已拒绝 | 明确不做 |

#### 5.3.2 正式任务状态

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

正式状态建议：

| 状态 | 中文名 | 进入条件 |
| --- | --- | --- |
| `ready_to_schedule` | 可排期 | 任务审核通过，基础字段完整 |
| `blocked` | 阻塞 | 缺物料、缺 SOP、constraint 未通过或人工暂停 |
| `scheduled` | 已排期 | 已进入某个排期计划 |
| `material_checking` | 物料检查中 | 排期保存后系统汇总物料需求 |
| `releasable` | 可发布 | 物料、SOP、任务状态均通过 |
| `dispatched` | 已下发 | 已生成工单或派工任务 |
| `collecting` | 采集中 | 工位执行中 |
| `submitted` | 已提交 | 已产生提交批次 |
| `reviewing` | 质检中 | 批次进入质检 |
| `rejected` | 质检驳回 | 质检不通过，需要补采、返工或修正 |
| `completed` | 已完成 | 质检通过并计入完成量 |
| `paused` | 已暂停 | 人工暂停或异常阻断 |
| `canceled` | 已取消 | 不再执行 |

### 5.4 后端数据模型

#### 5.4.1 `task_import_batch`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 导入批次 ID |
| `project_id` | string | 项目 ID |
| `source_type` | string | Excel、API、手工 |
| `file_name` | string | 原始文件名 |
| `submitted_by` | string | 提交人 |
| `status` | string | 批次状态 |
| `total_count` | number | 总行数 |
| `candidate_count` | number | 候选数 |
| `duplicate_count` | number | 重复数 |
| `error_count` | number | 错误数 |
| `created_at` | datetime | 创建时间 |

#### 5.4.2 `task_candidate`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 候选任务 ID |
| `batch_id` | string | 导入批次 ID |
| `project_id` | string | 项目 ID |
| `external_task_id` | string | 外部任务编号 |
| `title` | string | 任务名称 |
| `standard_description` | text | 标准描述 |
| `scene_l1` | string | 一级场景 |
| `scene_l2` | string | 二级场景 |
| `action` | string | 动作类型 |
| `required_quota` | number | 需求量 |
| `duplicate_risk` | string | 高、中、低 |
| `matched_task_id` | string | 命中的已有任务 |
| `similarity` | number | 相似度 |
| `validation_errors` | json | 字段错误 |
| `constraint_status` | string | 约束检查状态 |
| `constraint_score` | number | 约束分 |
| `material_match_status` | string | 物料匹配状态 |
| `status` | string | 候选任务状态 |
| `review_decision` | string | 审核结论 |
| `review_reason` | text | 审核原因 |

#### 5.4.3 `task`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 任务 ID |
| `project_id` | string | 项目 ID |
| `external_task_id` | string | 外部任务编号 |
| `title` | string | 任务名称 |
| `standard_description` | text | 标准描述 |
| `scene_l1` | string | 一级场景 |
| `scene_l2` | string | 二级场景 |
| `action` | string | 动作类型 |
| `required_quota` | number | 总需求量 |
| `status` | string | 正式任务状态 |
| `constraint_status` | string | 约束状态 |
| `material_status` | string | 物料状态 |
| `sop_status` | string | SOP 状态 |
| `source` | string | 来源 |
| `created_by` | string | 创建人 |
| `created_at` | datetime | 创建时间 |
| `updated_at` | datetime | 更新时间 |

#### 5.4.4 `task_sop`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | SOP ID |
| `task_id` | string | 任务 ID |
| `content` | text | SOP 内容 |
| `version` | number | 版本 |
| `status` | string | 草稿、可用、废弃 |
| `updated_by` | string | 更新人 |
| `updated_at` | datetime | 更新时间 |

### 5.5 推荐接口

#### 查询任务池

`GET /api/tasks`

请求参数：

| 参数 | 说明 |
| --- | --- |
| `project_id` | 项目 ID |
| `status` | 任务状态 |
| `material_status` | 物料状态 |
| `sop_status` | SOP 状态 |
| `station_id` | 工位 ID |
| `keyword` | 搜索关键词 |
| `page` | 页码 |
| `page_size` | 每页数量 |

返回重点：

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

#### 创建单个任务

`POST /api/tasks`

后端校验：

- `id` 或系统生成 ID 必须唯一。
- `title`、`standard_description`、`project_id` 必填。
- 如果绑定物料，需要校验物料存在。
- 初始状态根据字段完整度判断为 `ready_to_schedule` 或 `blocked`。

#### 导入任务

`POST /api/task-import-batches`

返回：

```json
{
  "batch_id": "import-20260520-vn",
  "status": "pending_review",
  "total_count": 100,
  "candidate_count": 92,
  "error_count": 8
}
```

#### 审核候选任务

`POST /api/task-candidates/{id}/decision`

请求体：

```json
{
  "decision": "approved",
  "reason": "字段完整，非重复任务，可进入任务池"
}
```

后端行为：

- `approved`：创建正式任务。
- `duplicate`：记录命中任务，不创建正式任务。
- `needs_fix`：回到修正队列。
- `rejected`：终止。

## 6. 人工排期中心设计

### 6.1 业务目标

人工排期中心解决四个问题：

1. 本周要做哪些任务。
2. 每个任务本周做多少量。
3. 哪些任务安排到哪天、哪个工位。
4. 哪些任务已经满足发布条件，哪些被物料或 SOP 阻断。

本期不做自动派单。系统只提供校验、汇总、风险提示和批量辅助能力，最终排期由任务管理员人工确认。

### 6.2 页面能力

#### 6.2.1 周计划列表

展示字段：

- 计划名称
- 日期范围
- 项目
- 计划任务数
- 本周目标量
- 预计工时
- 产能上限
- 可发布任务数
- 待物料任务数
- 状态

操作：

- 新建计划
- 编辑计划
- 复制上周计划
- 关闭计划
- 查看发布前检查

#### 6.2.2 周计划编辑

编辑字段：

- 计划名称
- 开始日期
- 结束日期
- 日可用产能
- 默认执行团队
- 任务包
- 每个任务的本周目标量
- 每个任务的优先级
- 每个任务的预计工时

任务选择规则：

- 只展示正式任务池中可排期或可修复的任务。
- 已取消、已完成任务默认不展示。
- 已在其他未关闭计划中的任务需要提示冲突。
- 缺物料或缺 SOP 的任务可以加入计划，但不能发布。

#### 6.2.3 工位日历

维度：

- 行：日期。
- 列：工位。
- 单元格：排期明细。

支持操作：

- 将任务分配到某个日期和工位。
- 调整任务日期。
- 调整任务工位。
- 修改当天目标量。
- 标记暂停。
- 查看物料和 SOP 阻塞原因。

当前 demo 把 `assignedStation` 和 `scheduledDate` 放在任务对象上。正式后端不建议这样做，因为一个任务可能跨多天、多工位执行。正式模型应使用独立的 `schedule_assignment`。

#### 6.2.4 发布前检查

检查项：

- 任务是否在正式任务池。
- 任务是否有可用 SOP。
- 任务 constraint 是否通过。
- 任务是否已匹配物料。
- 物料是否到货并验收。
- 库存是否满足本计划需求。
- 当前任务是否被其他开放工单占用。
- 工位是否存在排期冲突。

检查结果：

- `releasable`：全部可发布。
- `partially_releasable`：部分任务可发布。
- `blocked`：全部阻断。

### 6.3 排期状态机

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

状态说明：

| 状态 | 中文名 | 说明 |
| --- | --- | --- |
| `draft` | 草稿 | 可编辑，未进行正式检查 |
| `checking` | 检查中 | 物料、SOP、工位冲突检查中 |
| `blocked` | 不可发布 | 没有任务满足发布条件 |
| `partially_releasable` | 部分可发布 | 部分任务可先发布 |
| `releasable` | 可发布 | 全部任务满足发布条件 |
| `released` | 已发布 | 已生成工单 |
| `in_progress` | 执行中 | 工单已开始执行 |
| `paused` | 已暂停 | 人工暂停或异常阻断 |
| `completed` | 已完成 | 计划目标完成 |
| `closed` | 已关闭 | 计划归档 |

### 6.4 后端数据模型

#### 6.4.1 `schedule_plan`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 排期计划 ID |
| `project_id` | string | 项目 ID |
| `title` | string | 计划名称 |
| `start_date` | date | 开始日期 |
| `end_date` | date | 结束日期 |
| `daily_capacity_quota` | number | 日可用产能 |
| `capacity_hours` | number | 可用工时 |
| `planned_quota` | number | 计划总量 |
| `planned_hours` | number | 预计工时 |
| `default_executor` | string | 默认执行团队 |
| `status` | string | 计划状态 |
| `created_by` | string | 创建人 |
| `created_at` | datetime | 创建时间 |

#### 6.4.2 `schedule_plan_item`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 计划任务项 ID |
| `plan_id` | string | 计划 ID |
| `task_id` | string | 任务 ID |
| `weekly_quota` | number | 本周目标量 |
| `priority` | string | 高、中、低 |
| `planned_hours` | number | 预计工时 |
| `readiness_status` | string | 可发布、待物料、缺 SOP、阻塞 |
| `block_reason` | text | 阻塞原因 |

#### 6.4.3 `schedule_assignment`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 排期明细 ID |
| `plan_id` | string | 计划 ID |
| `plan_item_id` | string | 计划任务项 ID |
| `task_id` | string | 任务 ID |
| `station_id` | string | 工位 ID |
| `scheduled_date` | date | 排期日期 |
| `target_quota` | number | 当天目标量 |
| `estimated_hours` | number | 预计工时 |
| `status` | string | 未发布、已发布、执行中、暂停、完成、取消 |

#### 6.4.4 `workstation`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 工位 ID |
| `project_id` | string | 项目 ID |
| `name` | string | 工位名称 |
| `team` | string | 所属团队 |
| `status` | string | 可用、停用、维护中 |
| `capacity_quota_per_day` | number | 日产能 |

### 6.5 排期核心规则

#### 6.5.1 计划保存规则

- 计划名称、开始日期、结束日期、日可用产能必填。
- 结束日期不能早于开始日期。
- 至少选择一个任务。
- 每个任务的本周目标量必须大于 0。
- 保存计划时可以存在阻塞任务，但必须写清阻塞原因。

#### 6.5.2 工位分配规则

- 同一工位同一日期可以安排多个任务，但总预计工时不能超过工位日容量。
- 同一任务可以拆到多个日期或多个工位。
- 同一计划内，所有 `schedule_assignment.target_quota` 之和不能超过该任务的 `weekly_quota`。
- 已发布的排期明细不能直接删除，只能取消或调整后生成变更记录。

#### 6.5.3 发布规则

- 只有 `releasable` 的计划项可以发布。
- `partially_releasable` 时，只发布满足条件的任务项。
- 缺物料、缺 SOP、constraint 未通过的任务项保留在计划中。
- 物料验收完成后，系统重新计算可发布状态。
- 发布后生成 `work_order` 和 `work_order_item`。

#### 6.5.4 物料需求计算

计算口径：

```text
物料需求量 = ceil(任务本周目标量 / 100 * 每 100 条任务用量 * 损耗系数)
```

如果多个任务共享同一物料，需要按计划汇总后统一判断库存和占用量。

当前代码已有近似逻辑：`materialDemandForPlan(plan, materials, taskMaterialLinks)`。

### 6.6 推荐接口

#### 查询周计划

`GET /api/schedule-plans`

请求参数：

| 参数 | 说明 |
| --- | --- |
| `project_id` | 项目 ID |
| `status` | 计划状态 |
| `start_date` | 开始日期 |
| `end_date` | 结束日期 |

#### 创建计划

`POST /api/schedule-plans`

请求体：

```json
{
  "project_id": "vn-tabletop",
  "title": "桌面工位采集第 21 周排期",
  "start_date": "2026-05-22",
  "end_date": "2026-05-28",
  "daily_capacity_quota": 160,
  "default_executor": "石景山一组"
}
```

#### 保存计划任务项

`PUT /api/schedule-plans/{plan_id}/items`

请求体：

```json
{
  "items": [
    {
      "task_id": "task-vn-002",
      "weekly_quota": 180,
      "priority": "中",
      "planned_hours": 43
    }
  ]
}
```

#### 保存工位日历排期

`PUT /api/schedule-plans/{plan_id}/assignments`

请求体：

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

#### 运行发布前检查

`POST /api/schedule-plans/{plan_id}/release-check`

返回：

```json
{
  "status": "partially_releasable",
  "total_task_count": 5,
  "ready_task_count": 3,
  "blocked_task_count": 2,
  "blocked_items": [
    {
      "task_id": "task-vn-001",
      "reason": "厨房标准物料包待验收"
    }
  ],
  "material_rows": []
}
```

#### 发布计划

`POST /api/schedule-plans/{plan_id}/release`

请求体：

```json
{
  "release_mode": "ready_only",
  "task_ids": ["task-vn-002", "task-vn-003", "task-vn-006"]
}
```

后端行为：

- 校验所选任务仍然可发布。
- 创建工单。
- 创建工单任务项。
- 创建物料占用记录。
- 更新计划项状态。
- 写操作日志。

## 7. 前后端分工建议

### 7.1 前端重点

- 任务池表格：筛选、排序、详情抽屉。
- 单个任务录入表单：必填校验、物料搜索选择。
- 批量导入页：批次列表、候选任务审核。
- 周计划编辑器：任务选择、目标量、优先级、产能估算。
- 工位日历：日期、工位、排期明细拖拽或快捷调整。
- 发布前检查页：可发布、待物料、缺 SOP、冲突原因。

### 7.2 后端重点

- 任务状态流转必须由后端控制。
- 导入、查重、约束检查需要异步任务或批处理能力。
- 排期保存、物料需求计算、发布前检查必须幂等。
- 发布工单需要事务保护。
- 发布后不能直接物理删除排期明细。
- 所有关键动作写审计日志。

## 8. 待确认问题

1. 工位是固定 12 个，还是每个项目可配置不同工位数量？
2. 一个任务跨多个工位时，是否需要限制同一天最大并行工位数？
3. 任务目标量是“视频条数”“动作次数”还是“有效样本数”？
4. SOP 是否必须版本化并冻结到工单？
5. 物料占用是在发布计划时发生，还是保存排期时预占？
6. 工单发布后，运营是否允许直接改排期，还是必须走变更单？
7. 质检驳回后的任务，是回到原计划补采，还是生成新补采任务？

