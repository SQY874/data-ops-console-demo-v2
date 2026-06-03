# data-ops-console-demo-v2 改动报告

基准目录：`/Users/psibot/Documents/data-ops-console-demo`  
对比目录：`/Users/psibot/Documents/data-ops-console-demo-v2`  
生成时间：2026-05-21

## 启动状态

- v2 已启动：`http://127.0.0.1:4175`
- `http://127.0.0.1:4175/` 返回 `HTTP/1.1 200 OK`
- 当前 `4174` 端口也已有服务响应，为避免和既有实例混淆，本次明确使用 `4175` 启动 v2。
- 测试命令：`node --test tests/*.test.mjs`
- 测试结果：22 个测试全部通过。

## 总体差异

`git diff --no-index --stat` 统计：

- 16 个文件或资产发生变化
- 4340 行新增，436 行删除
- 主要变化集中在：
  - `src/app.mjs`：新增约 2536 行，前端功能面扩展最大
  - `src/styles.css`：新增约 1246 行，新增模块和表格/工作台样式
  - `mock/mockData.mjs`：新增约 500 行，补足任务、排期、物料、派工、提交、质检、异常数据
  - `tests/mock-flow.test.mjs`：新增约 307 行，覆盖新流程
  - `src/domain.mjs`：新增约 112 行，补充物料需求、局部发布和项目闭环计算

文件级差异：

- v2 新增：`PRODUCT_REVIEW_README.md`
- v2 新增：`outputs-dispatch-flow-verified.png`
- v2 新增截图：
  - `screenshots/material-procurement-v2.png`
  - `screenshots/schedule-dispatch-compact-table.png`
  - `screenshots/schedule-dispatch-gate-table-fixed.png`
  - `screenshots/schedule-dispatch-gate-table-focused.png`
  - `screenshots/schedule-task-picker-compact-focused.png`
  - `screenshots/schedule-task-picker-compact.png`
  - `screenshots/task-pool-layout-fixed.png`
- 原版独有：`AGENTS.md`
- 文本修改：`README.md`、`mock/mockData.mjs`、`src/app.mjs`、`src/domain.mjs`、`src/styles.css`、`tests/mock-flow.test.mjs`

## 核心功能变化

### 1. 任务管理从单点入口升级为完整任务运营中心

v2 在 `任务管理` 模块内新增完整 V1 demo 链路：

- 总览
- 任务池
- 导入查重
- 任务审核
- 下发工单
- 上传回传
- 质检审核
- 异常闭环

相关代码入口：

- `src/app.mjs` 中新增 `taskOpsTabs`
- 新增 `renderTaskOpsOverview`、`renderTaskOpsPool`、`renderTaskOpsImport`、`renderTaskOpsReview`、`renderTaskOpsDispatch`、`renderTaskOpsUploads`、`renderTaskOpsQuality`、`renderTaskOpsExceptions`
- 新增候选任务决策、派工发布、工单确认、采集领取、上传重试、重开审核等交互处理

### 2. 排期与发布改为以任务包和物料门禁驱动

原版排期更偏项目级计划和工单状态；v2 改为周计划里选择任务包，并按 task-material 多对多关系计算物料需求。

新增能力：

- 周计划任务明细
- 任务包选择
- 任务配额编辑
- 下周候补任务提前提单
- 发布前物料明细
- 物料齐套 task 先发布
- 缺物料 task 保留在计划中等待异步采购验收

相关代码入口：

- `src/app.mjs` 新增 `renderScheduleEditor`
- `src/app.mjs` 新增 `renderSchedulePlanTaskTable`
- `src/domain.mjs` 新增 `materialDemandForPlan`
- `src/domain.mjs` 新增 `taskMaterialReady`
- `src/domain.mjs` 新增 `planReleaseSummary`
- `src/domain.mjs` 扩展 `canReleaseWorkOrder`

### 3. 物料模块从状态展示升级为采购处理工作台

v2 增强物料准备视角，把物料准备拆成单品台账、待采购需求、拍照入库、每日盘点、复用规则、占用/缺口等更接近真实处理的队列。

新增能力：

- 待采购需求只保留 `待采购 / 已采购` 两种状态
- 已有购买链接的物料显示 `去采购`，没有链接的物料显示 `添加购买链接`
- 每条待采购需求支持 `标为已采购`，完成后从待采购列表移除
- 拍照入库上传区
- 历史购买链接复用提示
- 周计划需求、库存占用、缺口计算
- 物料复用规则展示

相关代码入口：

- `src/app.mjs` 新增 `renderMaterialPurchaseRequests`
- `src/app.mjs` 新增 `purchaseLinkForRequest`
- `src/app.mjs` 新增 `markPurchaseRequestPurchased`
- `src/styles.css` 新增 `material-purchase-panel`、`material-purchase-item`、`purchase-request-link` 等样式

### 4. 数据提交改为按项目和任务上传视频批次

原版已有提交和质检数据；v2 加了运营组长按 `项目 -> 任务` 选择后拖拽视频提交到质检的工作台。

新增能力：

- 选择提交任务
- 拖拽或文件选择视频
- 生成本地视频批次
- 自动进入质检队列
- 标记关联派工状态为已提交

相关代码入口：

- `src/app.mjs` 新增 `renderSubmissionUploadWorkbench`
- `src/app.mjs` 新增 `handleSubmissionVideoFiles`
- `src/app.mjs` 新增 `submitTaskVideoBatch`
- `src/app.mjs` 新增 `enqueueSubmissionReview`
- `src/app.mjs` 新增 `markTaskDispatchesSubmitted`

### 5. 角色边界重新收紧

v2 明确把任务管理员限制在任务运营职责内，不再直接进入物料台账、拍照入库、采集、上传、标注、质检等角色职责；待采购需求作为任务物料需求的后续动作由任务管理员和物料管理员共同处理。

变化点：

- 任务管理员入口明确为 `任务管理`
- 任务管理员可进入 `task-intake`、`material-purchase`、`schedule-dispatch`
- 物料管理员只处理 `materials`、`issues`
- 采集员不能跳入质检审核页，只查看提交回执和流转状态
- 运营组长仍承担内部工位和外部供应商执行承接，但质检审核权限进一步区分

相关代码入口：

- `src/app.mjs` 新增 `isCollectorReviewJump`
- `src/app.mjs` 新增 `openRoleModule`
- `tests/mock-flow.test.mjs` 新增角色边界测试

## Mock 数据模型变化

数组规模对比：

| 数据集 | 原版 | v2 | 变化 |
|---|---:|---:|---:|
| projects | 3 | 3 | 不变 |
| tasks | 4 | 8 | +4 |
| schedulePlans | 2 | 3 | +1 |
| materials | 3 | 6 | +3 |
| workOrders | 2 | 4 | +2 |
| submissions | 2 | 3 | +1 |
| reviews | 2 | 3 | +1 |
| annotationJobs | 2 | 3 | +1 |
| issues | 2 | 3 | +1 |
| taskImportBatches | 0 | 3 | 新增 |
| taskCandidates | 0 | 5 | 新增 |
| taskMaterialLinks | 0 | 8 | 新增 |
| taskDispatches | 0 | 3 | 新增 |

重点新增模型：

- `taskImportBatches`：任务导入批次
- `taskCandidates`：待审核候选任务，包含重复风险、匹配任务、校验错误和决策状态
- `taskMaterialLinks`：任务和物料多对多关系，支持按任务包汇总物料需求
- `taskDispatches`：派工任务，连接工单、采集员、设备、完成量和异常

## 业务语义变化

v2 的主线从“展示项目生产链路”升级为“演示任务运营中心如何闭环”：

1. 任务从外部清单导入，先查重、校验、审核，再进入任务池。
2. 排期按任务包选择，不先按人排。
3. 物料按任务包自动汇总需求，齐套任务可部分发布。
4. 工单发布后生成派工，采集员按派工领取和执行。
5. 运营组长按项目和任务提交视频批次。
6. 质检审核、驳回、异常闭环进入同一任务运营视图。

## 文档变化

`README.md` 更新了 demo 定位和页面原则：

- 用“前端演示”替代“前端 mock”
- 明确任务管理模块包含完整 V1 demo
- 明确排期以任务包为主
- 明确物料准备是独立异步队列
- 明确数据提交按项目和任务组织
- 明确任务管理员职责收口

v2 还新增 `PRODUCT_REVIEW_README.md`，用于记录产品评审向说明。

## 测试变化

v2 测试从原版流程校验扩展到更细的角色和任务运营校验。

新增或强化测试覆盖：

- 每个项目都具备具体 demo 流程和引用完整性
- 周计划聚合共享物料并支持部分发布
- 采集员不能跳入质检审核
- 物料管理员采购队列和照片上传
- 运营组长按项目任务提交视频
- 排期编辑可见，物料验收后自动刷新发布前检查
- 任务管理模块包含完整任务运营中心 demo
- 任务管理员职责边界收紧

本次在 v2 目录执行：

```bash
node --test tests/*.test.mjs
```

结果：22 passed, 0 failed。

## 注意事项

- 两个目录都不是 git 仓库，本报告基于 `git diff --no-index` 和目录级 `diff -qr`。
- `package.json`、`index.html`、`scripts/serve.mjs` 没有实质差异，启动方式保持一致。
- v2 的 `package.json` 名称仍是 `data-ops-console-demo`，不是 `data-ops-console-demo-v2`。
- 原版目录中的 `AGENTS.md` 没有同步到 v2；如果 v2 也需要本地协作规则，应单独补齐。
- v2 新增多张截图和验证图，属于演示/评审资产，不影响运行。
