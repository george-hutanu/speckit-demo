
## DeerFlow Phase 0 Addendum

If the `before_plan` hook produced a `deep-research.md` file in SPECS_DIR
(written by the DeerFlow research command), treat it as the **primary
input** for Phase 0 research instead of dispatching ad-hoc research
agents. DeerFlow already returns sourced recommendations, alternatives,
and risk assessments from multi-source web research.

Specifically, when `deep-research.md` exists:

1. Read it before any of the Phase 0 steps above.
2. Use its findings to populate `research.md`. For each Decision, copy
   over the Rationale and Alternatives Considered verbatim, and add a
   `Source: DeerFlow deep research` line so the provenance is obvious in
   review.
3. Only spawn additional research agents for topics DeerFlow did **not**
   cover, or to validate findings that conflict with the spec or
   constitution.
4. If DeerFlow findings contradict the spec or constitution, surface the
   conflict in the plan and stop — do not silently pick a side.

If `deep-research.md` is absent, proceed with the standard Phase 0 flow
unchanged.
