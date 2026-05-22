# 08 - Roadmap In Cycles

> **Objective**: organize all work into 1-2 week cycles with incremental deliveries that always result in something working. No big bang. No "I will build for 3 months before anyone uses it."

---

## Roadmap Principles

- **Each cycle delivers something testable**, even if rough.
- **Short cycles**: 1-2 weeks maximum. Longer cycles drift.
- **Vertical focus, not horizontal**: better to have one end-to-end feature working than five half-built features.
- **Clear definition of done**: before the cycle starts, write what counts as finished.
- **Listed risk**: state what can go wrong and how to mitigate it.

---

## Roadmap Summary

| Cycle | Name | Duration | Status |
|---|---|---|---|
| 0 | Technical setup | [X days] | Not started |
| 1 | Foundation, auth and structure | [X days] | Not started |
| 2 | [Core feature 1] | [X days] | Not started |
| 3 | [Core feature 2] | [X days] | Not started |
| 4 | [Core feature 3] | [X days] | Not started |
| N | Polish and beta launch | [X days] | Not started |

**Estimated total MVP duration**: [X weeks]

---

## Cycle 0 - Technical Setup

**Estimated duration**: [2-5 days]

**Objective**: configure the full environment and deploy a working hello-world to production.

**Deliverables**:
- [ ] Repository created on GitHub/GitLab with initial README.
- [ ] Basic folder structure according to the defined architecture.
- [ ] Linter and formatter configured.
- [ ] Tests running, even with one example test.
- [ ] Basic CI/CD with lint and test on push.
- [ ] Frontend deployed to a public URL.
- [ ] Backend deployed and responding through a health check.
- [ ] Database created and connected.
- [ ] Environment variables organized with `.env.example`.
- [ ] Domain and SSL configured if a domain already exists.

**Definition of Done**:
- Anyone on the team can clone the repo and run it locally in under 15 minutes.
- Push to main triggers automatic deploy.
- Public URL responds.

**Risks**:
- Setup takes longer than expected. Mitigation: use Vercel, Railway, Render, or similar tools that reduce infrastructure overhead.
- Domain and SSL configuration blocks progress. Mitigation: start with the provider's default domain.

---

## Cycle 1 - Foundation, Auth And Base Structure

**Estimated duration**: [5-7 days]

**Objective**: user can create an account, log in, and see an empty authenticated screen.

**Deliverables**:
- [ ] Working signup screen.
- [ ] Working login screen.
- [ ] Password recovery through email.
- [ ] Persistent session.
- [ ] Protected screen accessible only after login.
- [ ] Minimal profile screen, showing data and allowing name edit.
- [ ] Working logout.
- [ ] Transactional email integrated for signup and recovery.
- [ ] Base layout with header, sidebar or menu, and content area.

**Definition of Done**:
- Full flow signup -> login -> dashboard -> logout works end to end.
- Password recovery works with a real email.
- No known 500 error exists on any of the screens.

**Risks**:
- Auth bugs are hard to debug. Mitigation: use a ready-made solution such as Supabase Auth, Clerk, or Auth0.
- Transactional email lands in spam. Mitigation: configure SPF, DKIM, and DMARC from the beginning.

---

## Cycle 2 - [Core Feature 1, The Most Critical MVP Feature]

**Estimated duration**: [7-10 days]

**Objective**: user can execute the product's main action for the first time.

**Deliverables**:
- [ ] [Specific functionality 1]
- [ ] [Specific functionality 2]
- [ ] [Specific functionality 3]
- [ ] Empty, loading, and error states implemented.
- [ ] Basic tests, at least for the happy path.

**Definition of Done**:
- A test user can complete [main action] without help.
- The action works on desktop and mobile.
- Errors do not break the screen.

**Risks**:
- [Feature-specific risk]
- [Another risk]

---

## Cycle 3 - [Core Feature 2]

**Estimated duration**: [X days]

**Objective**:

**Deliverables**:
- [ ]
- [ ]
- [ ]

**Definition of Done**:
-
-

**Risks**:
-

---

## Cycle 4 - [Core Feature 3 / 4]

[same structure]

---

## Cycle N - Polish And Beta Launch

**Estimated duration**: [5-7 days]

**Objective**: make the product ready to be used by real humans, not only the developer.

**Deliverables**:
- [ ] UX review on all main screens, including empty states, messages, and feedback.
- [ ] Fixes for known bugs.
- [ ] Privacy policy and terms of use published.
- [ ] Contact or support page working.
- [ ] Basic analytics installed, such as PostHog, Plausible, or GA4.
- [ ] Error monitoring installed, such as Sentry.
- [ ] Minimum onboarding, even if it is only a welcome message.
- [ ] End-to-end test with 3-5 people from the ICP.
- [ ] List of the first 10 users to invite.
- [ ] Launch communication plan, even if minimal.

**Definition of Done**:
- At least 3 external people used the product without help and completed the main action.
- Critical bugs are at zero.
- Analytics is collecting expected events.
- Ready for public sharing.

**Risks**:
- Infinite polish delays launch. Mitigation: set a firm deadline.
- Critical production bug appears. Mitigation: have rollback tested.

---

## Post-MVP Medium-Term Vision

These cycles are not part of the MVP, but they document direction.

### Cycle MVP+1 - [Name]

**When**: after validating minimum MVP retention.
**What enters**: [features from the Important column in file 04]
**Objective**:

### Cycle MVP+2 - [Name]

**When**:
**What enters**:
**Objective**:

### Cycle MVP+3 - [Name]

**When**:
**What enters**:
**Objective**:

---

## Cross-Cycle Risk Management

Risks that are not tied to one specific cycle but deserve attention throughout:

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| Bad estimates and major delay | High | Medium | Re-estimate at the end of each cycle and adjust |
| Critical production bug | Medium | High | Monitoring plus tested rollback |
| Solo developer burnout | Medium | High | Short cycles, no systematic weekend work |
| Pivot required mid-way | Low | High | Keep MVP narrow so it is easier to change |
| Costly vendor lock-in | Low | Medium | Document critical dependencies and migration plan |

---

## Suggested Cadence

- **Daily, 5 minutes** if there is a team: yesterday, today, blockers.
- **End of each cycle**: review what shipped, short retrospective, next-cycle planning.
- **Every 3-4 cycles**: step back and check whether the original roadmap, ICP, and market assumptions still make sense.

---

## Decision Checkpoints

- [ ] **After Cycle 0**: is the technical setup sustainable, or did a choice already show problems?
- [ ] **After Cycle 1**: is the auth skeleton solid?
- [ ] **After Cycle 2**: does the first feature resonate with the ICP in informal tests?
- [ ] **After polish cycle**: is this really an MVP or just a nice demo?
- [ ] **30 days after launch**: was the MVP success metric reached? If not, why?

---

## Immediate Next Steps

- [ ] Import this roadmap into Plane using `09-plane-import.md`.
- [ ] Block time on the calendar for the first 3 cycles.
- [ ] Share with 1-2 team members, if any, to calibrate estimates.
- [ ] Start Cycle 0.
