---
description: Run deep multi-source research via DeerFlow before planning. Requires a running DeerFlow instance.
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Prerequisites

- A running DeerFlow instance (default: `http://localhost:2026`)
- Set `DEERFLOW_URL` env var if not using the default
- Start DeerFlow with `make dev` or `make docker-start` in the DeerFlow repo

## Outline

1. **Detect feature context**: Run `python3 .specify/scripts/python/setup_plan.py --json` from repo root and parse JSON for FEATURE_SPEC, SPECS_DIR, BRANCH. If this fails, ask the user which feature spec to research.

2. **Load the feature spec**: Read FEATURE_SPEC (`spec.md`) and the constitution (`.specify/memory/constitution.md`).

3. **Extract research topics**: Analyze the spec and identify:
   - Technology decisions that need evaluation (frameworks, libraries, patterns)
   - Unknowns or ambiguities that would benefit from external research
   - Best practices for the domain and constraints mentioned in the spec
   - Competitive/landscape analysis if relevant
   - If user input ($ARGUMENTS) specifies additional research topics, include those

4. **Construct a research prompt**: Build a single comprehensive research prompt that asks DeerFlow to investigate all identified topics. Structure it as:

   ```
   I need deep, multi-source research for a software project. Here is the context:

   ## Project Context
   [Extract from spec: feature name, description, key requirements]

   ## Research Questions
   For each of the following topics, provide:
   - Current best practices and recommendations (with sources)
   - Alternatives considered with pros/cons
   - Concrete recommendation with rationale

   ### Topic 1: [technology/pattern decision]
   [Specific question]

   ### Topic 2: [unknown/ambiguity]
   [Specific question]

   [... additional topics ...]

   ## Output Format
   For each topic, structure your findings as:
   - **Decision**: [recommended choice]
   - **Rationale**: [why, with evidence from sources]
   - **Alternatives considered**: [what else was evaluated and why it was rejected]
   - **Sources**: [URLs or references consulted]
   - **Risks/Caveats**: [anything to watch out for]
   ```

5. **Call DeerFlow**: Run the research script:
   ```bash
   .specify/scripts/bash/deerflow-research.sh "<research prompt>"
   ```
   This sends the query to DeerFlow in ultra mode (sub-agents enabled) for deep, multi-angle research.

   **If DeerFlow is not reachable**: Report the error and suggest the user either:
   - Start DeerFlow (`make dev` in the DeerFlow directory)
   - Set `DEERFLOW_URL` if it's running on a different host/port
   - Skip DeerFlow research and proceed with `/speckit.plan` directly

6. **Write deep-research.md**: Save DeerFlow's findings to `SPECS_DIR/deep-research.md` with this structure:

   ```markdown
   # Deep Research: [Feature Name]

   **Source**: DeerFlow deep research agent
   **Date**: [DATE]
   **Spec**: [link to spec.md]

   ## Research Summary

   [Brief overview of what was researched and key findings]

   ## Findings

   [DeerFlow's structured research output, organized by topic]

   ## Implications for Planning

   [Summarize how these findings should influence the technical plan:
   - Technology choices validated or changed
   - Patterns/approaches recommended
   - Risks identified that need mitigation
   - Constraints discovered]
   ```

7. **Report**: Confirm that `deep-research.md` was written and advise the user to proceed with `/speckit.plan`, which will automatically incorporate these findings in Phase 0.

## Key Rules

- Use absolute paths
- Do NOT modify the spec — research findings inform the plan, not the spec
- If DeerFlow returns an error or empty response, report it clearly and do not write an empty file
- The research prompt should be comprehensive but focused — DeerFlow works best with clear, structured queries
- Always include the feature context so DeerFlow has enough background
