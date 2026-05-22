# 07 - User Flow And Screens

> **Objective**: describe the main MVP journeys and map required screens in text. This does not replace a visual wireframe. It guides a designer or helps a developer generate UI with AI assistance.

---

## Summary

- **Mapped journeys**: [X]
- **Required MVP screens**: [Y]
- **Error / edge-case screens**: [Z]

---

## Main Journeys

### Journey 1 - [Name, example: New User Onboarding]

**Trigger**:
[example: user visits the site for the first time and clicks "Create account"]

**Expected outcome**:
[example: user has an account, minimum profile is complete, and they are inside the dashboard ready to use the product]

**Steps**:
1. User [action].
2. System [response].
3. User [next action].
4. System [next response].
5. [...]

**Possible friction points**:
- [Step X]: [risk, example: form too long]
- [Step Y]: [risk, example: email confirmation takes too long]

**Suggested mitigations**:
-
-

**Estimated total time** from trigger to outcome: [X seconds/minutes]

---

### Journey 2 - [Name, example: Execute The Product's Main Action]

**Trigger**:

**Expected outcome**:

**Steps**:
1.
2.
3.

**Friction points**:
-

**Estimated time**:

---

### Journey 3 - [Name]

[same structure]

### Journey 4 - [Name, if applicable]

[same structure]

### Journey 5 - [Name, if applicable]

[same structure]

---

## Screen Map

Complete list of screens required for the MVP. Use this as an implementation checklist.

### Public Screens, No Login

#### Screen: Landing / Home

- **URL**: `/`
- **Purpose**: present the product and convert visitor into signup.
- **Main elements**:
  - Header with logo plus "Log in" / "Create account" CTA.
  - Hero with headline, subheadline, and primary CTA.
  - [Additional sections: features, social proof, FAQ]
  - Footer.
- **States**:
  - Default.
  - [Other states if applicable]
- **Who accesses it**: unauthenticated visitors.

#### Screen: Signup

- **URL**: `/signup`
- **Purpose**: create a new account.
- **Main elements**:
  - Email field.
  - Password field.
  - Confirm password field.
  - Terms acceptance checkbox.
  - "Create account" button.
  - "Already have an account? Log in" link.
- **States**:
  - Empty initial state.
  - Field validation in real time.
  - Loading while submitting.
  - Error, such as email already used or weak password.
  - Success, redirects to [destination].

#### Screen: Login

- **URL**: `/login`
- **Purpose**: authenticate an existing user.
- **Main elements**:
  - Email field.
  - Password field.
  - "Log in" button.
  - "Forgot password" link.
  - "No account? Sign up" link.
- **States**:
  - Empty.
  - Loading.
  - Error, invalid credentials with generic message.
  - Success, redirects to dashboard.

#### Screen: Recover Password

- **URL**: `/recover-password`
- **Purpose**: send reset email.
- **Main elements**:
  - Email field.
  - "Send link" button.
  - Back to login link.
- **States**:
  - Default.
  - Loading.
  - Success, "If this email exists, we sent a link."

---

### Authenticated Screens, Login Required

#### Screen: Dashboard / Internal Home

- **URL**: `/app` or `/dashboard`
- **Purpose**: entry point after login, showing overview.
- **Main elements**:
  - Sidebar or navigation menu.
  - [Summary widgets / cards]
  - Primary CTA for the product's main action.
- **States**:
  - **Empty**: new user, no data yet. Show useful onboarding or empty state.
  - **With data**: normal view.
  - **Loading**: skeleton or spinner.
  - **Error**: friendly fallback.

#### Screen: [Main Feature Name]

- **URL**:
- **Purpose**:
- **Main elements**:
  -
  -
- **States**:
  - Empty:
  - With data:
  - Loading:
  - Error:

#### Screen: [Second Main Feature]

[same structure]

#### Screen: [Third Main Feature]

[same structure]

#### Screen: Settings / Profile

- **URL**: `/settings` or `/profile`
- **Purpose**: edit account data, preferences, and delete account.
- **Main elements**:
  - Tabs or sections: Profile, Password, Notifications, Account.
  - Save button, sticky or at the end of the form.
  - Danger zone: delete account.
- **States**:
  - Default.
  - Editing, with unsaved changes flag.
  - Loading while saving.
  - Success through toast or feedback.
  - Error, invalid fields.

---

### Error And Edge-Case Screens

#### 404 - Page Not Found

- Friendly message plus CTA to return to dashboard or home.

#### 500 - Server Error

- Clear message that something went wrong.
- "Try again" button.
- Link to contact or support.
- If possible, automatically log the error.

#### Expired Session

- Modal or redirect to login.
- After login, return to the previous location.

#### Offline

- Banner or screen informing offline state.
- Automatic retry when connection returns.

#### Permission Denied 403

- Message explaining the user does not have access.
- CTA to go back or contact admin.

---

## Recurring Components

UI elements that appear across screens. Document them once.

### Header

- Logo, linking to internal home.
- Navigation menu.
- Avatar with dropdown: Profile, Settings, Log out.

### Sidebar, If Applicable

- Main navigation menu.
- Shortcuts.
- Collapse button.

### Footer, If Applicable

- Institutional links.
- Product version.
- System status, optional.

### Toast / Notification

- Success.
- Error.
- Warning.
- Info.

### Confirmation Modal

- Used for destructive actions such as deleting, leaving account, or canceling.
- Title, description, and two buttons: cancel / confirm.

### Empty State

- Illustration or icon.
- Clear message.
- Primary CTA to start.

### Loading State

- Skeleton screens preferred, spinners acceptable.

---

## Error Flow Map

When something goes wrong, the system must respond well.

| Scenario | System response | User message |
|---|---|---|
| Internet connection drops | Detects offline, shows banner | "You are offline. Trying to reconnect..." |
| Wrong password | Backend returns 401 | "Email or password is incorrect." |
| Email already registered | Backend returns 409 | "This email already has an account. Log in." |
| Expired session | 401 plus redirect | "Your session expired. Please log in again." |
| Server unavailable | 5xx | "Something went wrong. We are investigating." |
| Invalid data | 400 | Field-specific message |
| Permission denied | 403 | "You do not have access to this resource." |
| Not found | 404 | "We could not find what you are looking for." |
| Free plan limit reached | 402/custom | "You reached the free plan limit. Upgrade." |

---

## UX Principles For The MVP

- **Empty state is a priority**: a well-made empty screen beats a cluttered full screen.
- **Every destructive action needs confirmation**.
- **Immediate feedback**: each click should produce visual feedback in under 100ms.
- **Human error messages**: never expose stack traces or technical error codes to end users.
- **Think mobile first**: even if the MVP is desktop-only, design for constrained space.

---

## Next Steps

- [ ] Validate flows with 3-5 people from the ICP, on paper or in Figma.
- [ ] Identify the most critical screen and prototype it first.
- [ ] Define component library, such as shadcn/ui, MUI, Tailwind UI, or custom.
- [ ] Define base color palette and typography.
