# Implementation Plan: CLI Task Manager

**Branch**: `001-task-manager-cli` | **Date**: 2026-03-22 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-task-manager-cli/spec.md`

## Summary

Build `taskr`, a zero-dependency Node.js CLI tool for managing tasks from the terminal. Supports add, list, complete, and delete commands with persistent JSON storage. Follows POSIX conventions with human-readable and JSON output modes.

## Technical Context

**Language/Version**: JavaScript (ESM), Node.js 18+
**Primary Dependencies**: None at runtime (node:fs, node:path, node:os only). Dev: node:test, node:assert (built-in test runner)
**Storage**: Local JSON file at `~/.taskr/tasks.json` (configurable via `TASKR_DATA_DIR`)
**Testing**: `node --test` (built-in Node.js test runner, zero dependencies)
**Target Platform**: macOS, Linux, Windows (any platform with Node.js 18+)
**Project Type**: CLI tool
**Performance Goals**: All commands complete in < 500ms for up to 10,000 tasks
**Constraints**: Zero runtime dependencies, single-user, local-only
**Scale/Scope**: Up to 10,000 tasks per user

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. CLI-First | PASS | All features exposed via CLI subcommands with POSIX conventions |
| II. Simplicity | PASS | Minimal feature set, no abstractions beyond what's needed |
| III. Test Discipline | PASS | Using built-in node:test, tests in temp dirs |
| IV. Zero Dependencies | PASS | Only Node.js built-ins at runtime |
| V. Explicit Over Implicit | PASS | Configurable data dir, --help on all commands, --json flag |

All gates pass. Proceeding to design.

## Project Structure

### Documentation (this feature)

```text
specs/001-task-manager-cli/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (CLI contract)
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
bin/
└── taskr.js             # Entry point (hashbang, arg routing)

src/
├── commands/
│   ├── add.js           # taskr add <description>
│   ├── list.js          # taskr list [--json]
│   ├── complete.js      # taskr complete <id>
│   └── delete.js        # taskr delete <id>
├── store.js             # Read/write tasks.json (CRUD operations)
├── format.js            # Table formatting for human-readable output
└── help.js              # Help text for all commands

tests/
├── store.test.js        # Store CRUD tests
├── commands.test.js     # CLI command integration tests
└── format.test.js       # Output formatting tests

package.json
```

**Structure Decision**: Single-project CLI layout. `bin/` holds the executable entry point. `src/commands/` contains one module per subcommand. `src/store.js` handles all data persistence. Tests use the built-in Node.js test runner.

## Data Storage Format

Tasks are stored in `~/.taskr/tasks.json` (or `$TASKR_DATA_DIR/tasks.json`):

```json
{
  "version": 1,
  "nextId": 4,
  "tasks": [
    {
      "id": 1,
      "description": "Fix login bug",
      "status": "pending",
      "createdAt": "2026-03-22T10:00:00.000Z",
      "completedAt": null
    }
  ]
}
```

The `version` field enables future format migrations. The `nextId` field ensures unique IDs even after deletions.
