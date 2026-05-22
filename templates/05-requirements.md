# 05 - Requirements

> **Objective**: translate the MVP into requirements anyone can understand, technical or not. Each item here can become 1-3 Plane issues.

---

## Summary

- **Functional requirements FR**: [count]
- **Non-functional requirements NFR**: [count]
- **Business rules BR**: [count]

---

## Functional Requirements FR

Each item describes what the system does. Format: "The user can..." or "The system allows..."

### Authentication And Account

- **FR-001** - The user can create an account with email and password.
- **FR-002** - The user can log in with email and password.
- **FR-003** - The user can recover their password by email.
- **FR-004** - The user can edit basic profile data, such as name and photo.
- **FR-005** - The user can delete their own account.

### [Main Module, Example: Tasks / Clients / Appointments]

- **FR-006** -
- **FR-007** -
- **FR-008** -

### [Module 2]

- **FR-009** -
- **FR-010** -

### [Module 3]

-

### Notifications And Communication

- **FR-XXX** - The system sends a welcome email after signup.
- **FR-XXX** - The system sends [relevant notifications] to the user.

---

## Non-Functional Requirements NFR

Each item describes how the system should behave: quality, not functionality.

### Performance

- **NFR-001** - Average response time for main actions should be under 1 second.
- **NFR-002** - Pages should load in under 3 seconds on 4G.
- **NFR-003** - The system should support [N] concurrent users without degradation.

### Security

- **NFR-004** - Passwords are stored with bcrypt or argon2 hashing.
- **NFR-005** - Client-server communication must use HTTPS.
- **NFR-006** - Session tokens expire after [X hours/days].
- **NFR-007** - Sensitive data [list which] must be encrypted at rest.
- **NFR-008** - Meet GDPR/LGPD requirements: consent, deletion, and data export.

### Availability

- **NFR-009** - Target uptime: 99% in the first year.
- **NFR-010** - Automatic daily backups with 30-day retention.

### Scalability

- **NFR-011** - The architecture can scale vertically up to [X] without major refactor.
- **NFR-012** - The database can be moved to a larger instance without critical downtime.

### Accessibility

- **NFR-013** - Meet WCAG 2.1 AA on main screens.
- **NFR-014** - Support keyboard navigation for all primary actions.
- **NFR-015** - MVP supported languages: [English / Portuguese / both].

### Compatibility

- **NFR-016** - Work in the latest 2 versions of Chrome, Firefox, Safari, and Edge.
- **NFR-017** - Responsive layout: desktop at 1024px and above, tablet at 768-1023px, mobile below 768px.
- **NFR-018** - If applicable, work on iOS [version] and Android [version].

### Observability

- **NFR-019** - Structured logs for all unhandled errors.
- **NFR-020** - Basic usage metrics are collected through analytics.

---

## Business Rules BR

Rules that are not features or technical requirements, but govern system behavior.

- **BR-001** - A task can only be edited or deleted by its creator.
- **BR-002** - The Free plan is limited to [X] items; when reached, show an upgrade prompt.
- **BR-003** - Users inactive for [Y days] receive a re-engagement email.
- **BR-004** - [Other business-specific rules]
-
-

---

## Constraints

Things the system cannot do or that limit technical decisions.

### Legal / Regulatory Constraints

-
-

### Budget / Infrastructure Constraints

- [example: "Hosting must cost less than USD 50/month in the first year"]
-

### Time Constraints

- [example: "MVP in production within 8 weeks from the start of Cycle 0"]
-

---

## Acceptance Criteria By Requirement Example

For the most critical requirements, write clear acceptance criteria. Example:

### FR-002 - Login With Email And Password

**Acceptance scenarios**:
1. User with valid credentials logs in and sees the dashboard.
2. User with correct email and wrong password sees a clear "Email or password is incorrect" message.
3. User with unknown email sees the same message, so the system does not reveal whether the email exists.
4. User attempts login 5 times incorrectly in 10 minutes and receives a temporary 15-minute block.
5. Session expires after X time of inactivity, redirects to login, and shows a clear message.

[Repeat this pattern for the 5-10 most critical MVP requirements.]

---

## Out Of MVP Scope

Reinforcement of what is not in the requirements:

- [example: "Native mobile app"]
- [example: "Integration with [external system]"]
- [example: "Advanced multi-tenancy"]
