#!/usr/bin/env bash
# deerflow-research.sh — Send a research query to a running DeerFlow instance
# and return the final AI response text.
#
# Usage: ./deerflow-research.sh "Your research query here"
# Env:   DEERFLOW_URL (default: http://localhost:2026)
#
# Requires: curl, python3 (for SSE parsing)

set -euo pipefail

DEERFLOW_URL="${DEERFLOW_URL:-http://localhost:2026}"
LANGGRAPH_URL="${DEERFLOW_LANGGRAPH_URL:-${DEERFLOW_URL}/api/langgraph}"

QUERY="$1"

if [ -z "$QUERY" ]; then
  echo "Usage: $0 \"research query\"" >&2
  exit 1
fi

# Health check
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 "${DEERFLOW_URL}/health" 2>/dev/null || echo "000")
if [ "$HTTP_CODE" != "200" ]; then
  echo "ERROR: DeerFlow is not reachable at ${DEERFLOW_URL} (HTTP ${HTTP_CODE})" >&2
  echo "Start DeerFlow with 'make dev' or 'make docker-start' in the DeerFlow directory." >&2
  exit 1
fi

# Step 1: Create a thread
THREAD_RESPONSE=$(curl -s -X POST "${LANGGRAPH_URL}/threads" \
  -H "Content-Type: application/json" \
  -d '{}')

THREAD_ID=$(echo "$THREAD_RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['thread_id'])" 2>/dev/null)

if [ -z "$THREAD_ID" ]; then
  echo "ERROR: Failed to create DeerFlow thread" >&2
  echo "Response: $THREAD_RESPONSE" >&2
  exit 1
fi

echo "DeerFlow thread: ${THREAD_ID}" >&2

# Step 2: Stream the research query (ultra mode — sub-agents enabled for deep research)
SSE_OUTPUT=$(curl -s -N --max-time 600 \
  -X POST "${LANGGRAPH_URL}/threads/${THREAD_ID}/runs/stream" \
  -H "Content-Type: application/json" \
  -d "$(python3 -c "
import json, sys
print(json.dumps({
    'assistant_id': 'lead_agent',
    'input': {
        'messages': [{
            'type': 'human',
            'content': [{'type': 'text', 'text': sys.argv[1]}]
        }]
    },
    'config': {'recursion_limit': 1000},
    'context': {
        'thinking_enabled': True,
        'is_plan_mode': True,
        'subagent_enabled': True,
        'reasoning_effort': 'high',
        'thread_id': sys.argv[2]
    },
    'stream_mode': ['values', 'messages-tuple'],
    'stream_subgraphs': True
}))
" "$QUERY" "$THREAD_ID")" 2>/dev/null)

# Step 3: Parse the SSE stream to extract the final AI response
echo "$SSE_OUTPUT" | python3 -c "
import sys, json

last_values_data = None
for line in sys.stdin:
    line = line.strip()
    if line.startswith('data: '):
        try:
            data = json.loads(line[6:])
            # Look for values events with messages
            if isinstance(data, dict) and 'messages' in data:
                last_values_data = data
        except (json.JSONDecodeError, KeyError):
            pass

if last_values_data and 'messages' in last_values_data:
    # Walk backwards to find the last AI message
    for msg in reversed(last_values_data['messages']):
        if isinstance(msg, dict) and msg.get('type') == 'ai':
            content = msg.get('content', '')
            if isinstance(content, str) and content.strip():
                print(content)
                sys.exit(0)
            elif isinstance(content, list):
                for block in content:
                    if isinstance(block, dict) and block.get('type') == 'text':
                        text = block.get('text', '').strip()
                        if text:
                            print(text)
                            sys.exit(0)

print('ERROR: Could not extract AI response from DeerFlow stream', file=sys.stderr)
sys.exit(1)
"
