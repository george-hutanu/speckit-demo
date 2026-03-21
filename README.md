# speckit-demo

A demo project showcasing [GitHub Spec Kit](https://github.com/github/spec-kit) — a specification-driven development toolkit for AI coding agents.

This repo contains **taskr**, a zero-dependency Node.js CLI task manager, built entirely through the spec-kit workflow with Claude Code.

## What is Spec Kit?

Spec Kit flips the typical coding workflow: instead of jumping straight into code, you write structured specifications first, then let your AI agent generate the implementation from them.

It installs as slash commands in Claude Code (or 20+ other AI agents) and guides you through:

```
/speckit.constitution  →  establish project principles
/speckit.specify       →  describe what you want → structured spec
/speckit.clarify       →  resolve ambiguities in the spec
/speckit.plan          →  generate technical implementation plan
/speckit.checklist     →  validate requirements quality
/speckit.tasks         →  break plan into actionable tasks
/speckit.analyze       →  cross-artifact consistency check
/speckit.implement     →  execute the implementation
/speckit.taskstoissues →  convert tasks to GitHub Issues
```

## Repo Structure

```
speckit-demo/
├── bin/taskr.js                          # CLI entry point
├── src/
│   ├── commands/
│   │   ├── add.js                        # taskr add <description>
│   │   ├── list.js                       # taskr list [--json]
│   │   ├── complete.js                   # taskr complete <id>
│   │   └── delete.js                     # taskr delete <id>
│   ├── store.js                          # JSON file persistence
│   ├── format.js                         # Table output formatting
│   └── help.js                           # Help text
├── tests/
│   ├── store.test.js                     # Unit tests for data store
│   ├── format.test.js                    # Unit tests for formatter
│   └── commands.test.js                  # Integration tests (CLI end-to-end)
├── specs/001-task-manager-cli/           # ← All spec-kit artifacts live here
│   ├── spec.md                           # Feature specification (4 user stories, 11 requirements)
│   ├── plan.md                           # Technical implementation plan
│   ├── research.md                       # Technology decisions & rationale
│   ├── data-model.md                     # Entity definitions & state transitions
│   ├── tasks.md                          # 21 tasks across 7 phases (all completed)
│   ├── quickstart.md                     # Usage examples & test scenarios
│   ├── contracts/cli-contract.md         # CLI input/output contract
│   └── checklists/
│       ├── requirements.md               # Spec quality validation
│       └── cli.md                        # CLI requirements quality checklist
├── .specify/
│   ├── memory/constitution.md            # Project principles (5 rules)
│   ├── templates/                        # Spec-kit templates
│   └── scripts/                          # Spec-kit automation scripts
├── .claude/commands/                     # Slash commands for Claude Code
│   └── speckit.*.md                      # 9 commands
└── package.json
```

## Try the CLI

Requires Node.js 18+.

```bash
# Clone and install
git clone https://github.com/george-hutanu/speckit-demo.git
cd speckit-demo
npm link

# Use it
taskr add "Read the spec-kit README"
taskr add "Try the workflow on my own project"
taskr list
taskr complete 1
taskr delete 2
taskr list --json
taskr --help

# Run tests (25 tests, ~500ms)
npm test
```

Tasks are stored in `~/.taskr/tasks.json`. Override with `TASKR_DATA_DIR=/custom/path taskr list`.

## Try Spec Kit on Your Own Project

```bash
# Install spec-kit (requires Python 3.11+ and uv)
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v0.3.2

# Initialize in your project
cd your-project
specify init --here --ai claude

# Open Claude Code and start the workflow
# 1. /speckit.constitution  — set your project's ground rules
# 2. /speckit.specify       — describe a feature in plain English
# 3. /speckit.clarify       — answer a few targeted questions
# 4. /speckit.plan          — get a technical plan with data models & contracts
# 5. /speckit.checklist     — validate your requirements are solid
# 6. /speckit.tasks         — get a task breakdown organized by user story
# 7. /speckit.analyze       — check everything is consistent before building
# 8. /speckit.implement     — build it
# 9. /speckit.taskstoissues — push tasks to GitHub Issues
```

## What This Demo Proves

- The full 9-command spec-kit pipeline works end-to-end with Claude Code
- Specification-driven development produces structured, traceable artifacts from idea to working code
- The spec → plan → tasks → code pipeline catches inconsistencies before implementation
- 25/25 tests pass, all quickstart scenarios verified, 100% requirement coverage
