# ARCHITECTURE

<!-- docguard:generated true -->

<!-- docguard:section id=tech-stack source=code -->
| Path | Language | Framework | Kind |
| --- | --- | --- | --- |
| . | JavaScript | — | cli |
<!-- /docguard:section -->

<!-- docguard:section id=overview source=human -->
`taskr` is a zero-dependency command-line task manager. Users add, list, complete, and delete tasks from the terminal; every task persists as JSON on the local filesystem, with no database or network service involved. It targets developers who want a fast, scriptable to-do list that works offline and out of the box.
<!-- /docguard:section -->

<!-- docguard:section id=components source=human -->
- **`bin/taskr.js`** — CLI entry point. Parses `argv`, dispatches the first positional arg to a command module, and renders top-level `help`.
- **`src/commands/`** — one module per command (`add`, `list`, `complete`, `delete`), each exposing a `run(args)` function that validates input and calls the store.
- **`src/store.js`** — the persistence layer. Resolves the data directory (`TASKR_DATA_DIR` or `~/.taskr`), and reads/writes `tasks.json` using only `node:fs`/`node:path`/`node:os`.
- **`src/format.js`** — renders the human-readable task table; `list --json` bypasses it for machine output.
- **`src/help.js`** — static help text for the CLI and individual commands.
<!-- /docguard:section -->
