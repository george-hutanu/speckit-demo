# Quickstart: taskr

## Install

```bash
npm install -g .
```

## Basic Usage

```bash
# Add tasks
taskr add "Fix the login bug"
taskr add "Write unit tests"
taskr add "Update README"

# List all tasks
taskr list

# Complete a task
taskr complete 1

# Delete a task
taskr delete 3

# Machine-readable output
taskr list --json
```

## Test Scenarios

### Scenario 1: Full lifecycle
```bash
taskr add "Test task"        # → Added task #1: "Test task"
taskr list                   # → Shows 1 pending task
taskr complete 1             # → Completed task #1: "Test task"
taskr list                   # → Shows 1 done task
taskr delete 1               # → Deleted task #1: "Test task"
taskr list                   # → No tasks found.
```

### Scenario 2: Error handling
```bash
taskr add ""                 # → Error: Task description cannot be empty.
taskr complete 999           # → Error: Task #999 not found.
taskr delete 999             # → Error: Task #999 not found.
```

### Scenario 3: JSON output
```bash
taskr add "JSON test"
taskr list --json | jq '.[0].description'  # → "JSON test"
```
