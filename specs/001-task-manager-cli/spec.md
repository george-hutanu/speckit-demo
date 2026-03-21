# Feature Specification: CLI Task Manager

**Feature Branch**: `001-task-manager-cli`
**Created**: 2026-03-22
**Status**: Draft
**Input**: User description: "Build a CLI task manager with add, list, complete, and delete commands with persistent JSON storage"

## Clarifications

### Session 2026-03-22

- Q: What is the maximum task storage size before performance degrades? → A: Designed for up to 10,000 tasks; no pagination needed for this scale.
- Q: What happens when the JSON data file is corrupted? → A: Print error to stderr with the file path, exit with code 1. Do not auto-delete or auto-repair — user decides.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add and List Tasks (Priority: P1)

A developer wants to quickly capture tasks from the terminal. They run `taskr add "Fix login bug"` and the task is saved. Later, they run `taskr list` to see all their pending tasks displayed in a clean table format.

**Why this priority**: Without the ability to add and view tasks, no other feature has value. This is the core loop.

**Independent Test**: Can be fully tested by adding 3 tasks and verifying `taskr list` displays all 3 with correct IDs, descriptions, and status. Delivers immediate value as a standalone task capture tool.

**Acceptance Scenarios**:

1. **Given** no existing tasks, **When** user runs `taskr add "Buy groceries"`, **Then** the task is saved with a unique ID, status "pending", and creation timestamp, and a confirmation message is printed to stdout.
2. **Given** 3 existing tasks, **When** user runs `taskr list`, **Then** all 3 tasks are displayed in a formatted table showing ID, description, status, and creation date.
3. **Given** no existing tasks, **When** user runs `taskr list`, **Then** a message "No tasks found." is displayed.

---

### User Story 2 - Complete Tasks (Priority: P2)

A developer finishes work on a task and wants to mark it done. They run `taskr complete 1` to mark task #1 as completed. The task remains visible in the list but is shown with a "done" status.

**Why this priority**: Tracking completion is the primary workflow after capturing tasks. Without it, the tool is just a list.

**Independent Test**: Can be tested by adding a task, completing it by ID, and verifying `taskr list` shows it as "done" with a completion timestamp.

**Acceptance Scenarios**:

1. **Given** a pending task with ID 1, **When** user runs `taskr complete 1`, **Then** the task status changes to "done", a completion timestamp is recorded, and a confirmation message is printed.
2. **Given** no task with ID 99, **When** user runs `taskr complete 99`, **Then** an error message "Task #99 not found." is printed to stderr with exit code 1.
3. **Given** a task already marked "done", **When** user runs `taskr complete 1`, **Then** an error message "Task #1 is already completed." is printed to stderr.

---

### User Story 3 - Delete Tasks (Priority: P3)

A developer added a task by mistake or no longer needs it. They run `taskr delete 2` to permanently remove task #2 from their list.

**Why this priority**: Deletion is important for list hygiene but is less frequently needed than adding or completing tasks.

**Independent Test**: Can be tested by adding a task, deleting it by ID, and verifying `taskr list` no longer shows it.

**Acceptance Scenarios**:

1. **Given** a task with ID 2, **When** user runs `taskr delete 2`, **Then** the task is permanently removed from storage and a confirmation message is printed.
2. **Given** no task with ID 99, **When** user runs `taskr delete 99`, **Then** an error message "Task #99 not found." is printed to stderr with exit code 1.

---

### User Story 4 - JSON Output Mode (Priority: P4)

A developer wants to pipe task data into another tool. They run `taskr list --json` to get all tasks as a JSON array instead of the formatted table.

**Why this priority**: Machine-readable output enables scripting and tool integration but is not needed for basic human use.

**Independent Test**: Can be tested by adding tasks and verifying `taskr list --json` outputs valid JSON that can be parsed by `jq`.

**Acceptance Scenarios**:

1. **Given** 2 existing tasks, **When** user runs `taskr list --json`, **Then** a valid JSON array is printed to stdout containing both tasks with all fields.

---

### Edge Cases

- What happens when the data file is corrupted or contains invalid JSON? The system prints an error to stderr with the file path and exits with code 1. The user decides how to recover.
- What happens when two processes try to write to the data file simultaneously? The last write wins; no locking mechanism is needed for a single-user CLI tool.
- What happens when the data directory does not exist? The system creates it automatically on first write.
- What happens when the user provides an empty task description? An error message "Task description cannot be empty." is printed to stderr.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to add a task with a text description via `taskr add <description>`
- **FR-002**: System MUST assign each task a unique, auto-incrementing integer ID
- **FR-003**: System MUST persist all tasks to a JSON file between sessions
- **FR-004**: System MUST display all tasks in a formatted table via `taskr list`
- **FR-005**: System MUST allow marking a task as completed via `taskr complete <id>`
- **FR-006**: System MUST allow permanent deletion of a task via `taskr delete <id>`
- **FR-007**: System MUST support `--json` flag on `taskr list` for machine-readable output
- **FR-008**: System MUST display `--help` output for the main command and each subcommand
- **FR-009**: System MUST create the data directory automatically if it does not exist
- **FR-010**: System MUST validate that task descriptions are non-empty strings
- **FR-011**: System MUST print errors to stderr and use non-zero exit codes for failures

### Key Entities

- **Task**: A unit of work with an ID (integer), description (string), status ("pending" or "done"), createdAt (ISO timestamp), and optionally completedAt (ISO timestamp)
- **TaskStore**: The persistent collection of all tasks, stored as a JSON file on disk

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add a task and see it listed in under 1 second of total command execution time
- **SC-002**: All commands provide clear feedback — confirmation on success, descriptive error on failure
- **SC-003**: The tool works immediately after `npm install -g` with zero configuration
- **SC-004**: 100% of commands have `--help` documentation
- **SC-005**: The JSON output from `taskr list --json` is valid JSON parseable by standard tools

## Assumptions

- Single-user tool — no multi-user or concurrent access concerns beyond basic file I/O
- Tasks are short text descriptions (no rich text, no attachments)
- The user has Node.js 18+ installed
- Storage volume is small (hundreds of tasks, not millions)
