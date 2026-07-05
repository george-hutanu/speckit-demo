# speckit-demo

A demo project showcasing [GitHub Spec Kit](https://github.com/github/spec-kit) — a specification-driven development toolkit for AI coding agents.

This repo contains **taskr**, a zero-dependency Node.js CLI task manager, built entirely through the spec-kit workflow with Claude Code.

## What is Spec Kit?

Spec Kit flips the typical coding workflow: instead of jumping straight into code, you write structured specifications first, then let your AI agent generate the implementation from them.

Since spec-kit v0.8 it installs as **Skills** (kebab-case `/speckit-X`) in Claude Code (or 30+ other AI agents) and guides you through:

```
/speckit-constitution  →  establish project principles
/speckit-specify       →  describe what you want → structured spec
/speckit-clarify       →  resolve ambiguities in the spec
/speckit-plan          →  generate technical implementation plan
/speckit-checklist     →  validate requirements quality (or security, perf, a11y, …)
/speckit-tasks         →  break plan into actionable tasks
/speckit-analyze       →  cross-artifact consistency check
/speckit-implement     →  execute the implementation
/speckit-converge      →  diff codebase vs spec/plan/tasks, append unbuilt work   (new in 0.11)
/speckit-taskstoissues →  convert tasks to GitHub Issues
```

> Pre-0.8 used dot-named slash commands (`/speckit.X`). The legacy form was removed in v0.10.

On top of the core cycle, this repo installs two official extensions (see
[Automated guardrails](#automated-guardrails)):

```
/speckit-bug-assess           →  triage a bug report against the codebase   (bug extension)
/speckit-bug-fix              →  apply the recorded remediation
/speckit-bug-test             →  verify the fix, record the report
/speckit-agent-context-update →  refresh the managed section in CLAUDE.md   (agent-context extension)
```

These three bug skills are the project-side face of spec-kit 0.12's
label-driven agentic workflows: upstream wires them to GitHub issue labels
(`bug-assess` → assessment comment, etc.); locally you invoke them directly.
Per-bug reports land under `.specify/bugs/<slug>/`.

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
├── specs/
│   ├── 001-task-manager-cli/             # Feature 1 — implemented
│   │   ├── spec.md                       # 4 user stories, 11 requirements
│   │   ├── plan.md / research.md / data-model.md / quickstart.md
│   │   ├── tasks.md                      # 21 tasks across 7 phases (done)
│   │   ├── contracts/cli-contract.md
│   │   └── checklists/{requirements,cli}.md
│   └── 002-task-priorities/              # Feature 2 — spec only, pending impl
│       ├── spec.md / plan.md / research.md / data-model.md / quickstart.md
│       ├── tasks.md                      # 15 tasks
│       ├── contracts/cli-contract.md
│       └── checklists/{requirements,security}.md   # ← security checklist via /speckit-checklist
├── presets/deerflow/                     # Local spec-kit preset
│   ├── preset.yml                        # append strategy on speckit.plan
│   └── commands/speckit.plan.md          # Phase 0 addendum (DeerFlow research)
├── .specify/
│   ├── memory/constitution.md            # Project principles (5 rules)
│   ├── extensions.yml                    # `deerflow` before_plan + `after_tasks` → analyze hooks
│   ├── extensions/{git,bug,agent-context}/  # Official spec-kit extensions (opt-in)
│   ├── templates/  scripts/  workflows/  integrations/  presets/
│   └── init-options.json                 # speckit_version pin (currently 0.12.4)
├── .claude/
│   ├── skills/speckit-*/SKILL.md         # 19 spec-kit skills (10 core + 5 git + 3 bug + agent-context)
│   ├── commands/deerflow.research.md     # Custom DeerFlow research command
│   ├── settings.json                     # PreToolUse hook: gate `git commit`
│   └── hooks/pre-commit-check.sh         # Runs `npm test && npm run lint`
├── .github/workflows/ci.yml              # CI on Node 18/20/22 + spec-kit drift + DocGuard
├── docs-canonical/  docs-implementation/ # DocGuard CDD docs (validated against code)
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

## Example Flows: How This Repo Was Built

Every file in this repo was produced by the spec-kit workflow. Here's what each step looked like in Claude Code, with real inputs and outputs from this project.

> The transcripts below use the historical dot-notation slash commands (`/speckit.X`) from spec-kit v0.3. Today you'd type the kebab-case equivalents (`/speckit-X`); behavior is identical.

### Flow 1: From idea to spec (constitution → specify → clarify)

```
You:  /speckit.constitution
      I'm building a Node.js CLI task manager. Principles: CLI-first,
      simplicity, zero runtime dependencies, test discipline, explicit over implicit.

Claude: ✅ Constitution written to .specify/memory/constitution.md
        Version 1.0.0 — 5 principles ratified.
```

The constitution becomes the "ground rules" every future command checks against. See [constitution.md](.specify/memory/constitution.md).

```
You:  /speckit.specify Build a CLI task manager with add, list, complete,
      and delete commands with persistent JSON storage

Claude: ✅ Created branch 001-task-manager-cli
        ✅ Spec written to specs/001-task-manager-cli/spec.md
        — 4 user stories (P1-P4), 11 functional requirements, 5 success criteria
        — Quality checklist: 16/16 items pass
```

The spec describes **what** and **why** — no tech details. See [spec.md](specs/001-task-manager-cli/spec.md).

```
You:  /speckit.clarify

Claude: Scanning spec for ambiguities...
        Q1: What is the max task storage size? → 10,000 tasks
        Q2: Corrupted data file behavior? → Print error to stderr, exit 1, user decides
        ✅ Spec updated with 2 clarifications
```

Clarify asks up to 5 targeted questions about things that would change architecture or testing. See the `## Clarifications` section in [spec.md](specs/001-task-manager-cli/spec.md).

### Flow 2: From spec to plan (plan → checklist)

```
You:  /speckit.plan I am building with Node.js, ESM, zero dependencies

Claude: ✅ Phase 0 — Research: 5 technology decisions documented
        ✅ Phase 1 — Design: data model, CLI contract, quickstart scenarios
        ✅ Constitution check: all 5 principles PASS
        Generated:
        — specs/001-task-manager-cli/plan.md
        — specs/001-task-manager-cli/research.md
        — specs/001-task-manager-cli/data-model.md
        — specs/001-task-manager-cli/contracts/cli-contract.md
        — specs/001-task-manager-cli/quickstart.md
```

The plan turns the spec into concrete architecture. See [plan.md](specs/001-task-manager-cli/plan.md) for the technical plan, [research.md](specs/001-task-manager-cli/research.md) for decision rationale, and [data-model.md](specs/001-task-manager-cli/data-model.md) for entity definitions.

```
You:  /speckit.checklist CLI requirements quality

Claude: Q1: Focus areas? → CLI behavior, data persistence, error handling
        Q2: Depth? → Standard
        ✅ Generated specs/001-task-manager-cli/checklists/cli.md
        — 22 items, 21 pass, 1 minor gap (no character limit for descriptions)
```

Checklists are "unit tests for requirements" — they check if the spec itself is well-written, not if the code works. See [cli.md](specs/001-task-manager-cli/checklists/cli.md).

### Flow 3: From plan to code (tasks → analyze → implement)

```
You:  /speckit.tasks

Claude: ✅ Generated specs/001-task-manager-cli/tasks.md
        — 21 tasks across 7 phases
        — Organized by user story (US1-US4)
        — MVP scope: phases 1-3 (12 tasks)
        — Parallel opportunities identified
```

Tasks are organized by user story so each can be built and tested independently. See [tasks.md](specs/001-task-manager-cli/tasks.md).

```
You:  /speckit.analyze

Claude: Cross-artifact analysis: spec.md ↔ plan.md ↔ tasks.md
        — 11 requirements, 21 tasks, 100% coverage
        — 0 critical issues, 1 medium (edge case wording mismatch → fixed)
        — 0 unmapped tasks, 0 duplications
        ✅ Safe to proceed to implementation
```

Analyze is a read-only consistency check. It catches things like requirements with no tasks, contradictory wording, or terminology drift.

```
You:  /speckit.implement

Claude: Phase 1: Setup ✅ (package.json, directories, .gitignore)
        Phase 2: Foundation ✅ (store.js, format.js, help.js, bin/taskr.js)
        Phase 3: US1 — Add & List ✅ (add.js, list.js, tests)
        Phase 4: US2 — Complete ✅ (complete.js, tests)
        Phase 5: US3 — Delete ✅ (delete.js, tests)
        Phase 6: US4 — JSON Output ✅ (--json flag, tests)
        Phase 7: Polish ✅ (executable, full test run, quickstart validation)
        — 25/25 tests pass in ~500ms
        — All 21 tasks marked [x] in tasks.md
```

### Flow 4: Tasks to GitHub Issues (taskstoissues)

```
You:  /speckit.taskstoissues

Claude: Reading tasks.md... 21 tasks found
        Remote: github.com/george-hutanu/speckit-demo ✅
        Creating issues... 21/21 created
        All completed → closing issues
```

Each task becomes a GitHub Issue with phase, story label, and status. See the [closed issues](https://github.com/george-hutanu/speckit-demo/issues?q=is%3Aissue+is%3Aclosed).

### When to use which command

| Situation | Commands to run |
|-----------|----------------|
| Starting a brand new project | `constitution` → `specify` → `plan` → `tasks` → `implement` |
| Adding a feature to an existing project | `specify` → `clarify` → `plan` → `tasks` → `implement` |
| Quick feature, skip the ceremony | `specify` → `plan` → `implement` |
| Full rigor (team project, complex feature) | All 10 commands in order |
| Just want to validate your spec | `specify` → `clarify` → `checklist` → `analyze` |
| Hand off tasks to a team | `specify` → `plan` → `tasks` → `taskstoissues` |

## Try Spec Kit on Your Own Project

```bash
# Install spec-kit (requires Python 3.11+ and uv)
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v0.12.4

# Initialize in your project (the --ai flag was replaced by --integration in v0.10)
cd your-project
specify init --here --integration claude

# Open Claude Code and start the workflow
# 1.  /speckit-constitution  — set your project's ground rules
# 2.  /speckit-specify       — describe a feature in plain English
# 3.  /speckit-clarify       — answer a few targeted questions
# 4.  /speckit-plan          — get a technical plan with data models & contracts
# 5.  /speckit-checklist     — validate your requirements are solid
# 6.  /speckit-tasks         — get a task breakdown organized by user story
# 7.  /speckit-analyze       — check everything is consistent before building
# 8.  /speckit-implement     — build it
# 9.  /speckit-converge      — diff code vs spec, append any unbuilt work
# 10. /speckit-taskstoissues — push tasks to GitHub Issues
```

## Keeping spec-kit up to date

This repo pins spec-kit **0.12.4** (`.specify/init-options.json` → `speckit_version`).
Upgrading touches two things that must stay in lockstep: the **`specify` CLI** (a
global `uv` tool) and the **committed templates/skills** in `.specify/` + `.claude/`.

```bash
# 1. See whether a newer release exists (read-only)
specify self check

# 2. Reinstall the CLI at a REAL release tag (never a `.dev` build — see below)
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v0.12.4 --force

# 3. Refresh this project's templates/skills with diff-aware handling
specify integration upgrade claude          # add --force to overwrite local edits
```

**Gotcha — presets are stripped by `integration upgrade`.** The `deerflow` preset
*appends* a Phase 0 addendum to the plan skill, so the upgrade flags that file as
"modified" and (with `--force`) overwrites it with the stock skill. Re-apply the
preset afterwards so the addendum re-composes onto the new skill:

```bash
specify preset remove deerflow
specify preset add --dev presets/deerflow
```

After re-composing, eyeball the skill's frontmatter: as of 0.12.4 the composer can
split a multi-line `description:` around the injected `argument-hint:` line, which
breaks YAML parsing and degrades the skill's description in Claude Code. If
`head -12 .claude/skills/speckit-plan/SKILL.md` shows an orphaned continuation line,
rejoin the description by hand.

**Gotcha — pin to a tagged release, not a `.dev` build.** This repo was briefly
seeded from `0.8.14.dev0` while the installed CLI was an unrelated `0.3.2` — silent
drift. Two guards now prevent a repeat: the `speckit-version` CI job hard-fails if
the version pin disagrees across spec-kit metadata, and `specify self check` reports
upstream releases. (Historical note: before v0.11.5 PyPI was not an official channel for
`specify-cli` — spec-kit now publishes there officially, but this repo keeps installing
from the git tag so the pin and the source are one and the same.)

### Automated guardrails

| Layer | File | Fires | Enforces |
| --- | --- | --- | --- |
| spec-kit hook | `.specify/extensions.yml` (`after_tasks`) | after `/speckit-tasks` | auto-runs `/speckit-analyze` (artifact consistency) |
| git extension | `.specify/extensions/git/` + `extensions.yml` | across the SDD lifecycle | auto-creates feature branches and auto-commits after each command |
| Claude Code hook | `.claude/settings.json` + `.claude/hooks/` | before any `git commit` | runs `npm test && npm run lint`, blocks on failure |

The split is deliberate: spec-kit hooks dispatch **slash-commands** only, so shell
gates (tests, lint) live in the Claude Code hook layer. Adapting the commit gate to
another stack is a one-line change — see the `CHECK_CMD` marker in the hook script.
These compose: a git auto-commit still runs through the Claude Code lint/test gate first.

### DocGuard — doc↔code traceability (advisory)

[DocGuard](https://github.com/raccioly/docguard) enforces Canonical-Driven Development:
the canonical docs in `docs-canonical/` + `docs-implementation/` are validated against the
real code. Run it locally with `npx docguard-cli guard` (also `score` / `trace`); CI runs
it **advisory** (non-blocking) in the `docs-cdd` job. Current baseline: **42/100 (D)** —
full ALCOA+ compliance (requirement-traceability matrices) is an ongoing practice, not a
per-PR gate.

> **Heads-up (v0.24.0):** `docguard generate --write` can crash if `docs-implementation/`
> doesn't exist yet — `mkdir -p docs-implementation` first. DocGuard is an optional
> third-party tool (`npm i -g docguard-cli`); it adds **no** runtime dependencies to `taskr`.

## What This Demo Proves

- The full 9-command spec-kit pipeline works end-to-end with Claude Code
- Specification-driven development produces structured, traceable artifacts from idea to working code
- The spec → plan → tasks → code pipeline catches inconsistencies before implementation
- 25/25 tests pass, all quickstart scenarios verified, 100% requirement coverage
