# Data Model: Task Priorities

## Task entity (v2)

```json
{
  "id": 1,
  "description": "Fix prod outage",
  "status": "pending",
  "priority": "high",
  "createdAt": "2026-05-24T18:00:00.000Z",
  "completedAt": null
}
```

### Delta from v1

| Field | v1 | v2 | Notes |
|-------|----|----|-------|
| `priority` | — | `"low" \| "medium" \| "high"` | New. Defaults to `"medium"` on input and backfill. |

### Validation rules

- `priority`: required on write, MUST be one of `low|medium|high` (lowercase).
- On read, if `priority` is missing or null, treat as `"medium"` and rewrite at next save.
- No version field in the on-disk format; read-time normalization is the upgrade path.

### State transitions

Unchanged from v1. Priority is mutable in spec but not in this feature — see Out of Scope.

### Sort order (used by `list`)

1. `status`: `pending` (0) < `done` (1)
2. `priority`: `high` (0) < `medium` (1) < `low` (2)
3. `createdAt`: ascending (older first)

Stable comparator: equal triples preserve insertion order.
