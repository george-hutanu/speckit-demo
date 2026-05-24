# DeerFlow preset

A local spec-kit preset that pairs with the `deerflow` extension
(`.specify/extensions.yml`, `.claude/commands/deerflow.research.md`).

The extension fires `deerflow.research` as a `before_plan` hook and
writes findings to `deep-research.md` in the current feature's
`SPECS_DIR`. This preset appends Phase 0 guidance to the `speckit.plan`
skill so the agent consumes those findings as primary input instead of
re-running the same web research.

## Install

```bash
specify preset add --dev presets/deerflow
```

The `--dev` flag installs from a local directory; once the preset is
published to a catalog you can install by ID:

```bash
specify preset add deerflow
```

## Why a preset (and not a skill edit)

Editing `.claude/skills/speckit-plan/SKILL.md` directly drifts on every
spec-kit upgrade. Presets sit above the core templates in the
resolution stack and compose with `prepend`/`append`/`wrap`, so this
addendum survives upgrades.
