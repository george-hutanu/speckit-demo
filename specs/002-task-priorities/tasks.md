# Tasks: Task Priorities

**Branch**: `002-task-priorities` | **Generated from**: plan.md, contracts/, data-model.md
**Status**: Pending implementation

## Phase 1 — Data layer

- [ ] T001 Add `priority` to the Task schema in `src/store.js`. Default to `"medium"` in the create path. On `load()`, normalize tasks where `priority` is missing or null to `"medium"`.
- [ ] T002 Add a `PRIORITIES` constant (`["low", "medium", "high"]`) and an `isValidPriority(s)` helper in `src/store.js`. Export both.
- [ ] T003 Unit test `tests/store.test.js`: legacy task without priority loads as `medium`; subsequent save rewrites the file with `priority: "medium"` persisted; explicit `null` priority normalized identically.

## Phase 2 — Add command

- [ ] T004 Parse `--priority <value>` (case-insensitive, normalized lowercase) in `src/commands/add.js`. On invalid value, write a message to stderr matching the contract and exit 1 without persisting. Repeated flags: last wins.
- [ ] T005 Update success stdout to include `[<priority>]` per the contract.
- [ ] T006 Integration test `tests/commands.test.js`: `add "X" --priority high` persists `priority: "high"`; default is `medium`; `--priority urgent` exits 1 and writes no task; case-insensitive `HIGH` stored as `high`; repeated flag (last wins).

## Phase 3 — List command

- [ ] T007 Add Priority column to the text formatter in `src/format.js`. Column header `Priority`; values rendered lowercase.
- [ ] T008 Add comparator in `src/store.js` (or inline in `commands/list.js`) implementing the (status, priority, createdAt) stable sort from `data-model.md`. Reuse for both text and `--json` paths so output ordering is consistent.
- [ ] T009 Ensure `--json` output includes `priority` on every task, including legacy ones (post-normalization).
- [ ] T010 Integration test: 3 tasks at low/medium/high render high→medium→low; mixed pending/done items keep pending-first ordering; `--json` shape includes priority.

## Phase 4 — Docs

- [ ] T011 Update `src/help.js` to document `--priority` on `taskr add` and the new Priority column on `taskr list`.
- [ ] T012 Update root `README.md` with a `--priority` example. Bump the test count line if it changes.

## Phase 5 — Quality gates

- [ ] T013 Run `/speckit-checklist` for security (`checklists/security.md` already drafted — verify all items pass on the final implementation).
- [ ] T014 Run `npm test && npm run lint`. Verify ≥6 new tests added (SC-003).
- [ ] T015 Run `/speckit-analyze` to confirm spec ↔ plan ↔ tasks consistency before `/speckit-implement`.

## Dependencies

- T003 blocked by T001, T002.
- T004–T006 blocked by T001–T002.
- T007–T010 blocked by T001 (schema must be in place).
- T011–T012 blocked by feature complete (T001–T010).
- T013–T015 are the merge gate.
