# Quickstart: Task Priorities

## Try it

```bash
taskr add "Fix prod outage" --priority high
taskr add "Review the PR"                       # defaults to medium
taskr add "Clean up old logs" --priority low

taskr list
# 1  pending  high     Fix prod outage     ...
# 2  pending  medium   Review the PR       ...
# 3  pending  low      Clean up old logs   ...

taskr list --json | jq '.[] | select(.priority == "high")'
```

## Migration walkthrough (existing users)

No action required. On the first `taskr list` after upgrade:

1. Tasks without a stored `priority` are rendered as `medium`.
2. On the next write (`add`, `complete`, `delete`), the file is rewritten with `"priority": "medium"` persisted for the legacy rows.

## Test scenarios

```bash
# Invalid value
taskr add "X" --priority urgent
# stderr: Error: invalid --priority value 'urgent'. Expected one of: low, medium, high.
# exit code: 1

# Case insensitivity
taskr add "X" --priority HIGH
# Stored as "high"; list shows "high".

# Repeated flag (last wins)
taskr add "X" --priority low --priority high
# Stored as "high".
```
