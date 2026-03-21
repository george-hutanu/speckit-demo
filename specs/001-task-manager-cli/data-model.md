# Data Model: CLI Task Manager

## Entities

### Task

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | integer | yes | Unique auto-incrementing identifier |
| description | string | yes | Non-empty text describing the task |
| status | enum("pending", "done") | yes | Current state of the task |
| createdAt | ISO 8601 string | yes | Timestamp when task was created |
| completedAt | ISO 8601 string \| null | yes | Timestamp when task was completed, null if pending |

### TaskStore (root document)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| version | integer | yes | Schema version for future migrations (currently 1) |
| nextId | integer | yes | Next available ID for new tasks |
| tasks | Task[] | yes | Array of all tasks |

## State Transitions

```
[new task] → pending → done
                ↓
           [deleted] (removed from array)
```

- A task is created in "pending" status
- A pending task can transition to "done" via the complete command
- A "done" task cannot transition back to "pending"
- Any task (pending or done) can be deleted (permanently removed)

## Validation Rules

- `description` MUST be a non-empty string (trimmed)
- `id` MUST be a positive integer
- `status` MUST be exactly "pending" or "done"
- `createdAt` MUST be a valid ISO 8601 timestamp
- `completedAt` MUST be null when status is "pending"
- `completedAt` MUST be a valid ISO 8601 timestamp when status is "done"
