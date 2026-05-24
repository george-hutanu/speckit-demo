# Research: Task Priorities

## Decisions

### Priority representation: lowercase string enum

- **Decision**: Use `"low" | "medium" | "high"` as a lowercase string on the Task entity.
- **Rationale**: Human-readable in the on-disk JSON (constitution V — explicit over implicit). One-line mapping to a sort weight inside the comparator. No reverse lookup needed elsewhere.
- **Alternatives considered**:
  - Numeric weights (`1`/`2`/`3`): denser, but opaque when grepping the file; would force every reader to remember the mapping.
  - Symbolic (`P1`/`P2`/`P3`): collides with spec-kit user-story priority labels and feels overloaded.
- **Source**: agent research (no DeerFlow hook fired for this feature).

### Backfill missing priority on read

- **Decision**: Treat missing/null `priority` as `medium` at read time; rewrite the value on the next save. No `taskr migrate` command.
- **Rationale**: Constitution II — adding a one-shot subcommand for a transparent migration violates simplicity. The cost (one extra rewrite on the first mutating call) is invisible to the user.
- **Alternatives considered**:
  - Eager migration on startup: forces a write on read-only operations, surprises users who only invoked `list`.
  - Refuse to read v1 files: breaks every existing install.
- **Source**: agent research.

### Sort order: status → priority → createdAt

- **Decision**: Stable sort by (status, priority, createdAt). Status uses the v1 grouping; priority is high→medium→low; createdAt is ascending.
- **Rationale**: Preserves the v1 grouping users already learned. Inserting priority as a secondary key means a v1-shaped output (without priority sort) becomes a sub-case of the new output when all priorities are medium.
- **Alternatives considered**:
  - Priority-first: mixes pending and done items visually; users complained in the v1 review that grouping was the main reason they liked the list view.
  - Insertion order only: loses the priority signal at the rendering layer.
- **Source**: agent research + v1 feedback in constitution memory.

### CLI parsing

- **Decision**: Hand-roll `--priority` parsing in `commands/add.js` to match the existing flag style (no `commander`, no `yargs`).
- **Rationale**: Constitution IV — zero runtime deps. The existing CLI already parses `--json` by hand; adding one more flag is ≤10 lines.
- **Source**: existing code review.

## Open questions

None. Spec clarifications resolved all NEEDS CLARIFICATION markers.
