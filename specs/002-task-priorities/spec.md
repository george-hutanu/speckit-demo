# Feature Specification: Task Priorities

**Feature Branch**: `002-task-priorities`
**Created**: 2026-05-24
**Status**: Draft
**Input**: User description: "Let users assign a priority (low/medium/high) when adding a task, surface it in list output, and sort by it."

## Clarifications

### Session 2026-05-24

- Q: What priority should existing tasks (added before this feature) be assigned on first read? → A: `medium` is the implicit default; the data store backfills `priority: "medium"` on load if the field is missing and rewrites on next save. No migration command.
- Q: How is priority sorted relative to status? → A: `list` groups by status (pending first, then done), then within each group sorts by priority (high → medium → low), then by creation time ascending. Stable.
- Q: Can priority be changed after a task is created? → A: Out of scope for this feature. A future `taskr edit` command would handle this; today the only way to change priority is delete + re-add.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add Task With Priority (Priority: P1)

A developer triaging work wants to mark urgent items so they don't get lost. They run `taskr add "Fix prod outage" --priority high` and the task is saved with priority "high". Running `taskr list` shows the priority in a new column and high-priority items appear at the top of the pending group.

**Why this priority**: Priorities are useless without both input and visible output. Shipping these together is the smallest valuable slice.

**Independent Test**: Add three tasks at high, medium, low; `taskr list` shows them in that order with a Priority column.

**Acceptance Scenarios**:

1. **Given** no existing tasks, **When** user runs `taskr add "X" --priority high`, **Then** the task is stored with `priority: "high"` and stdout confirms with the priority shown.
2. **Given** three pending tasks at low/medium/high, **When** user runs `taskr list`, **Then** they are displayed high → medium → low.
3. **Given** user runs `taskr add "X"` with no `--priority` flag, **Then** the task is stored with `priority: "medium"`.
4. **Given** user runs `taskr add "X" --priority urgent`, **Then** stderr explains valid values are `low|medium|high` and the exit code is non-zero. No task is stored.

---

### User Story 2 - Backward Compatibility (Priority: P1)

An existing taskr user upgrades from 1.x. Their `~/.taskr/tasks.json` predates this feature and has no `priority` fields. They run `taskr list` and see all tasks unchanged in content, with a Priority column showing "medium" for the legacy rows. No data loss; no command errors out.

**Why this priority**: Breaking existing installations would violate the constitution's "Explicit Over Implicit" principle (silent data loss is the worst kind of magic).

**Independent Test**: Seed `~/.taskr/tasks.json` with two tasks lacking the priority field. Run `taskr list` and verify both show as medium. Run `taskr add` to write a new task; verify the legacy tasks now have `priority: "medium"` persisted.

---

### User Story 3 - JSON Output Includes Priority (Priority: P2)

A user pipes `taskr list --json` into `jq` and filters by `.priority`. The JSON output shape exposes priority as a string field on every task.

**Independent Test**: `taskr list --json | jq '.[].priority'` returns one priority per task.

---

## Edge Cases

- `--priority` provided multiple times: last wins (POSIX convention).
- Empty `--priority=""`: rejected as invalid (same path as unknown values).
- Priority capitalization: case-insensitive on input (`HIGH` accepted), normalized to lowercase on storage.
- Legacy task with explicit `priority: null` in file: treated as missing → `medium` on read.

## Functional Requirements

- FR-001: `taskr add` MUST accept an optional `--priority <low|medium|high>` flag.
- FR-002: If `--priority` is omitted, the task MUST default to `medium`.
- FR-003: Invalid priority values MUST cause exit code ≠ 0 and a message on stderr listing valid values. No task is persisted.
- FR-004: Stored task JSON MUST include a `priority` string field on every task.
- FR-005: On read, tasks missing or null `priority` MUST be treated as `medium` and rewritten with that value on the next save.
- FR-006: `taskr list` text output MUST include a Priority column.
- FR-007: `taskr list` MUST sort pending tasks above done tasks; within each group, by priority high→medium→low; ties broken by creation time ascending.
- FR-008: `taskr list --json` MUST emit `priority` on every task entry.

## Success Criteria (measurable)

- SC-001: A user can add and visually distinguish a high-priority task in < 5 seconds of CLI interaction.
- SC-002: All 25 existing tests continue to pass with no rewrite (only additive changes).
- SC-003: At least 6 new tests cover the new behaviors (priority parsing, default, invalid, sort order, backfill, JSON shape).
- SC-004: No new runtime dependencies are introduced.

## Out of Scope

- Editing priority after creation (future `taskr edit`).
- Custom priority values beyond low/medium/high.
- Per-user configurable default priority.
- Color in the Priority column (terminal capability detection is its own feature).
