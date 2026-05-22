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
+-- package.json
+-- bin/
|   +-- install.js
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

## Install

Install directly from GitHub with npx:

```bash
npx github:samarameneses/software_planner
```

If you already installed it and want to replace the local copy:

```bash
npx github:samarameneses/software_planner -- --force
```

By default, the installer copies the skill to:

```text
~/.codex/skills/software-planner
```

To install into another skills directory:

```bash
npx github:samarameneses/software_planner -- --target /path/to/skills
```

After installing, restart Codex if it was already open.

## Usage

Example:

```text
Use software-planner to plan a SaaS for jiu-jitsu academy management.
```

## npm

This repository is structured as an npm executable package. If it is published to npm later, users will also be able to run:

```bash
npx software-planner
```

## License

MIT.
