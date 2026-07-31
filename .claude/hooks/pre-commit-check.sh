#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Claude Code PreToolUse hook — enforce the project's quality gate before any
# `git commit` runs inside a Claude Code session. This turns a written rule
# into an enforced one. The constitution's working agreement says:
#
#   "Lint must pass before commit. The full check is `npm test && npm run lint`."
#
# Wired up in .claude/settings.json under hooks.PreToolUse (matcher: "Bash").
# The harness pipes a JSON event on stdin describing the Bash command about to
# run; we act only on `git commit` and stay out of the way for everything else.
#
# Why this lives here and not in .specify/extensions.yml: spec-kit hooks can
# only dispatch slash-commands for the agent to run, not shell. A real test/
# lint gate needs to *execute* a shell command, which only this layer can do.
#
# >>> ADAPTING THIS TO YOUR PROJECT <<<
# Change ONLY the CHECK_CMD line below to your stack's gate, e.g.:
#   pytest -q && ruff check .        (Python)
#   go test ./... && go vet ./...    (Go)
#   cargo test && cargo clippy       (Rust)
# Everything else here is project-agnostic.
# ---------------------------------------------------------------------------
set -euo pipefail

CHECK_CMD="npm test && npm run lint"   # <-- swap this line for your project

payload="$(cat)"

# Only gate real commits. The substring check is intentionally simple; a false
# positive (e.g. "git commit" inside a message) at worst runs the gate once
# more, which is harmless. Refine with `jq`/`node` parsing if you need it.
case "$payload" in
  *"git commit"*) ;;
  *) exit 0 ;;
esac

# --- Commit-message policy gate ------------------------------------------
# Working agreement: commit messages are a single Conventional Commit line —
# no bodies, no trailers, no tool metadata (Co-Authored-By, "Generated with",
# Claude/Anthropic mentions, robot emoji). The policy lives in a standalone
# node script (quoting a JS program inline in bash is unmaintainable); it
# exits 2 with an actionable message when the commit violates the rule.
if ! node "$(dirname "$0")/commit-msg-policy.js" <<<"$payload" >&2; then
  echo "❌ Commit blocked by message policy: one-line Conventional Commit, no metadata, no tool mentions." >&2
  exit 2
fi

echo "▶ Pre-commit gate: $CHECK_CMD" >&2
if eval "$CHECK_CMD" >&2; then
  exit 0
fi

# Exit code 2 tells Claude Code to BLOCK the tool call and feed stderr back to
# the model so it can fix the failure before retrying the commit.
echo "❌ Pre-commit gate failed: \`$CHECK_CMD\` did not pass. Commit blocked." >&2
exit 2
