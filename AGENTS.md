# Repository Instructions

## External Documents

- For any request involving reading from or writing to Feishu/Lark documents, use `lark-cli` to complete the operation.

## Git Workflow

- After completing code or content changes in this repository, automatically review the diff and create a Git commit for the completed task.
- Keep commits scoped to the current task. Do not include unrelated user changes in the commit.
- Run relevant tests before committing when practical. If tests cannot be run or fail, report that clearly before deciding whether to commit.
- Write concise commit messages that describe the actual change.
- Before pushing to a remote branch, tell the user which branch and commit will be pushed and summarize the verification result.
- Do not push until the user confirms, unless the user explicitly asks to push automatically.
- Do not run destructive Git operations such as reset, rebase, force push, or branch deletion unless the user explicitly requests them.
