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
- 物料管理：单品物料、任务强绑定、拍照入库、轻量可用数量、发布冲突门禁。
- 工单下发：发布前检查、部分发布、生成执行工单。
- 执行追踪：运营侧查看工位、采集员、完成量、异常。
- 回传质检：运营侧查看提交批次、质检状态、驳回原因。
- 异常闭环：物料、现场、上传、质检等问题统一登记和处理。

### 2.2 本期不包含

- 采集员移动端完整执行流程。
- 自动派单算法。

## 3. 总体业务主线

```mermaid
flowchart LR
  A["任务入池"] --> B["人工排期"]
  B --> C["物料可用与冲突检查"]
  C --> D["工单发布"]
  D --> E["执行追踪"]
  E --> F["数据回传与质检"]
  F --> G["异常闭环"]
  G --> B
```

核心原则：

- 任务是否能做，由任务审核和约束检查决定。
- 任务何时做、在哪个工位做，由运营人工提前排期决定。
- 任务能否发布，由任务物料绑定、物料可用数量、SOP、任务状态和排期冲突共同决定。
- 物料按单品管理，不做物料包；任务换物料必须重新审核。
- 工单发布后，运营平台只追踪执行状态，不承载完整采集执行工具。
- 所有异常必须能关联回任务、排期、工单、物料或提交批次。

## 4. 模块拆分

| 模块 | 主要用户 | 核心职责 | 当前代码对应 |
| --- | --- | --- | --- |
| 任务中心 | 任务管理员 | 任务录入、导入、查重、审核、任务池 | `task-intake` |
| 人工排期中心 | 任务管理员 | 周计划、工位日历、任务量、优先级 | `schedule-dispatch` |
| 物料中心 | 物料管理员、任务管理员 | 单品物料、任务绑定、待采购需求、拍照入库、排期冲突门禁 | `materials` + `material-purchase` + `domain.mjs` |
| 工单下发中心 | 任务管理员 | 发布工单、部分发布、生成派工任务 | `workOrders` |
| 执行追踪中心 | 运营组长、任务管理员 | 查看工位执行、完成量、异常 | `execution` |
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
- 目标有效时长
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
- 目标有效时长必须大于 0，用于定义该任务创建时的有效数据产出目标。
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
| `target_effective_hours` | number | 目标有效时长，单位小时 |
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
- `title`、`standard_description`、`project_id`、`target_effective_hours` 必填。
- `target_effective_hours` 必须大于 0。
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
- 任务物料绑定是否已审核通过。
- 物料是否已拍照入库并形成可用数量。
- 物料可用数量是否满足本计划需求。
- 同一日期、同一物料、不同工位的占用是否超过可用数量。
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

`schedule_plan_item.id` 和 `task_id` 的区别：

- `task_id` 是任务主数据 ID，代表一个长期存在的采集任务，例如“马克杯按颜色分类”。
- `schedule_plan_item.id` 是某个任务被放进某个排期计划后生成的计划行 ID，只在该计划内代表这一次排期安排。
- 同一个 `task_id` 可以出现在多个周计划中，每个计划里的目标量、优先级、预计工时和阻塞原因都可能不同。
- 工位日历 `schedule_assignment` 应关联到具体的 `schedule_plan_item.id`，这样能明确它属于哪一次排期，而不是只关联任务主数据。

示例：

```text
task_id = task-vn-003
任务名称 = 马克杯按颜色分类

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
- 拍照入库完成后，系统重新计算可发布状态和同日工位冲突。
- 任务换物料后必须重新审核，审核通过前不能发布。
- 发布后生成 `work_order` 和 `work_order_item`。

#### 6.5.4 物料需求与冲突计算

任务物料绑定口径：

```text
单个工位执行任务所需物料数 = task_material_binding.required_quantity
```

发布前冲突检查口径：

```text
同日同工位物料需求 = max(该日期该工位上所有任务对该物料的 required_quantity)
同日物料总需求 = sum(该日期所有工位的同日同工位物料需求)
如果同日物料总需求 > material_availability.available_quantity，则该物料冲突
```

默认规则：

- 同一日期、同一工位上的多个任务默认顺序执行，所以同一物料取最大需求量，不累加。
- 同一日期、不同工位上的任务默认可能并行执行，所以同一物料需要按工位累加。
- 不同日期默认不冲突。
- 如果后续支持上午、下午或小时级排期，可把“日期”替换成“时间段”后沿用同一公式。

当前代码已有周计划物料需求近似逻辑：`materialDemandForPlan(plan, materials, taskMaterialLinks)`。正式后端需要在此基础上增加按日期、工位维度的冲突检查。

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
      "reason": "马克杯未拍照入库或可用数量不足"
    }
  ],
  "material_rows": [],
  "material_conflicts": [
    {
      "material_id": "mat-cup-001",
      "material_name": "马克杯",
      "scheduled_date": "2026-05-22",
      "available_quantity": 1,
      "required_quantity": 2,
      "conflict_stations": ["station-01", "station-02"],
      "reason": "同一日期不同工位占用超过可用数量"
    }
  ]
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

## 7. 物料中心设计

### 7.1 业务目标

物料中心不是完整库存系统，而是采集运营平台的发布门禁模块。它解决四个问题：

1. 每个任务需要哪些单品物料。
2. 任务绑定的物料是否已审核通过。
3. 物料是否已经拍照入库并具备可用数量。
4. 当前排期是否造成同一物料在不同工位之间冲突。

本期不做重库存能力：不做库位、入库单、出库单、退库、损耗、供应商结算。物料数量只服务于发布判断和工位物料清单展示。

### 7.2 已确认设计原则

- 物料按单品管理，不做物料包。
- 库存模型轻量化，只关心发布门禁需要的可用数量、运营状态和拍照入库记录。
- 入库是一次“拍照提交”事件，不是物料主状态；拍照入库成功后增加可用数量。
- 任务和物料强绑定，任务换物料必须重新审核。
- 工位执行任务时需要看到该任务的物料清单。
- 同一日期、同一物料、不同工位的占用不能超过可用数量。
- 同一日期、同一工位的多个任务默认顺序执行，可以共用同一物料。
- 物料需求数量取任务绑定里的 `required_quantity`，因为有些任务需要多个同名单品。

### 7.3 页面能力

#### 7.3.1 单品物料台账

列表字段：

- 物料 ID
- 物料名称
- 单位
- 可用数量
- 物料状态
- 物料图片
- 最近入库时间
- 今日占用
- 未来规划
- 负责人
- 备注

筛选能力：

- 按物料名称或 ID 搜索。
- 按物料状态筛选。
- 按负责人筛选。
- 按是否被任务绑定筛选。

本期不需要展示复杂库位和库存流水。后端可以保留操作日志，但前端只展示运营判断需要的信息。

#### 7.3.2 任务物料绑定

任务详情页需要展示物料清单：

- 物料名称
- 任务所需数量
- 是否必需
- 绑定版本
- 审核状态
- 图片或示例
- 注意事项

绑定规则：

- 一个任务可以绑定多个单品物料。
- 同一个任务可以绑定同一个物料多份，通过 `required_quantity` 表达。
- 任务审核通过后，当前物料绑定版本视为任务定义的一部分。
- 新增、删除、替换物料都必须创建新的绑定版本，并把任务置为“需复核”。
- 绑定复核通过前，该任务不能发布。

#### 7.3.3 待采购需求

入口名称：`待采购需求`

适用用户：任务管理员、物料管理员。

状态规则：

- 待采购需求中的物料只保留 `待采购 / 已采购` 两种状态。
- `待采购` 表示还没有买，必须继续处理。
- 点击 `标为已采购` 后状态变为 `已采购`，该物料从待采购需求列表消失。
- 拍照入库是后续入库动作，不作为待采购需求列表中的第三种状态。

购买链接规则：

- 如果该物料之前买过，且采购需求或对应物料台账已有 `purchase_link`，列表显示 `去采购` 按钮，点击后在新窗口打开购买链接。
- 如果该物料之前没有购买链接，列表显示 `添加购买链接` 按钮，补充链接后可再 `去采购`。
- 新增、导入或任务物料编辑产生的新物料需求默认进入 `待采购`，采购链接默认为空。

列表字段：

- 物料名称
- 来源任务
- 需求数量
- 来源类型
- 需要入库时间
- 负责人
- 购买链接动作
- 标为已采购动作

#### 7.3.4 拍照入库

入库采用统一入口，不区分“已有物料补货”和“新物料首次入库”。入库提交成功就代表物料入库，不再额外设计“待入库/已入库”主状态。

入口名称：`拍照入库`

表单字段：

| 字段 | 是否必填 | 说明 |
| --- | --- | --- |
| `material_name` | 必填 | 搜索已有物料名称；如果不存在，提交时自动新建物料 |
| `inbound_quantity` | 必填 | 本次入库数量，必须大于 0 |
| `photos` | 必填 | 至少 1 张，支持拍照或上传 |
| `remark` | 选填 | 补充说明 |
| `submitted_by` | 自动 | 当前登录用户 |

交互规则：

- 用户在物料名称输入框中搜索已有物料。
- 搜索命中时，选择已有物料并入库。
- 搜索无结果时，允许直接以输入名称新建物料。
- 新建物料不要求填写规格，默认单位可先设为 `件`，后续如有需要再由物料负责人维护。
- 拍照或上传照片是必填项；没有照片不能提交。
- 提交成功后创建入库记录，并增加该物料的 `available_quantity`。
- 提交成功后系统重新计算物料状态、排期冲突和发布前检查。

前端拍照能力可以使用轻量文件输入：

```html
<input type="file" accept="image/*" capture="environment" />
```

桌面端表现为上传图片，移动端可直接调起相机。

#### 7.3.5 物料运营状态

物料主状态反映运营可用性，而不是采购或入库阶段。

| 状态 | 中文名 | 说明 | 是否可用于发布 |
| --- | --- | --- | --- |
| `idle` | 空闲 | 有可用数量，当前没有排期占用或使用占用 | 是 |
| `planned` | 已规划 | 已被未来排期或待发布工单占用 | 视剩余可用数量而定 |
| `in_use` | 使用中 | 当前日期已有工位任务占用该物料 | 视剩余可用数量而定 |
| `need_replenishment` | 需补充 | 当前或未来排期所需数量超过可用数量 | 否，或只能部分发布 |
| `unavailable` | 不可用 | 人工停用、物料不可信、照片或信息存在问题 | 否 |

状态建议由系统优先计算：

- `available_quantity <= 0` 且有排期需求时，展示 `need_replenishment`。
- 同日不同工位物料冲突时，展示 `need_replenishment`，并显示冲突日期和工位。
- 当前日期已有工位占用时，展示 `in_use`。
- 未来排期或待发布工单已占用时，展示 `planned`。
- 有可用数量且没有占用时，展示 `idle`。
- 人工停用时，展示 `unavailable`，并阻断发布。

#### 7.3.5 排期物料检查

排期页和发布前检查页需要展示：

- 计划内任务需要的物料。
- 每个物料的可用数量。
- 每个日期的工位占用。
- 冲突日期。
- 冲突工位。
- 阻断原因。

示例：

| 日期 | 工位 | 任务 | 物料 | 所需数量 | 判断 |
| --- | --- | --- | --- | --- | --- |
| 2026-05-22 | 工位 01 | 任务 A | 马克杯 | 1 | 允许 |
| 2026-05-22 | 工位 02 | 任务 B | 马克杯 | 1 | 如果马克杯可用数量为 1，则冲突 |
| 2026-05-22 | 工位 01 | 任务 A + 任务 B | 马克杯 | max(1, 1) | 允许，同工位顺序执行 |
| 2026-05-22 | 工位 03 | 任务 C | 马克杯 | 3 | 需要至少 3 个马克杯 |

#### 7.3.6 工单物料快照

任务发布到工位后，需要冻结物料快照。快照用于工位侧展示，不随物料主数据后续修改自动变化。

快照字段：

- 任务 ID
- 工单 ID
- 工位 ID
- 物料 ID
- 物料名称
- 数量
- 图片
- 注意事项
- 绑定版本

### 7.4 物料状态机

#### 7.4.1 单品物料运营状态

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

说明：

- `idle`、`planned`、`in_use`、`need_replenishment` 主要由系统根据可用数量、排期和工单占用计算。
- `unavailable` 可以由人工设置，用于停用、照片不可信、物料不符合任务要求等情况。
- 拍照入库不是状态跳转，而是增加可用数量并触发状态重算。

#### 7.4.2 任务物料绑定状态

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

绑定状态说明：

| 状态 | 中文名 | 说明 |
| --- | --- | --- |
| `draft` | 草稿 | 任务创建或编辑中 |
| `pending_review` | 待审核 | 等待任务管理员确认物料绑定 |
| `approved` | 已通过 | 可参与发布前检查 |
| `needs_review` | 需复核 | 任务物料发生变化，需要重新审核 |
| `rejected` | 已拒绝 | 物料绑定不符合任务要求 |

### 7.5 后端数据模型

#### 7.5.1 `material`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 物料 ID |
| `project_id` | string | 项目 ID |
| `name` | string | 物料名称 |
| `unit` | string | 单位 |
| `image_url` | string | 物料图片 |
| `owner` | string | 负责人 |
| `status` | string | 空闲、已规划、使用中、需补充、不可用 |
| `available_quantity` | number | 可用于发布的数量 |
| `latest_inbound_at` | datetime | 最近入库时间 |
| `latest_photo_url` | string | 最近入库照片 |
| `remark` | text | 备注 |

#### 7.5.2 `task_material_binding`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 绑定 ID |
| `task_id` | string | 任务 ID |
| `material_id` | string | 物料 ID |
| `required_quantity` | number | 单个工位执行该任务需要的物料数量 |
| `is_required` | boolean | 是否必需 |
| `binding_version` | number | 绑定版本 |
| `review_status` | string | 草稿、待审核、已通过、需复核、已拒绝 |
| `reviewed_by` | string | 审核人 |
| `reviewed_at` | datetime | 审核时间 |
| `review_reason` | text | 审核原因 |

#### 7.5.3 `material_schedule_lock`

轻量占用记录，用于发布前检查和已发布工单占用，不承担完整库存流水职责。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 占用 ID |
| `project_id` | string | 项目 ID |
| `material_id` | string | 物料 ID |
| `schedule_date` | date | 排期日期 |
| `station_id` | string | 工位 ID |
| `task_id` | string | 任务 ID |
| `plan_id` | string | 排期计划 ID |
| `work_order_id` | string | 工单 ID |
| `quantity` | number | 占用数量 |
| `source` | string | 排期、工单 |
| `status` | string | 预计占用、已发布占用、已取消 |

#### 7.5.4 `material_inbound_record`

入库记录是事件表，用于留痕拍照入库动作，不作为物料主状态。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 入库记录 ID |
| `project_id` | string | 项目 ID |
| `material_id` | string | 物料 ID |
| `material_name` | string | 提交时物料名称 |
| `inbound_quantity` | number | 本次入库数量 |
| `photo_urls` | json | 入库照片，至少 1 张 |
| `remark` | text | 备注 |
| `submitted_by` | string | 提交人 |
| `submitted_at` | datetime | 提交时间 |

#### 7.5.5 `work_order_material_snapshot`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 快照 ID |
| `work_order_id` | string | 工单 ID |
| `task_id` | string | 任务 ID |
| `station_id` | string | 工位 ID |
| `material_id` | string | 物料 ID |
| `material_name` | string | 发布时物料名称 |
| `quantity` | number | 发布时数量 |
| `image_url` | string | 发布时图片 |
| `binding_version` | number | 任务物料绑定版本 |

### 7.6 物料冲突算法

输入：

- 排期计划。
- 排期明细。
- 任务物料绑定。
- 物料可用数量。

计算步骤：

1. 找到计划内所有未取消的 `schedule_assignment`。
2. 根据 `task_id` 找到审核通过的 `task_material_binding`。
3. 按 `scheduled_date + material_id + station_id` 分组。
4. 每组取该工位当天对该物料的最大 `required_quantity`。
5. 再按 `scheduled_date + material_id` 汇总所有工位需求。
6. 如果汇总需求大于 `material.available_quantity`，则产生冲突。

伪代码：

```text
for each date, material:
  total_required = 0
  for each station on date:
    station_required = max(required_quantity of tasks on this station/date/material)
    total_required += station_required
  if total_required > available_quantity:
    block release
```

### 7.7 推荐接口

#### 查询物料列表

`GET /api/materials`

请求参数：

| 参数 | 说明 |
| --- | --- |
| `project_id` | 项目 ID |
| `status` | 物料状态 |
| `keyword` | 名称、ID |
| `owner` | 负责人 |

#### 拍照入库

`POST /api/material-inbounds`

请求体：

```json
{
  "project_id": "vn-tabletop",
  "material_name": "马克杯",
  "inbound_quantity": 3,
  "photo_urls": ["https://example.com/materials/cup-inbound-001.jpg"],
  "remark": "白色马克杯首次入库"
}
```

后端行为：

- 先按项目和物料名称搜索已有物料。
- 如果命中已有物料，则为该物料创建入库记录。
- 如果没有命中，则创建新物料，默认单位为 `件`，初始状态由系统重算。
- 入库数量累加到 `material.available_quantity`。
- 照片至少 1 张；没有照片时拒绝提交。
- 提交后重新计算物料运营状态、排期冲突和发布前检查。

#### 保存任务物料绑定

`PUT /api/tasks/{task_id}/material-bindings`

请求体：

```json
{
  "bindings": [
    {
      "material_id": "mat-cup-001",
      "required_quantity": 3,
      "is_required": true
    }
  ],
  "change_reason": "任务需要 3 个马克杯"
}
```

后端行为：

- 创建新的绑定版本。
- 将任务物料绑定状态置为 `needs_review` 或 `pending_review`。
- 未发布排期重新计算发布前检查。
- 已发布工单不自动修改。

#### 审核任务物料绑定

`POST /api/tasks/{task_id}/material-bindings/{binding_version}/review`

请求体：

```json
{
  "decision": "approved",
  "reason": "物料与任务 SOP 匹配"
}
```

#### 运行物料冲突检查

`POST /api/schedule-plans/{plan_id}/material-conflict-check`

返回：

```json
{
  "status": "blocked",
  "conflicts": [
    {
      "material_id": "mat-cup-001",
      "material_name": "马克杯",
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

## 8. 前后端分工建议

### 8.1 前端重点

- 任务池表格：筛选、排序、详情抽屉。
- 单个任务录入表单：必填校验、物料搜索选择。
- 批量导入页：批次列表、候选任务审核。
- 周计划编辑器：任务选择、目标量、优先级、产能估算。
- 工位日历：日期、工位、排期明细拖拽或快捷调整。
- 物料台账：单品物料、可用数量、运营状态、绑定任务、最近入库照片。
- 拍照入库：统一入口支持搜索已有物料，找不到时按名称新建物料。
- 任务物料清单：绑定版本、所需数量、审核状态。
- 发布前检查页：可发布、待物料、缺 SOP、同日工位物料冲突原因。

### 8.2 后端重点

- 任务状态流转必须由后端控制。
- 导入、查重、约束检查需要异步任务或批处理能力。
- 排期保存、物料需求计算、发布前检查必须幂等。
- 任务物料绑定变更必须版本化，并触发任务复核。
- 拍照入库必须创建入库记录，至少包含物料名称、入库数量和照片。
- 物料状态优先由系统根据可用数量、排期占用和使用情况计算。
- 物料冲突检查必须按日期、工位和任务所需数量计算。
- 发布工单需要事务保护。
- 发布后不能直接物理删除排期明细。
- 发布工单时需要冻结物料快照。
- 所有关键动作写审计日志。

## 9. 待确认问题

1. 工位是固定 12 个，还是每个项目可配置不同工位数量？
2. 任务目标量是“视频条数”“动作次数”还是“有效样本数”？
3. SOP 是否必须版本化并冻结到工单？
4. 工单物料快照使用最近入库照片，还是允许物料负责人单独维护主图？
5. 任务物料绑定由谁审核，是任务管理员单独审核，还是需要物料负责人共同确认？
6. 工单发布后，运营是否允许直接改排期，还是必须走变更单？
7. 质检驳回后的任务，是回到原计划补采，还是生成新补采任务？
