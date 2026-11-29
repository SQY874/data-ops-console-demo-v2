# Product Trial Guide

This is a pure frontend demo package; no login, backend service or database is required.

## How to Start

1. Unzip the archive.
2. Enter the project directory:

```bash
cd data-ops-console-demo
```

3. Start the local server:

```bash
npm start
```

4. Open in a browser:

```text
http://127.0.0.1:4174
```

If port 4174 is in use, start on another port:

```bash
node scripts/serve.mjs --host 127.0.0.1 --port 4175
```

Then open:

```text
http://127.0.0.1:4175
```

## Suggested Areas for Product Review

- Left module navigation: each role only sees the business entry points it needs to handle.
- **Role View (角色视角)** at the top: switch between task administrator, operations team lead, collector, materials administrator and other roles to see each workflow.
- **Task Management (任务管理)**: task pool, import & dedup, task review, work-order dispatch, upload return, QC review, exception closure.
- **Scheduling & Release (排期与发布)**: weekly task plan, pre-release check, work-order release, early order submission. The current version no longer requires horizontal scrolling to see work-order release and early order submission.
- **Material Ledger / Pending Purchase Requests / Photo Check-in (物料台账 / 待采购需求 / 拍照入库)**: sidebar entries for viewing mock material status, handling purchase links and purchased marks, and submitting photo check-ins.
- **On-site Execution / Data Submission / QC Review / Issue Handling (现场执行 / 数据提交 / 质检审核 / 问题处理)**: the main flow from execution through submission, review and exception closure.

## Verification Command

```bash
npm test
```

Current tests cover role entry points, task operations, scheduling and release, material checks, upload submission, QC and exception closure.
