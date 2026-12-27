# SkillRouter — an open agentic website

Give SkillRouter a task. A front **router** agent selects only the specialist skill
agents that change how the work is done — **searcher**, **calculator**, **planner**,
**presenter** — and a **verifier** agent gates delivery, checking the output against
your original task before it reaches you.

Built from a real 24-skill system used daily for construction estimating in Vietnam,
where a wrong number costs real money. The lesson from that system: most agent
failures are routing failures — the wrong skill, or no verification gate — not model
failures. SkillRouter publishes that routing discipline as portable data any
conforming runtime can load.

## Open agentic web conformance (MVP Profile 0.3)

- `agent-manifest.json` — site manifest: network name, front agent, network file,
  LLM router metadata, peer policy (deny-by-default), allowed peers.
- `skillrouter.network.json` — resolved, data-only Neuro SAN-style agent network:
  agents, instructions, invocation schemas, delegation graph.
- `links.json` — peer-network link map (empty: no outbound peers by default).
- `runtime.js` — browser runtime: validates the network (duplicate names, missing
  front agent, unknown references), routes tasks, renders the agent trace.
- `index.html` — interface for humans and agents.

Runs fully in the browser, no key required (deterministic demo engine). Optional
BYOK: visitors may plug in their own OpenAI-compatible router; the key stays in
their browser and is never sent to a peer site.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
node tests/test_runtime.mjs   # 5/5 tests
```

## License

MIT. Entry for the Open Agentic Web Challenge (Cognizant / MIT NANDA / Mozilla Otari / AWS).
