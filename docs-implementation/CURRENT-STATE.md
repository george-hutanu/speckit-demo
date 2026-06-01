# CURRENT STATE

<!-- docguard:generated true -->

<!-- docguard:section id=state source=human -->
**Shipped** — Feature `001-task-manager-cli`: the `add`, `list` (with `--json`), `complete`, and `delete` commands, JSON persistence via `src/store.js`, and 25 passing tests. This is a locally-run CLI; there is no deployed service.

**In-flight** — Feature `002-task-priorities` is specified under `specs/002-task-priorities/` (with a security checklist) but not yet implemented.

**Tech debt / notes** — No feature flags. The store rewrites the whole `tasks.json` on every mutation, which is fine at personal-task-list scale but would need revisiting for large datasets.
<!-- /docguard:section -->
