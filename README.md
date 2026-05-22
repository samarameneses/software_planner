# Software Planner Skill

This repository contains a public Codex skill. The skill definition is intentionally visible at the repository root:

```text
SKILL.md
```

Software Planner plans a software product end to end from a niche or idea.

It runs a sequential planning workflow that covers discovery, market research, competitors, ICP, MVP scope, requirements, architecture, user flows, roadmap, Plane.so import payloads, and execution prompts for AI-assisted development.

## Why There Is A `bin/` Folder

The `bin/` folder is only for installation through `npx`.

- `SKILL.md` is the actual skill.
- `templates/` contains the markdown templates the skill uses.
- `references/` contains internal reference material for the skill.
- `bin/install.py` is the small Python installer that copies the skill into `~/.codex/skills/software-planner`.
- `package.json` tells `npx` which installer command to run.

Without `bin/install.py`, people could still clone the repository manually, but they could not install it with a simple `npx` command.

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
|   +-- install.py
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
npx github:samarameneses/skill_software_planner
```

If you already installed it and want to replace the local copy:

```bash
npx github:samarameneses/skill_software_planner -- --force
```

By default, the installer copies the skill to:

```text
~/.codex/skills/software-planner
```

To install into another skills directory:

```bash
npx github:samarameneses/skill_software_planner -- --target /path/to/skills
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
