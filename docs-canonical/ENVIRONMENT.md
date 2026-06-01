# ENVIRONMENT

<!-- docguard:generated true -->

<!-- docguard:section id=env-vars source=code -->
| Variable | Description |
| --- | --- |
| `TASKR_DATA_DIR` | <!-- describe --> |
<!-- /docguard:section -->

<!-- docguard:section id=setup source=human -->
**Prerequisites:** Node.js 18+ (no other runtime dependencies).

**Setup:**
1. `git clone <repo>` and `cd speckit-demo`
2. No install step — `taskr` uses only Node.js built-ins, so there is nothing to `npm install`.
3. Run it: `node bin/taskr.js add "my first task"` (or `npm link` to get a global `taskr`).
4. Run the tests: `npm test`. Lint with `npm run lint`.

By default tasks persist to `~/.taskr/tasks.json`; set `TASKR_DATA_DIR` to point elsewhere.
<!-- /docguard:section -->
