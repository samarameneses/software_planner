---
name: software-planner
description: >
  Plans software end to end from a niche or idea by running 11 sequential agents: Discovery, Market, Competitors, Persona, MVP, Requirements, Architecture, Screen Flow, Roadmap, Plane.so Import, and Execution Prompts. Use whenever the user wants to plan, structure, start, or organize a software project, SaaS, app, or digital product from an idea. Also apply when the user says things like "I want to create a SaaS for X", "how do I start an app for Y", "validate a software idea", "MVP", "software market research", "SaaS competitors", "requirements", "architecture", "development roadmap", "import into Plane", "structure a project in Plane.so", or "from zero to MVP". Delivers 10 modular markdown files ready to inject into AI tools and API payloads ready to import into Plane.so. Do not use for isolated single-phase questions, such as only market research or only "give me 5 features"; use it when the job is to plan the whole project.
---

# Software Planner - End-to-End Agentic Planning System

This skill turns a software idea or niche into a complete planning package through 11 sequential agents. Each agent is a phase with a clear goal, guiding questions, a specific output, and an approval criterion before moving to the next phase.

The final deliverable is 10 modular `.md` files saved in `/mnt/user-data/outputs/project-[niche]/`, ready to:
- Inject into AI tools, with each file self-contained and focused enough for context windows.
- Import into Plane.so through the API, using a dedicated file with ready-made payloads.
- Share with a team, course, or stakeholders as reference documentation.

## Core Principle

Well-planned software does not come from "I'll code and see what happens." It comes from understanding the problem, validating the market, cutting excess, designing before building, and shipping in cycles. This skill enforces that discipline through required phases.

The skill does not skip steps. Even if the user wants to go straight to code, guide them through the full flow because each phase feeds the next. If the user insists on skipping, comply, but state what they are giving up.

## How To Run The Skill

### Operating Mode

This skill runs in guided autonomous mode: the user provides the niche at minimum, and the skill conducts the 11 phases. In each phase, the corresponding agent:

1. Reads its briefing in `SKILL.md`.
2. Researches when needed, especially market and competitors.
3. Produces the phase `.md` file.
4. Shows the user a summary and asks for approval with at most 1-2 short questions.
5. Adjusts if needed, saves the file, then moves to the next phase.

Important: run one phase at a time. Do not try to deliver everything in one response. The user needs to follow the work and adjust it during the process.

### Minimum Required Inputs

Before starting, confirm that you have:
- Central niche or idea, required. Example: "SaaS for jiu-jitsu academy management".
- Target audience, if known. If the user does not know, Agent 4 discovers it.
- Stage: idea, MVP in progress, or existing product that needs replanning.

If the user only says "I want to plan software for X", that is enough. Start.

### Output Structure

Create this structure in `/mnt/user-data/outputs/project-[niche-slug]/`:

```text
project-[slug]/
+-- 00-INDEX.md                  Master map and how to use the other files
+-- 01-market-research.md        TAM/SAM/SOM, trends, demand signals
+-- 02-competitors.md            10 main competitors, overview only
+-- 03-pain-persona.md           Pain mapping and detailed ICP
+-- 04-mvp-objective.md          Essential / Important / Future scope
+-- 05-requirements.md           Functional and non-functional requirements
+-- 06-architecture-stack.md     Technical decisions with rationale
+-- 07-user-flow.md              Journeys and textual screen descriptions
+-- 08-roadmap-cycles.md         Incremental delivery cycles
+-- 09-plane-import.md           Plane.so epics, cycles, and issues for the API
+-- 10-execution-prompts.md      Prompts for AI-assisted development
```

Use simple slugify for the niche name: lowercase, no accents, hyphens between words.

## The 11 Sequential Agents

Each agent below is a required phase. Execute them in order. At the end of each phase, save the corresponding file and show the user a 5-8 bullet summary before moving on.

### Agent 1 - Discovery And Idea Validation

Goal: extract clarity about the project before any external research.

Ask the user all questions at once as a numbered list:
1. In one sentence, what problem does this software solve?
2. Who currently suffers from this problem?
3. How do they solve it today: spreadsheet, paper, existing software, or nothing?
4. Why now? What changed in the market or context that justifies this software existing now?
5. Do you have any hard constraints, such as budget, timeline, required technology, or regulation?

If the answer is too vague, run one round of deeper questions. More than that becomes painful.

Output: nothing saved yet. This phase feeds the next phases. Store the answers internally and use them across all following agents.

Advancement criterion: you can complete this sentence without hesitation: "This software helps [WHO] to [DO X] in a [DIFFERENTIATOR] way instead of [STATUS QUO]."

### Agent 2 - Market Research

Goal: size the market and identify real demand signals without going deep into competitors.

Actions:
1. Use web search to find market data. Run 3-5 targeted searches:
   - Global and regional market size, focusing on the user's country when identifiable.
   - Annual growth rate, CAGR, for the segment.
   - Trends from the last 12-24 months.
   - Search volume or interest, such as Google Trends and reports.
   - Investments or funding rounds in startups in the segment as validation signals.
2. Cite sources when relevant.
3. If the market is too niche and direct public data is unavailable, triangulate with adjacent markets and top-down reasoning.

Output: `01-market-research.md`, following `templates/01-market-research.md`.

Show the user 5-7 bullets with the main findings and ask: "Do these findings match what you already knew? Do you want to adjust anything before I move to competitors?"

### Agent 3 - Competitor Analysis Overview

Goal: identify the 10 main direct and indirect competitors without deep analysis. Map the playing field.

Actions:
1. Use web search to find competitors. Useful queries:
   - "[product description] software / SaaS / app"
   - "alternatives to [known player]"
   - "best [category] tools 2026"
   - "[niche] software comparison"
2. For each competitor, capture only the essentials:
   - Name and URL.
   - One-sentence description.
   - Monetization model: freemium, paid, marketplace, and so on.
   - Traction signal if available: customers, funding, market presence.
   - Apparent positioning: premium, cheap, niche, generalist.
3. Include 2-3 indirect competitors, such as spreadsheets, manual processes, or generic tools people use today.
4. Do not invent names. If you cannot find 10 direct competitors, complete the list with indirect competitors and say so explicitly.

Output: `02-competitors.md`, following `templates/02-competitors.md`.

Show the user a summarized table of the 10 and ask: "Which of these were new to you? Was there anyone you expected to see that did not appear?"

### Agent 4 - Pain And Persona ICP

Goal: deepen who the ideal user is and what the real pain is, not just the founder's imagined pain.

Actions:
1. Combine Agent 1 answers with competitor insights. Agent 3 shows who competitors sell to.
2. Build one detailed primary ICP and, when useful, one secondary ICP. Each ICP includes:
   - Demographics or firmographics.
   - Context: this person's day-to-day.
   - Three specific pains, ordered by intensity.
   - What they already tried.
   - Trigger that would make them seek a solution now.
   - Where they spend attention: Instagram, LinkedIn, communities, events.
3. Use Jobs To Be Done: "When [context], I want [job], so I can [outcome]."
4. List 5-8 real pains by priority, separating declared pain from latent pain.

Output: `03-pain-persona.md`, following `templates/03-pain-persona.md`.

Show the user a short ICP summary and ask: "Does this ICP make sense? Is it aimed at the right target, or should we adjust?"

### Agent 5 - Objective And MVP

Goal: define minimum viable scope using the Essential / Important / Future method.

Actions:
1. List all features that could exist in the product, a complete 15-25 item brainstorm.
2. Classify each feature into three columns:
   - Essential: without this, the product does not solve the main pain. This is the MVP.
   - Important: improves the product significantly but can wait 2-3 months.
   - Future: nice to have one day, but not now.
3. Define the first version objective in one sentence: "Enable [ICP] to achieve [specific outcome] in [X time/clicks/steps]."
4. Define one clear MVP success metric, such as "10 weekly active users in the first 60 days."

Guiding principle: the MVP must do one thing very well, not many things halfway. If the Essential column has more than 7 items, it is inflated. Cut more.

Output: `04-mvp-objective.md`, following `templates/04-mvp-objective.md`.

Show the one-sentence objective, Essential list, and success metric. Ask: "Does this MVP solve the ICP's main pain? Is anything here a luxury disguised as essential?"

### Agent 6 - Requirements In Plain Language

Goal: translate the MVP into functional and non-functional requirements anyone can understand.

Actions:
1. Functional requirements: write items as "The user can [action]" or "The system allows [behavior]." Each item should be granular enough to become 1-3 Plane issues later.
2. Non-functional requirements: cover the six essentials:
   - Performance, expected response time.
   - Security, authentication, sensitive data, GDPR/LGPD if applicable.
   - Availability, expected uptime.
   - Scalability, concurrent users in the first year.
   - Accessibility, minimum WCAG level and languages.
   - Compatibility, devices, browsers, systems.
3. Explicit business rules: list rules that are not features but govern the system.

Output: `05-requirements.md`, following `templates/05-requirements.md`.

Show the user counts for functional requirements, non-functional requirements, and business rules. Ask: "Is there any critical requirement you expected to see that is missing?"

### Agent 7 - Architecture And Technology Stack

Goal: recommend a stack with rationale, without dogma. The choice depends on the MVP, the user's technical profile, and constraints.

Actions:
1. Before recommending, ask the user at most three short questions:
   - Do you have experience with any specific language or framework? Which one?
   - Will you build alone, with 1-2 developers, or with a larger team?
   - Any hosting constraints, such as own server, a specific cloud, or no preference?
2. Based on the answers, recommend:
   - Frontend: framework and 1-2 sentence rationale.
   - Backend: language, framework, and rationale.
   - Database: SQL or NoSQL, which one, and why.
   - Auth: ready-made solution versus building your own.
   - Hosting: option 1 for cheap starting, option 2 for scale.
   - External integrations: payments, transactional email, analytics, and so on.
3. High-level architecture: monolith vs microservices vs serverless. Justify it.
4. For each decision, give one alternative: "If you do not like this, consider X."

Principle: boring, established stack beats hype stack. Boring tech wins for MVPs.

Output: `06-architecture-stack.md`, following `templates/06-architecture-stack.md`.

Show a stack summary table and ask: "Does any choice here not fit your reality? Do you want to change anything before I continue?"

### Agent 8 - User Flow And Screens Textual

Goal: describe the main journeys and map required screens in text. Do not try to generate visual wireframes.

Actions:
1. List the 3-5 main MVP journeys. Each journey has:
   - Name.
   - Trigger.
   - Numbered steps.
   - Expected outcome.
   - Possible friction points.
2. List all required screens based on the journeys. For each screen:
   - Name.
   - Purpose.
   - Main elements.
   - States: empty, with data, error, loading.
3. Map error flows: wrong password, bad connection, invalid data, expired session, and similar cases.

Output: `07-user-flow.md`, following `templates/07-user-flow.md`.

Show the journey list and number of screens. Ask: "Is any critical journey missing? Do these screens cover the whole MVP?"

### Agent 9 - Roadmap In Cycles

Goal: organize all work into 1-2 week cycles with incremental deliveries that always result in something working.

Actions:
1. Take everything from MVP scope, requirements, and screens, then split it into cycles:
   - Cycle 0: setup, repository, environment, database, hello-world deploy.
   - Cycle 1: foundation, auth, and basic structure.
   - Cycles 2 to N: MVP features, one at a time or in pairs.
   - Final MVP cycle: integrated tests, fixes, beta release.
2. Each cycle must include:
   - Estimated duration.
   - One-sentence objective.
   - Deliverables.
   - Definition of done.
3. Add the three post-MVP cycles based on the Important column from Agent 5.
4. Identify risks by cycle and how to mitigate them.

Output: `08-roadmap-cycles.md`, following `templates/08-roadmap-cycles.md`.

Show a numbered cycle list with duration and ask: "Is this pace sustainable for you?"

### Agent 10 - Plane.so Import

Goal: generate a file with structure ready to import into Plane.so via REST API.

Actions:
1. Read `references/plane-api.md`, which contains the Plane API schema.
2. Map:
   - One Plane Project for the full project.
   - N Modules, one per roadmap cycle.
   - N Cycles as execution sprints.
   - N Issues, one per cycle deliverable. Each issue needs title, description, priority, labels, module_id, cycle_id, and state.
   - Suggested labels: `frontend`, `backend`, `bug`, `feature`, `mvp`, `post-mvp`, `tech-debt`, and so on.
3. Generate two formats in the same file:
   - Format A: API-ready JSON and `curl` payloads with placeholders for `WORKSPACE_SLUG`, `PROJECT_ID`, and `API_KEY`.
   - Format B: CSV issue table for web UI import.
4. Include step-by-step instructions at the top: how to get the API key, which base endpoint to use, and execution order.

Output: `09-plane-import.md`, following `templates/09-plane-import.md`.

Show counts for modules, cycles, and issues. Ask: "Do you also want me to prepare a bash script that executes the whole import?"

### Agent 11 - Execution Prompts For AI

Goal: generate ready-to-use prompts that the user can paste into any AI tool during each development phase.

Actions:
1. For each roadmap cycle, write 2-3 prompts:
   - Implementation prompt with context, task, and acceptance criteria.
   - Code review prompt explaining what to inspect.
   - Test prompt explaining how to test the work.
2. Include general prompts useful at any time:
   - "I am stuck on this error: [error]. Context: [snippet]. Help me debug."
   - "Review this function for readability, performance, and security: [code]."
   - "Document this function using JSDoc/docstring format: [code]."
3. Make the prompts load context from previous files. Tell the user to paste `01-market-research.md`, `04-mvp-objective.md`, and related files when relevant.

Output: `10-execution-prompts.md`, following `templates/10-execution-prompts.md`.

Closing: generate `00-INDEX.md`, a master map of all files with a one-sentence summary of each, and present the complete package to the user.

## Closing

After generating all files:

1. Create `00-INDEX.md` with a table of contents and how to use each file.
2. Use `present_files` to show all files to the user.
3. Say: "Complete package generated. Where do you want to start: setting up the environment, Cycle 0, or importing into Plane?"

## Cross-Cutting Principles

- Do not invent data. If research did not find a number, say "not found" instead of guessing.
- Use plain language. The user may be a beginner. Avoid unexplained jargon.
- Always justify recommendations. Every technical recommendation needs a 1-2 sentence "why".
- One phase at a time. Do not deliver everything in one response.
- Keep approval short. Each phase asks at most 1-2 questions before continuing.
- Cite sources when using web search.
- Mark uncertainty. Use `[VALIDATE]` or `[ASSUMING: ...]` when inferring.

## Templates And References

- `templates/` contains markdown models for the 10 output files.
- `references/plane-api.md` contains the Plane.so API schema with curl examples.

Read the current agent's template before generating the corresponding file. The templates guarantee consistency across different projects.
