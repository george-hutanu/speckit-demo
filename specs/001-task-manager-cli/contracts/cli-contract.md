# CLI Contract: taskr

## Commands

### `taskr add <description>`

- **Input**: Non-empty string (description)
- **Output (stdout)**: `Added task #<id>: "<description>"`
- **Errors (stderr)**: `Error: Task description cannot be empty.` (exit 1)
- **Exit code**: 0 on success, 1 on error

### `taskr list [--json]`

- **Input**: Optional `--json` flag
- **Output (stdout, default)**:
  ```
  ID  Description          Status   Created
  1   Fix login bug        pending  2026-03-22
  2   Write tests          done     2026-03-21
  ```
- **Output (stdout, --json)**:
  ```json
  [{"id":1,"description":"Fix login bug","status":"pending","createdAt":"...","completedAt":null}]
  ```
- **Empty state (stdout)**: `No tasks found.`
- **Exit code**: 0

### `taskr complete <id>`

- **Input**: Integer task ID
- **Output (stdout)**: `Completed task #<id>: "<description>"`
- **Errors (stderr)**:
  - `Error: Task #<id> not found.` (exit 1)
  - `Error: Task #<id> is already completed.` (exit 1)
- **Exit code**: 0 on success, 1 on error

### `taskr delete <id>`

- **Input**: Integer task ID
- **Output (stdout)**: `Deleted task #<id>: "<description>"`
- **Errors (stderr)**: `Error: Task #<id> not found.` (exit 1)
- **Exit code**: 0 on success, 1 on error

### `taskr --help` / `taskr help`

- **Output (stdout)**:
  ```
  taskr - A simple CLI task manager

  Usage:
    taskr <command> [options]

  Commands:
    add <description>    Add a new task
    list [--json]        List all tasks
    complete <id>        Mark a task as done
    delete <id>          Delete a task
    help                 Show this help message

  Options:
    --help               Show help for a command

  Environment:
    TASKR_DATA_DIR       Custom data directory (default: ~/.taskr)
  ```
- **Exit code**: 0
