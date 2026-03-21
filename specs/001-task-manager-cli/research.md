# Research: CLI Task Manager

## Decision: Node.js Test Runner

- **Decision**: Use built-in `node:test` module
- **Rationale**: Zero dependencies, ships with Node.js 18+, supports describe/it/assert patterns natively
- **Alternatives considered**: Jest (heavy, requires install), Vitest (dependency), tap (dependency)

## Decision: ESM Modules

- **Decision**: Use ES modules (import/export) with `"type": "module"` in package.json
- **Rationale**: Modern standard, better tree-shaking potential, native support in Node.js 18+
- **Alternatives considered**: CommonJS (legacy, still works but not future-proof)

## Decision: Argument Parsing

- **Decision**: Manual `process.argv` parsing
- **Rationale**: Only 4 subcommands with 1-2 arguments each. A library would violate the zero-dependency principle. Custom parsing for this scale is ~30 lines of code.
- **Alternatives considered**: commander.js (dependency), yargs (dependency), minimist (dependency)

## Decision: Data Directory

- **Decision**: Default to `~/.taskr/` with `TASKR_DATA_DIR` env var override
- **Rationale**: Follows XDG-like convention, predictable location, easy to override for testing and custom setups
- **Alternatives considered**: Current directory (too fragile), XDG_DATA_HOME (platform-specific)

## Decision: ID Strategy

- **Decision**: Auto-incrementing integer stored as `nextId` in the data file
- **Rationale**: Simple, predictable, human-friendly for CLI input. No need for UUIDs since this is single-user local storage.
- **Alternatives considered**: UUID (overkill for CLI), timestamp-based (collision risk)
