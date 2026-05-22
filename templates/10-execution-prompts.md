# 10 - Execution Prompts For AI

> **Objective**: ready-to-use prompts for any AI tool, such as Claude, ChatGPT, Cursor, or Copilot, during each development phase. Each prompt includes placeholders so you can adjust context.

---

## How To Use This File

Each prompt has three blocks:
- **Context to paste**: which project files to paste before the prompt.
- **Prompt**: the instruction for the AI.
- **Acceptance criteria**: how to know the answer is good.

Tip: save files like `01-market-research.md` and `04-mvp-objective.md` locally, then paste the relevant content at the beginning of the AI conversation before using a prompt. Rich context produces better answers.

---

## Prompts By Cycle

---

### Cycle 0 - Technical Setup

#### Prompt 0.1 - Structure The Repository

**Context to paste**: `06-architecture-stack.md`

**Prompt**:

```text
Acting as a senior engineer, create the initial folder structure for this project based on the architecture pasted above.

I want:
1. Complete folder tree, top-level plus 1-2 levels.
2. Configuration files that should exist, such as package.json, tsconfig, .eslintrc, .prettierrc, .gitignore, README, and .env.example.
3. Initial content for each config file using stable current versions.
4. Commands to run the project locally for the first time.

Confirmed stack: [paste the stack table from file 06]

Do not invent dependencies. Include only what is truly needed to start. Boring tech beats hype tech.
```

**Acceptance criteria**:
- Structure fits the selected architecture.
- Commands run without errors.
- No unnecessary dependencies.

---

#### Prompt 0.2 - Configure CI/CD

**Context**: `06-architecture-stack.md` plus provider name, such as GitHub Actions or GitLab CI.

**Prompt**:

```text
Create a minimal CI workflow for this project:
- Trigger: push and pull_request on any branch.
- Jobs:
  1. Lint.
  2. Type check, if TypeScript.
  3. Test, even with one placeholder test.
  4. Build.

Stack: [language + framework]
Provider: GitHub Actions

Generate the full .github/workflows/ci.yml file with comments explaining each block. Use the latest stable official actions.
```

**Acceptance criteria**:
- Valid YAML syntax.
- Runs the correct commands for the stack.
- Uses dependency cache for npm, yarn, pnpm, or the relevant package manager.

---

### Cycle 1 - Authentication And Base Structure

#### Prompt 1.1 - Implement Authentication Flow

**Context**: `05-requirements.md`, auth section; `06-architecture-stack.md`, chosen auth; `07-user-flow.md`, login/signup screens.

**Prompt**:

```text
Implement the complete authentication flow based on the requirements and screens pasted above.

Cover:
1. Signup screen, email + password + confirm password + terms.
2. Login screen, email + password + forgot password.
3. Password recovery by email.
4. Logout.
5. Protected authenticated routes.
6. Persistent session.

Auth solution to use: [Supabase Auth / Clerk / Auth0 / etc.]
Frontend: [framework]
Backend: [framework]

For each generated file, show the relative path and complete content. Include friendly error handling, with clear user-facing messages and no exposed technical error.

Do not forget:
- Loading states.
- Email/password validation on client and server.
- Generic login error messages, without revealing whether the email exists.
- Basic rate limiting, if the selected auth solution does not provide it.
```

**Acceptance criteria**:
- Covers all 6 items.
- Error messages are human, not technical.
- Has client and server validation.
- Ready to test locally.

---

#### Prompt 1.2 - Authenticated Base Layout

**Context**: `07-user-flow.md`, recurring components section.

**Prompt**:

```text
Create the base layout for authenticated pages:
- Header with logo linking to internal home, and avatar with dropdown: Profile, Settings, Log out.
- Sidebar with main navigation items: [list items], plus collapse button.
- Central content area.
- Optional footer with version and support link.

Framework: [framework + UI library]

I want:
1. Layout component that receives children.
2. Sidebar open/closed state persisted in localStorage.
3. Responsive behavior: on mobile, sidebar becomes drawer.
4. Accessible behavior: visible focus, ARIA labels, keyboard navigation.

Mobile state: sidebar closed by default. Desktop state: open by default.
```

**Acceptance criteria**:
- Layout renders on desktop and mobile.
- Sidebar state persists.
- Basic accessibility works.

---

### Cycle 2+ - Core Features

#### Prompt 2.1 - Implement Core Feature

**Context**: `04-mvp-objective.md` + `05-requirements.md`, only the feature section + `07-user-flow.md`, related journey + `06-architecture-stack.md`.

**Prompt**:

```text
Implement the MVP feature [FEATURE NAME] according to:
- Requirements: [paste FR-XXX to FR-YYY]
- User journey: [paste journey from file 07]
- Stack: [paste stack table]

I want a complete implementation:
1. Database schema, either SQL migration or ORM definition.
2. API endpoints, with validation, error handling, and correct status codes.
3. Frontend components, with states: empty, loading, with data, error.
4. Basic tests, at least the happy path for each endpoint and component.

Important rules:
- User-facing error messages must be clear.
- Validate on client and server.
- Do not expose sensitive internal IDs in URLs. Use slug or public UUID.
- Loading state visible in under 100ms, using skeleton or spinner.
- Empty state with a clear CTA.

For each file, show the relative path and complete content. Estimate total implementation time.
```

**Acceptance criteria**:
- Covers DB, API, frontend, and tests.
- UI states are implemented.
- Errors are handled clearly.

---

### Final Cycle - Polish And Launch

#### Prompt N.1 - Pre-Launch UX Review

**Context**: `07-user-flow.md`, journeys section, plus product description.

**Prompt**:

```text
I will launch the MVP in [X days]. Acting as a critical product designer, review the UX based on the journeys pasted above.

I want you to point out:
1. Where friction is still high, such as too many steps, confusing decisions, or long forms.
2. Empty states that are not useful enough.
3. Error messages that are too technical.
4. Missing feedback after actions.
5. Inconsistencies across screens, such as different button names for the same action.
6. Items that look like "luxury" and can be cut without hurting the MVP.

For each problem, suggest the simplest correction possible. Prioritize highest return for lowest effort.
```

**Acceptance criteria**:
- The list is specific, not generic.
- Includes a suggestion for each problem.
- Prioritizes return versus effort.

---

## General Prompts Useful In Any Phase

---

### Prompt G.1 - Debug An Error

**Prompt**:

```text
I am stuck on this error. Help me debug it.

Error:
[PASTE ERROR MESSAGE AND STACK TRACE]

Relevant code:
[PASTE SNIPPET]

What I already tried:
1. [What you did]
2. [What you did]

Expected behavior: [what should happen]
Current behavior: [what is happening]

Please:
1. Diagnose the most likely cause in 1-2 sentences.
2. Explain why, without being superficial.
3. Show the exact fix with corrected code.
4. Tell me how to prevent this type of error in the future.
```

**Acceptance criteria**:
- Diagnosis comes before solution.
- Fix works when pasted.
- Includes a future prevention note.

---

### Prompt G.2 - Code Review

**Prompt**:

```text
Review this code as a senior engineer:

[PASTE CODE]

Evaluate across four axes:
1. Readability: would someone new understand it in 30 seconds?
2. Correctness: are there bugs or untreated edge cases?
3. Performance: are there avoidable inefficiencies?
4. Security: are there vulnerabilities such as SQL injection, XSS, data leak, or authorization issues?

For each problem:
- Severity: critical / medium / low.
- Short explanation.
- Fix suggestion with code.

Do not invent problems just to fill the review. If the code is good, say so.
```

**Acceptance criteria**:
- Covers all four axes.
- Does not invent problems.
- Suggestions are actionable.

---

### Prompt G.3 - Document A Function

**Prompt**:

```text
Document this function using [JSDoc / Python docstring / TSDoc]:

[PASTE FUNCTION]

The documentation must include:
- 1-2 line description explaining what and why, not implementation details.
- Parameters with type and description.
- Return value with type and description.
- Errors it can throw and under which condition.
- 1-2 short usage examples.

Return the function with the documentation above it, without changing the code.
```

**Acceptance criteria**:
- Does not change the code.
- Includes usage example.
- Explains why, not only what.

---

### Prompt G.4 - Generate Tests

**Prompt**:

```text
Generate tests for this function or component:

[PASTE CODE]

Testing framework: [Jest / Vitest / Pytest / etc.]

Cover:
1. Happy path, valid input produces expected output.
2. Edge cases, such as empty input, null, and extreme values.
3. Expected errors, invalid input throws or returns the correct error.
4. If it is a component: empty, loading, with data, and error states.

Use descriptive names: `should [expected behavior] when [condition]`.

Do not test internal implementation. Test observable behavior.
```

**Acceptance criteria**:
- Covers all four items.
- Names are clear.
- Tests behavior, not implementation.

---

### Prompt G.5 - Refactor Code

**Prompt**:

```text
Refactor this code while preserving behavior exactly:

[PASTE CODE]

Refactoring goals, in priority order:
1. Readability: someone new should understand it in under 30 seconds.
2. Maintainability: easy to change when requirements change.
3. Performance: only where there is a real, measurable gain.

Do not introduce bugs. Do not change the public interface. Do not add libraries without justification.

Show:
1. Complete refactored code.
2. What changed and why, in short bullets.
3. Risks of the change, meaning what could go wrong.
```

**Acceptance criteria**:
- Behavior is preserved.
- Each change has a reason.
- Risks are stated.

---

### Prompt G.6 - Choose Between Technical Options

**Prompt**:

```text
I am deciding between [OPTION A] and [OPTION B] for [PROBLEM / USE CASE].

Context:
- Current stack: [summarize]
- Project stage: [MVP / scale / mature]
- Constraints: [time / budget / team]
- Success metric for the decision: [what must be true for the decision to be good]

Acting as a pragmatic senior engineer, help me decide:

1. Which criteria matter for this decision?
2. How does each option perform against each criterion?
3. Which one would you recommend for this case and why?
4. In which scenario would the other option be better?
5. What will I only discover after choosing one and using it for 3 months?
```

**Acceptance criteria**:
- Clear recommendation.
- Considers alternative scenarios.
- Anticipates surprises.

---

## Prompts For Non-Code Content

---

### Prompt M.1 - Landing Page Copy

**Context**: `03-pain-persona.md` + `04-mvp-objective.md`

**Prompt**:

```text
Write the main landing page copy for this product based on the ICP and MVP pasted above.

Structure:
1. Headline, 8-12 words, focused on transformation, not feature.
2. Subheadline, 15-25 words, explaining how in plain language.
3. Primary CTA, 2-4 words, specific and not generic.
4. Three main benefits, each with title and 1-2 lines.
5. "How it works" block in 3 steps.
6. Social proof, using placeholder if there are no customers yet.
7. FAQ with 5 questions this ICP would actually ask.

Tone: [direct / warm / technical / playful / serious]
Language: [English / Portuguese / both]

Use the phrases from file 03, section "Phrases This Person Would Say", as language input.
```

---

### Prompt M.2 - Launch Post

**Prompt**:

```text
Write the launch post for this product for [Twitter/X / LinkedIn / Instagram].

Product context: [paste summary from 04-mvp-objective.md]
ICP: [paste summary from 03-pain-persona.md]

I want 3 versions:
1. Story version: starts with the personal or customer problem that motivated the product.
2. Direct version: goes straight to the value proposition.
3. Curiosity version: opens with a question or statistic that catches attention.

Each version: 200-280 characters, or up to 3 short paragraphs for LinkedIn.
Tone: [define]
```

---

## Principles For Using These Prompts

1. **Paste context before the prompt**. Without context, AI guesses. With context, it performs better.
2. **Do not accept the first answer without review**. AI-generated code can contain bugs. Always run and test it.
3. **Iterate**. The first answer is a starting point. Use 1-2 follow-ups to refine.
4. **Keep a history of prompts that worked**. Save prompt variants that solved problems well.
5. **Do not use AI to decide**. Use AI to accelerate execution of a decision already made. The decision is yours.

---

## Keep This File Updated

As you use these prompts and discover variations that work better for your project, update this file. It is a living document.
