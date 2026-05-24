# CLI Contract: Task Priorities

## `taskr add <description> [--priority <low|medium|high>]`

**Inputs**

- `<description>` — positional, required. Non-empty string.
- `--priority` — optional. One of `low|medium|high` (case-insensitive on input, normalized lowercase on storage). Default: `medium`.

**Stdout (success)**

```
Added task #<id>: <description> [<priority>]
```

**Stderr (invalid priority)**

```
Error: invalid --priority value '<value>'. Expected one of: low, medium, high.
```

Exit code: `1`. No task is persisted.

## `taskr list [--json]`

**Stdout (text)**

```
ID  Status    Priority  Description           Created
1   pending   high      Fix prod outage       2026-05-24 18:00
2   pending   medium    Review PR             2026-05-24 18:05
3   done      low       Clean up old logs     2026-05-24 17:00
```

- Columns: ID, Status, Priority, Description, Created.
- Sort: pending before done; within group, high→medium→low; ties by createdAt asc.
- Legacy tasks without a stored priority render as `medium`.

**Stdout (`--json`)**

```json
[
  {
    "id": 1,
    "description": "Fix prod outage",
    "status": "pending",
    "priority": "high",
    "createdAt": "2026-05-24T18:00:00.000Z",
    "completedAt": null
  }
]
```

`priority` is always present on every task entry.

## `taskr complete <id>` / `taskr delete <id>`

Unchanged. Do not accept or emit a priority argument.
