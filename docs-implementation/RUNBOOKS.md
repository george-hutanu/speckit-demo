# RUNBOOKS

<!-- docguard:generated true -->

<!-- docguard:section id=runbooks source=human -->
`taskr` is a local CLI, not a deployed service, so these are development/release procedures rather than production operations.

**Run the full check** — when: before every commit/PR. Steps: `npm test && npm run lint`. Verify: 25 tests pass, lint exits 0. (Also enforced by the `.claude/hooks/pre-commit-check.sh` commit gate and CI.)

**Release a new version** — when: cutting a tagged release. Steps: bump `version` in `package.json`, update any docs, commit (`chore(release): vX.Y.Z`), then `git tag vX.Y.Z`. Verify: CI green on the tag.

**Upgrade spec-kit** — when: a newer release is available (`specify self check`). Steps: see the README's "Keeping spec-kit up to date" (reinstall CLI at the tag → `specify integration upgrade` → re-apply presets → `chmod +x` scripts). Verify: `specify self check` reports up to date and the CI drift guard passes.
<!-- /docguard:section -->
