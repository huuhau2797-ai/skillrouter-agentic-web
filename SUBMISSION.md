# Devpost submission — Open Agentic Web Challenge, deadline 11/01/2027 16:00 UTC (23:00 Vietnam)

Submit at https://cognizant-agenticweb.devpost.com/ — register first, then submit project.

**Project name:** SkillRouter

**Tagline:** A front router picks only the skill agents that change the work — and a verifier gates delivery.

**Site URL:** https://huuhau2797-ai.github.io/skillrouter-agentic-web/ (after GitHub Pages is enabled)
**Repo:** https://github.com/huuhau2797-ai/skillrouter-agentic-web

**Description (paste into Devpost):**

SkillRouter is an open agentic website built from a real 24-skill system used daily
for construction estimating in Vietnam, where a wrong number costs real money.
Give it a task: a front router agent selects only the specialist skill agents that
change how the work is done — searcher (documents, regulations, prices), calculator
(quantities, areas, costs), planner, presenter — and a verifier agent always gates
delivery, checking the output against the original task, not against a summary.

Each agent carries a hard rule learned from real failures: the calculator shows its
inputs and marks guessed numbers at the line where they are used; a negative
conclusion ("not found") requires a log of branches tried; an approved plan is
executed fully without mid-plan stop-or-continue gates; uncertainty sits next to the
number it affects. Most agent failures we observed were routing failures — the wrong
skill, or no verification gate — not model failures. SkillRouter publishes that
routing discipline as portable data.

Conformance (MVP Profile 0.3): agent-manifest.json declares the network, front agent,
LLM router metadata and a deny-by-default peer policy; skillrouter.network.json is the
resolved data-only Neuro SAN-style network with instructions and invocation schemas;
links.json is the peer link map; runtime.js validates the network in the browser
(duplicate names, missing front agent, unknown references) and runs the routing trace.
No key is required (deterministic demo engine); optional BYOK with an
OpenAI-compatible router keeps the visitor's key in their own browser, never sent to
a peer site. Any conforming runtime can load the network by URL and run it in the
caller's browser.

**Built with:** HTML, JavaScript modules, JSON, Neuro SAN data model, GitHub Pages.

**Screenshots:** homepage with a routed estimating task showing the agent trace (take after Pages is live).

**Video:** YouTube link, under 2 minutes, Lê narrating (script in VIDEO_SCRIPT.md).

**Optional community tool:** the routing rules themselves are the reusable component —
fork the network JSON and swap in your own skill agents.
