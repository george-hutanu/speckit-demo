# Tasks: CLI Task Manager

**Input**: Design documents from `/specs/001-task-manager-cli/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Tests included using built-in node:test runner (constitution principle III).

**Organization**: Tasks grouped by user story for independent implementation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)

---

## Phase 1: Setup

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize package.json with "type": "module", name "taskr", bin entry pointing to bin/taskr.js
- [x] T002 Create project directory structure: bin/, src/commands/, tests/
- [x] T003 [P] Create .gitignore with node_modules/ and .taskr/ patterns

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before user stories

- [x] T004 Implement data store module in src/store.js — getDataDir(), loadTasks(), saveTasks() with auto-creation of data directory and JSON read/write
- [x] T005 Implement table formatter in src/format.js — formatTaskTable() for human-readable task list output
- [x] T006 Implement help text module in src/help.js — main help and per-command help text
- [x] T007 Create CLI entry point in bin/taskr.js — hashbang, argument routing to command modules, --help handling

**Checkpoint**: Foundation ready — command modules can now be implemented

---

## Phase 3: User Story 1 — Add and List Tasks (Priority: P1) MVP

**Goal**: Users can add tasks and see them listed in a formatted table

**Independent Test**: Add 3 tasks, run `taskr list`, verify all 3 appear with correct fields

### Tests for User Story 1

- [x] T008 [P] [US1] Write store tests in tests/store.test.js — test loadTasks (empty, existing, missing dir), saveTasks, addTask ID generation
- [x] T009 [P] [US1] Write format tests in tests/format.test.js — test formatTaskTable with 0, 1, and multiple tasks

### Implementation for User Story 1

- [x] T010 [US1] Implement add command in src/commands/add.js — validate description, call store.addTask(), print confirmation
- [x] T011 [US1] Implement list command in src/commands/list.js — call store.loadTasks(), format output (table or --json), handle empty state
- [x] T012 [US1] Write integration test in tests/commands.test.js — test `taskr add` and `taskr list` end-to-end using child_process.execFile in temp dir

**Checkpoint**: Can add and list tasks — MVP functional

---

## Phase 4: User Story 2 — Complete Tasks (Priority: P2)

**Goal**: Users can mark tasks as done

**Independent Test**: Add task, complete it, verify list shows "done" status

### Implementation for User Story 2

- [x] T013 [US2] Implement complete command in src/commands/complete.js — parse ID, validate task exists and is pending, update status and completedAt
- [x] T014 [US2] Add complete command integration tests in tests/commands.test.js — test success, not-found, already-completed cases

**Checkpoint**: Can add, list, and complete tasks

---

## Phase 5: User Story 3 — Delete Tasks (Priority: P3)

**Goal**: Users can permanently remove tasks

**Independent Test**: Add task, delete it, verify list no longer shows it

### Implementation for User Story 3

- [x] T015 [US3] Implement delete command in src/commands/delete.js — parse ID, validate task exists, remove from array, save
- [x] T016 [US3] Add delete command integration tests in tests/commands.test.js — test success and not-found cases

**Checkpoint**: Full CRUD operations working

---

## Phase 6: User Story 4 — JSON Output Mode (Priority: P4)

**Goal**: Users can get machine-readable JSON output from list command

**Independent Test**: Add tasks, run `taskr list --json`, parse output with JSON.parse

### Implementation for User Story 4

- [x] T017 [US4] Add --json flag handling to src/commands/list.js — output JSON array to stdout when flag present
- [x] T018 [US4] Add JSON output integration test in tests/commands.test.js — verify valid JSON output

**Checkpoint**: All user stories complete

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T019 [P] Make bin/taskr.js executable and verify `npm link` works for global install
- [x] T020 [P] Run full test suite and fix any failures
- [x] T021 Run quickstart.md scenarios end-to-end to validate all documented examples work

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies
- **Phase 2 (Foundational)**: Depends on Phase 1
- **Phase 3 (US1)**: Depends on Phase 2 — MVP target
- **Phase 4 (US2)**: Depends on Phase 2 (and T010 for store patterns)
- **Phase 5 (US3)**: Depends on Phase 2
- **Phase 6 (US4)**: Depends on T011 (list command exists)
- **Phase 7 (Polish)**: Depends on all user stories

### Parallel Opportunities

Within Phase 2: T005 and T006 can run in parallel (different files)
Within Phase 3: T008 and T009 (tests) can run in parallel; T010 and T011 can run in parallel
Phase 4 and Phase 5 can run in parallel (independent commands)

---

## Summary

- **Total tasks**: 21
- **Phase 1 (Setup)**: 3 tasks
- **Phase 2 (Foundational)**: 4 tasks
- **Phase 3 (US1 — MVP)**: 5 tasks
- **Phase 4 (US2)**: 2 tasks
- **Phase 5 (US3)**: 2 tasks
- **Phase 6 (US4)**: 2 tasks
- **Phase 7 (Polish)**: 3 tasks
- **MVP scope**: Phases 1-3 (12 tasks)
