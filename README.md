# Software Planner

Software Planner is a Codex skill for planning a software product end to end from a niche or idea.

It runs a sequential planning workflow that covers discovery, market research, competitors, ICP, MVP scope, requirements, architecture, user flows, roadmap, Plane.so import payloads, and execution prompts for AI-assisted development.

## What It Produces

The skill generates a modular planning package:

- `00-INDEX.md`
- `01-market-research.md`
- `02-competitors.md`
- `03-pain-persona.md`
- `04-mvp-objective.md`
- `05-requirements.md`
- `06-architecture-stack.md`
- `07-user-flow.md`
- `08-roadmap-cycles.md`
- `09-plane-import.md`
- `10-execution-prompts.md`

## Repository Structure

```text
.
+-- SKILL.md
+-- README.md
+-- LICENSE
+-- references/
|   +-- plane-api.md
+-- templates/
    +-- 00-INDEX.md
    +-- 01-market-research.md
    +-- 02-competitors.md
    +-- 03-pain-persona.md
    +-- 04-mvp-objective.md
    +-- 05-requirements.md
    +-- 06-architecture-stack.md
    +-- 07-user-flow.md
    +-- 08-roadmap-cycles.md
    +-- 09-plane-import.md
    +-- 10-execution-prompts.md
```

## Usage

Install or copy this folder into your Codex skills directory, then ask Codex to plan a software product from a niche or idea.

Example:

```text
Use software-planner to plan a SaaS for jiu-jitsu academy management.
```

## License

MIT.
