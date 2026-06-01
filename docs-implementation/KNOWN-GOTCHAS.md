# KNOWN GOTCHAS

<!-- docguard:generated true -->

<!-- docguard:section id=gotchas source=human -->
- **Tests must never touch real `~/.taskr`.** Symptom: a test wipes your actual tasks. Cause: forgetting to redirect storage. Fix: every test sets `TASKR_DATA_DIR` to a temp dir (constitution Principle 3).
- **spec-kit version drift.** Symptom: the repo templates and the installed `specify` CLI report different versions. Cause: the CLI was pinned to an old/dev build. Fix: pin a real release tag and run the CI `speckit-version` drift guard; see the README's "Keeping spec-kit up to date".
- **`specify integration upgrade` drops script execute bits.** Symptom: `.specify/scripts/bash/*.sh` lose `+x` (755→644) after an upgrade. Fix: `chmod +x .specify/scripts/bash/*.sh` after upgrading.
- **No production dependencies, ever.** Symptom: a PR adds a runtime `dependency`. Cause: reaching for a library. Fix: use Node.js built-ins only (constitution Principle 4); dev tools like the test runner/linter are fine.
<!-- /docguard:section -->
