<!--
Sync Impact Report:
- Version change: 0.0.0 → 1.0.0
- Added principles: CLI-First, Simplicity, Test Discipline, Zero Dependencies, Explicit Over Implicit
- Added sections: Technology Constraints, Development Workflow
- Templates requiring updates: ✅ spec-template.md (no changes needed) | ✅ plan-template.md (no changes needed) | ✅ tasks-template.md (no changes needed)
- Follow-up TODOs: None
-->

# Taskr Constitution

## Core Principles

### I. CLI-First

Every feature MUST be accessible through the command-line interface. Commands MUST follow POSIX conventions: arguments for required inputs, flags for optional modifiers. Output MUST default to human-readable text and support `--json` for machine-readable output. Errors MUST go to stderr with a non-zero exit code.

### II. Simplicity

YAGNI is law. No feature, abstraction, or dependency is added unless it directly serves a current user need. Files MUST be kept small and single-purpose. Configuration MUST use sensible defaults that work out of the box with zero setup.

### III. Test Discipline

All public-facing commands MUST have corresponding tests. Tests MUST be fast (< 2s per suite) and deterministic. Integration tests MUST use temporary directories to avoid polluting the user's filesystem. Test coverage is a guide, not a gate — meaningful tests over percentage targets.

### IV. Zero External Dependencies at Runtime

The CLI MUST run with only Node.js built-in modules and the standard library. Dev dependencies (testing, linting) are allowed. This ensures the tool is portable, fast to install, and has no supply-chain risk.

### V. Explicit Over Implicit

Data formats MUST be documented. File storage locations MUST be predictable and user-configurable. Every command MUST have `--help` output. No magic — if the tool does something, the user should be able to predict it.

## Technology Constraints

- Runtime: Node.js 18+ (LTS)
- Language: JavaScript (ESM modules)
- Storage: Local JSON file (`~/.taskr/tasks.json` by default, overridable via `TASKR_DATA_DIR` env var)
- Package manager: npm
- No compile step required

## Development Workflow

- All changes MUST be tested before merging
- Commit messages MUST follow conventional commits format
- The main branch MUST always be in a working state
- Features are developed on feature branches and merged via PR

## Governance

This constitution is the highest authority for project decisions. Any deviation MUST be documented with rationale in the relevant PR. Amendments require updating this document, incrementing the version, and updating dependent templates if affected.

**Version**: 1.0.0 | **Ratified**: 2026-03-22 | **Last Amended**: 2026-03-22
