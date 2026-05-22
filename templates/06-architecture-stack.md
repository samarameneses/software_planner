# 06 - Architecture And Stack

> **Objective**: document technical choices with rationale. Every decision here can be challenged, but only with an argument. "Because it is trendy" is not an argument.

---

## Stack Summary

| Layer | Choice | Alternative | Why this |
|---|---|---|---|
| Frontend | | | |
| Backend | | | |
| Main database | | | |
| Cache, if applicable | | | |
| Auth | | | |
| Hosting | | | |
| CI/CD | | | |
| Monitoring | | | |
| Transactional email | | | |
| Analytics | | | |
| Payments, if applicable | | | |

---

## Detailed Decisions

### Frontend

**Choice**: [example: React + Vite + Tailwind CSS]

**Why**:
-
-
-

**Alternatives considered**:
- [Option B] - rejected because [reason]
- [Option C] - rejected because [reason]

**If you do not like this**, consider: [reasonable alternative]

---

### Backend

**Choice**: [example: Node.js + Fastify + TypeScript]

**Why**:
-
-

**Alternatives considered**:
-
-

**If you do not like this**, consider:

---

### Database

**Choice**: [example: PostgreSQL hosted on Supabase]

**Why**:
-
-

**Initial high-level modeling**:
- Main tables: [users, ..., ..., ...]
- Critical relationships:
- Points of attention: [example: "events table will grow fast, plan indexes"]

**If you do not like this**, consider:

---

### Authentication

**Choice**: [example: Supabase Auth / Clerk / Auth0 / NextAuth / custom]

**Why**:
-
-

**Known trade-off**: [example: vendor lock-in vs implementation speed]

---

### Hosting And Infrastructure

**Option 1 - Start Cheap And Fast**:
- Frontend:
- Backend:
- DB:
- Estimated cost:

**Option 2 - Scale Later**:
- Frontend:
- Backend:
- DB:
- Estimated cost:
- Migration trigger: [example: "after X active users"]

---

### External Integrations

| Service | Purpose | Chosen provider | Backup |
|---|---|---|---|
| Transactional email | | | |
| Payments | | | |
| Analytics | | | |
| Storage files | | | |
| Push notifications | | | |

---

## High-Level Architecture

### Chosen Pattern

- [ ] Modular monolith: one deploy, clearly separated internal modules.
- [ ] Traditional monolith: one deploy, everything together.
- [ ] Serverless: isolated functions such as AWS Lambda or Vercel Functions.
- [ ] Microservices: multiple independent deploys.

**Why this**:
-

**When it would be time to change**:
- [example: "Move from monolith to microservices only when the team passes 8 developers or when one part of the system needs to scale far beyond the rest."]

---

### Text Diagram

```text
+---------------------------------+
|          Browser / App          |
|            Frontend             |
+---------------+-----------------+
                |
              HTTPS
                |
                v
+---------------------------------+
|           API Backend           |
|  +-----------+  +-------------+ |
|  |   Auth    |  |  Business   | |
|  |  Service  |  |   Logic     | |
|  +-----------+  +-------------+ |
+-------+-----------------+-------+
        |                 |
        v                 v
+---------------+   +-------------+
|      DB       |   |    Cache    |
|   Postgres    |   |    Redis    |
+---------------+   +-------------+
```

[Adjust the ASCII diagram to reflect the actual selected architecture.]

---

## Additional Decisions

### Version Control

- **Git host**: [GitHub / GitLab / Bitbucket]
- **Branch strategy**: [trunk-based / GitHub Flow / git-flow]
- **Commit convention**: [Conventional Commits / free-form / other]

### Code Style

- **Linter**:
- **Formatter**:
- **Type system, if applicable**:

### Testing

- **Unit test framework**:
- **E2E test framework**:
- **Minimum target coverage**: [%]

### CI/CD

- **Provider**: [GitHub Actions / GitLab CI / other]
- **Basic pipeline**: lint -> test -> build -> deploy

---

## Security Considerations

### What Is Protected

-
-

### What Is Not Protected In The MVP And Why

- [example: "Advanced WAF, overkill for the current stage, phase 2"]
-

### Sensitive Data Collected

| Data | Why it is needed | How it is protected | GDPR/LGPD lawful basis |
|---|---|---|---|
| | | | |

---

## Estimated Monthly Cost MVP

| Item | Cost |
|---|---|
| Frontend hosting | |
| Backend hosting | |
| Database | |
| Auth | |
| Transactional email | |
| Domain + SSL | |
| Monitoring | |
| **Estimated total** | |

> Start with the cheapest viable plan. Cost optimization comes after there are users, not before.

---

## What To Migrate Or Refactor When The Product Grows

Notes for the future. Things we already know may need to change after passing X users:

1. **[Item]** - Migration trigger:
2. **[Item]** - Migration trigger:
3. **[Item]** - Migration trigger:

> Principle: boring, established stack beats hype stack. Boring tech wins for MVPs.
