# Security & Robustness Checklist: Task Priorities

**Purpose**: Validate that the priorities feature does not introduce input-handling, persistence, or supply-chain risks.
**Created**: 2026-05-24
**Feature**: [spec.md](../spec.md)
**Stack reminder**: Zero runtime deps; on-disk JSON store at `~/.taskr/tasks.json` (override via `TASKR_DATA_DIR`).

## Input handling

- [ ] `--priority` value is validated against an explicit allowlist (`low|medium|high`). No regex catch-all.
- [ ] Invalid values fail closed: exit ≠ 0, message on stderr, **no task persisted**, no partial write.
- [ ] Value is normalized (lowercased, trimmed) only after allowlist comparison so trailing whitespace or weird casing does not bypass validation.
- [ ] Description string is not influenced by the priority value (no string interpolation that could be subverted).
- [ ] Repeated `--priority` flags resolve deterministically (last-wins per POSIX); no surprising merge semantics.

## Persistence integrity

- [ ] `priority` is written atomically as part of the existing tasks.json write path (temp-file + rename, same as v1) — no new write path that bypasses atomicity.
- [ ] Backfill of missing/null `priority` only occurs on the **next write**; a read-only `list` MUST NOT mutate `tasks.json`. This protects against partial writes on read-only filesystems and concurrent shells.
- [ ] If the JSON file contains a malformed `priority` value (e.g. `"PRIORITY_HIGH"` from a hand edit), the load path normalizes it to `"medium"` and surfaces no traceback. Legacy users cannot soft-brick their store.
- [ ] No use of `eval`, `Function`, or `vm.runInNewContext` introduced. Sort comparator is a pure JS function over the allowlist.

## Path & environment

- [ ] `TASKR_DATA_DIR` override path resolution is unchanged. No new code reads `process.env` for priority-related config.
- [ ] No new files written outside the existing data dir. Backfill writes go to the same `tasks.json`.

## Supply chain

- [ ] No new runtime dependencies added (`package.json` `dependencies` remains empty).
- [ ] No new dev dependencies added unless a separate task explicitly justifies one.
- [ ] CI continues to run `npm run lint && npm test` on Node 18/20/22 (`.github/workflows/ci.yml`).

## Observability & failure modes

- [ ] User-facing error messages name the valid set explicitly (`low, medium, high`) so users do not have to guess. No stack traces leak on the unhappy path.
- [ ] JSON output (`--json`) never emits a missing or null `priority` — downstream `jq` consumers can rely on the field being present.

## Notes

- All boxes start unchecked; flip to `[x]` once the implementation in `tasks.md` lands and each item has been verified.
- This checklist exercises `/speckit-checklist` for a dimension beyond requirements quality, demonstrating that the same skill can produce custom checklists for security, accessibility, performance, etc.
