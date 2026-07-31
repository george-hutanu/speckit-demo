# speckit-demo Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-03-22

## Active Technologies

- JavaScript (ESM), Node.js 18+ + None at runtime (node:fs, node:path, node:os only). Dev: node:test, node:assert (built-in test runner) (001-task-manager-cli)

## Project Structure

```text
src/
tests/
```

## Commands

npm test && npm run lint

## Code Style

JavaScript (ESM), Node.js 18+: Follow standard conventions

## Recent Changes

- 001-task-manager-cli: Added JavaScript (ESM), Node.js 18+ + None at runtime (node:fs, node:path, node:os only). Dev: node:test, node:assert (built-in test runner)

<!-- MANUAL ADDITIONS START -->

## Constitutional Principles

The full constitution lives at `.specify/memory/constitution.md` (v1.0.0). Apply these mid-task — not only at `/speckit-constitution` time. When a change would violate one, surface the conflict instead of working around it.

1. **CLI-First** — every feature is reachable via the CLI. Required inputs are positional args, optional modifiers are flags. Default output is human-readable; `--json` exists for machine consumers. Errors go to stderr with a non-zero exit.
2. **Simplicity (YAGNI)** — no new feature, abstraction, or dependency without a current user need. Files stay small and single-purpose. Defaults must work out of the box with zero setup.
3. **Test Discipline** — every public command has a test. Suites stay fast (<2s) and deterministic. Integration tests use temp dirs (never the user's real `~/.taskr`). Meaningful tests beat coverage percentages.
4. **Zero Runtime Dependencies** — runtime uses only Node.js built-ins (`node:fs`, `node:path`, `node:os`, ...). Dev deps (test runner, linter) are fine; production deps are not.
5. **Explicit Over Implicit** — document data formats, keep storage paths predictable and user-overridable (`TASKR_DATA_DIR`), give every command `--help`. No magic.

## Working agreements

- Storage path: `~/.taskr/tasks.json` (override via `TASKR_DATA_DIR`). Never write outside this without an explicit flag.
- Tests live in `tests/`, mirror `src/` layout, and use `node:test` + `node:assert`. Don't introduce Jest/Mocha/Vitest.
- Lint: `npm run lint` must pass before commit. The full check is `npm test && npm run lint`.
- Commit style: Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, ...), a single line only — no bodies, no trailers, no tool metadata or Claude mentions. Enforced by `.claude/hooks/commit-msg-policy.js`.
- Commit cadence: commit each logical chunk as implementation progresses; don't batch everything into one commit at the end.

## Spec-kit workflow

Specs live under `specs/<NNN-feature-slug>/`. The standard order is:

```
/speckit-constitution → /speckit-specify → /speckit-clarify → /speckit-plan
/speckit-checklist    → /speckit-tasks   → /speckit-analyze → /speckit-implement
```

For raw ideas that aren't ready for a spec, run the assess pipeline first: `/speckit-assess-intake` → `/speckit-assess-research` → `/speckit-assess-define` → `/speckit-assess-shape` → `/speckit-assess-decide`. A "go" verdict hands off to `/speckit-specify`; a "kill" closes the idea. Assessments live under `.specify/assessments/<slug>/`.

Helper scripts are Python (`.specify/scripts/python/`, project `script: py`); the legacy bash copies remain only for the custom DeerFlow research script. The `constitution-sync` preset is installed, so `/speckit-constitution` also propagates amended guidance into the plan/spec/tasks templates and installed command files. Git auto-commit hooks use `commit_style: conventional` (`.specify/extensions/git/git-config.yml`) — the agent generates a Conventional Commit line from the diff instead of static "[Spec Kit]" messages.

The `speckit` workflow (`specify workflow run speckit`) binds its review gates to inputs via `verdict_input` — pass `--input spec_verdict=approve` / `--input plan_verdict=approve` to pre-approve gates in non-interactive runs, or supply them on `specify workflow resume`.

After (or during) implementation, `/speckit-converge` diffs the codebase against the feature's spec/plan/tasks and appends any unbuilt work to `tasks.md` — use it to close gaps instead of hand-auditing.

For bug reports, use the bug-triage cycle instead of the full SDD cycle: `/speckit-bug-assess` (triage against codebase) → `/speckit-bug-fix` (apply recorded remediation) → `/speckit-bug-test` (verify). Per-bug reports live under `.specify/bugs/<slug>/`.

`/speckit-agent-context-update` refreshes the managed `<!-- SPECKIT START/END -->` block at the bottom of this file (requires `python3` with PyYAML on PATH; skips gracefully otherwise).

The `deerflow` extension fires `before_plan` and (when a DeerFlow instance is running at `$DEERFLOW_URL`) populates `deep-research.md` in the feature's `SPECS_DIR`. The `deerflow` preset teaches `/speckit-plan` to use that file as primary input for Phase 0 — don't re-research what DeerFlow already covered.

<!-- MANUAL ADDITIONS END -->

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
<!-- SPECKIT END -->
