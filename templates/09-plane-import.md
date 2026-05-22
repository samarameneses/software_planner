# 09 - Plane.so Import

> **Objective**: provide a structure ready to import into Plane.so. Two formats are included: API REST with ready-made `curl` payloads, and CSV for manual import through the web interface.

---

## Prerequisites

Before running anything:

### 1. Get A Plane API Key

1. Open [https://app.plane.so](https://app.plane.so), or your self-hosted instance.
2. Click your avatar, then **Settings**, then **API Tokens**.
3. Create a token with a descriptive name, such as "Software Planner Import".
4. Copy the token. You will only see it once.

### 2. Identify Your Workspace Slug

- The slug appears in the Plane URL: `app.plane.so/<workspace-slug>/projects/`.
- Save this value as `PLANE_WORKSPACE`.

### 3. Environment Variables, Recommended

Instead of pasting the API key into each command, export it as a variable:

```bash
export PLANE_API_KEY="your_api_key_here"
export PLANE_WORKSPACE="your-workspace-slug"
export PLANE_BASE_URL="https://api.plane.so/api/v1"
# For self-hosted Plane, use your own URL.
```

### 4. Execution Order

Creation has dependencies. Each step generates an ID used by the next one.

```text
1. Create PROJECT       -> save PROJECT_ID
2. Create STATES        -> save STATE_IDs, such as Backlog, Todo, In Progress, Done
3. Create LABELS        -> save LABEL_IDs
4. Create MODULES       -> save MODULE_IDs, one per roadmap cycle
5. Create CYCLES        -> save CYCLE_IDs, execution sprints
6. Create ISSUES        -> link to module_id, cycle_id, state_id, and labels
```

---

## Format A - REST API With Curl

### Step 1: Create The Project

```bash
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "[PROJECT NAME]",
    "identifier": "[IDENT]",
    "description": "[Short project description, 1-2 sentences]",
    "network": 2
  }'
```

Notes:
- `identifier`: 3-5 uppercase letters that prefix all issues, such as `GYM`, `TASK`, or `FIN`.
- `network`: `0` = Secret, `2` = Public inside the workspace.
- The response includes `id`. Save it as `PROJECT_ID`.

```bash
export PROJECT_ID="returned_id_here"
```

---

### Step 2: List Or Create States

Plane creates default states automatically. To list existing states:

```bash
curl -X GET "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/states/" \
  -H "X-API-Key: ${PLANE_API_KEY}"
```

Recommended states:
- `Backlog`, group `backlog`.
- `Todo`, group `unstarted`.
- `In Progress`, group `started`.
- `In Review`, group `started`.
- `Done`, group `completed`.
- `Cancelled`, group `cancelled`.

To create a state:

```bash
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/states/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "In Review",
    "color": "#f59e0b",
    "group": "started"
  }'
```

Save state IDs:

```bash
export STATE_BACKLOG="id_here"
export STATE_TODO="id_here"
export STATE_IN_PROGRESS="id_here"
export STATE_DONE="id_here"
```

---

### Step 3: Create Labels

Suggested labels:

```bash
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/labels/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "frontend",
    "color": "#3b82f6"
  }'
```

Run one command per label:

| Name | Suggested color | Use |
|---|---|---|
| `frontend` | `#3b82f6` | UI/UX issues |
| `backend` | `#10b981` | API and business logic |
| `infra` | `#8b5cf6` | Deploy, CI/CD, hosting |
| `bug` | `#ef4444` | Reported bugs |
| `feature` | `#06b6d4` | New features |
| `mvp` | `#f59e0b` | MVP scope |
| `post-mvp` | `#94a3b8` | Important but post-MVP |
| `tech-debt` | `#a16207` | Technical debt |
| `docs` | `#64748b` | Documentation |
| `urgent` | `#dc2626` | Blocks other work |

Save label IDs:

```bash
export LABEL_FRONTEND="id_here"
export LABEL_BACKEND="id_here"
export LABEL_MVP="id_here"
# ...etc
```

---

### Step 4: Create Modules, One Per Roadmap Cycle

Each cycle from `08-roadmap-cycles.md` becomes a Plane module.

```bash
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/modules/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Cycle 0 - Technical Setup",
    "description": "Environment, repository, and hello-world in production",
    "status": "planned",
    "start_date": "2026-XX-XX",
    "target_date": "2026-XX-XX"
  }'
```

Repeat for each cycle. Save IDs:

```bash
export MODULE_C0="id_here"
export MODULE_C1="id_here"
export MODULE_C2="id_here"
# ...etc
```

---

### Step 5: Create Cycles, Execution Sprints

In Plane, Cycles are time-based iterations. They usually match the roadmap cycles, but they can differ.

Recommended approach: 1 Plane cycle = 1 roadmap cycle.

```bash
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/cycles/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sprint 0 - Setup",
    "description": "Configured environment and hello-world in production",
    "start_date": "2026-XX-XX",
    "end_date": "2026-XX-XX"
  }'
```

Save IDs:

```bash
export CYCLE_S0="id_here"
export CYCLE_S1="id_here"
# ...etc
```

---

### Step 6: Create Issues

Each cycle deliverable becomes an issue. Basic structure:

```bash
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/issues/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "[Issue title]",
    "description_html": "<p>Detailed description in HTML</p>",
    "priority": "medium",
    "state": "'"${STATE_TODO}"'",
    "labels": ["'"${LABEL_FRONTEND}"'", "'"${LABEL_MVP}"'"]
  }'
```

After creating the issue, link it to a module and cycle:

```bash
# Link to module
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/modules/${MODULE_C0}/module-issues/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "issues": ["ISSUE_ID_HERE"]
  }'

# Link to cycle
curl -X POST "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/cycles/${CYCLE_S0}/cycle-issues/" \
  -H "X-API-Key: ${PLANE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "issues": ["ISSUE_ID_HERE"]
  }'
```

Valid values:
- `priority`: `urgent`, `high`, `medium`, `low`, `none`.
- `state`: state ID from Step 2.
- `labels`: array of label IDs from Step 3.

---

## Full Issue List To Create

This section contains all MVP issues organized by cycle.

### Cycle 0 - Technical Setup

#### Issue 1

- **Title**: Create repository and initial structure.
- **Description**: Create GitHub/GitLab repo, configure README, `.gitignore`, license, and folder structure according to `06-architecture-stack.md`.
- **Priority**: high
- **Labels**: infra, mvp
- **Module**: Cycle 0
- **Cycle**: Sprint 0
- **Estimate**: 0.5 day

#### Issue 2

- **Title**: Configure linter and formatter.
- **Description**: ESLint + Prettier, or equivalent for the chosen stack. Add pre-commit hook if useful.
- **Priority**: medium
- **Labels**: infra, mvp
- **Module**: Cycle 0
- **Cycle**: Sprint 0
- **Estimate**: 0.5 day

#### Issue 3

- **Title**: Set up basic CI/CD.
- **Description**: GitHub Actions, or equivalent, running lint and tests on push and pull requests.
- **Priority**: medium
- **Labels**: infra, mvp
- **Module**: Cycle 0
- **Cycle**: Sprint 0
- **Estimate**: 1 day

[Continue with all issues from all cycles.]

### Cycle 1 - Foundation, Auth And Structure

#### Issue X

- **Title**:
- **Description**:
- **Priority**:
- **Labels**:
- **Module**:
- **Cycle**:
- **Estimate**:

---

## Format B - CSV For Web UI Import

If you prefer importing through the Plane UI, save the content below as `issues.csv`:

```csv
Title,Description,Priority,State,Labels,Module,Cycle,Estimate
"Create repository and initial structure","Initial repo setup according to architecture","High","Todo","infra;mvp","Cycle 0","Sprint 0","0.5"
"Configure linter and formatter","ESLint + Prettier + pre-commit if useful","Medium","Todo","infra;mvp","Cycle 0","Sprint 0","0.5"
"Set up basic CI/CD","GitHub Actions: lint + test on push","Medium","Todo","infra;mvp","Cycle 0","Sprint 0","1"
[...rows for each issue...]
```

How to import:
1. In Plane, open the project and go to **Settings**, then **Imports**.
2. Select CSV.
3. Upload the file.
4. Map the columns. Plane usually suggests mappings automatically.
5. Review and confirm.

> CSV import can vary between Plane versions. The API is usually more reliable.

---

## Optional Full Bash Import Script Skeleton

```bash
#!/usr/bin/env bash
set -euo pipefail

export PLANE_API_KEY="${PLANE_API_KEY:?Set PLANE_API_KEY}"
export PLANE_WORKSPACE="${PLANE_WORKSPACE:?Set PLANE_WORKSPACE}"
export PLANE_BASE_URL="${PLANE_BASE_URL:-https://api.plane.so/api/v1}"

plane_post() {
  curl -sf -X POST "$1" \
    -H "X-API-Key: ${PLANE_API_KEY}" \
    -H "Content-Type: application/json" \
    -d "$2"
}

echo "Creating project..."
PROJECT_RESPONSE=$(plane_post \
  "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/" \
  '{"name":"[NAME]","identifier":"[IDENT]","network":2}')
PROJECT_ID=$(echo "$PROJECT_RESPONSE" | jq -r '.id')
echo "Project created: $PROJECT_ID"

declare -A LABELS=(
  ["frontend"]="#3b82f6"
  ["backend"]="#10b981"
  ["mvp"]="#f59e0b"
)

declare -A LABEL_IDS
for name in "${!LABELS[@]}"; do
  color="${LABELS[$name]}"
  resp=$(plane_post \
    "${PLANE_BASE_URL}/workspaces/${PLANE_WORKSPACE}/projects/${PROJECT_ID}/labels/" \
    "{\"name\":\"$name\",\"color\":\"$color\"}")
  LABEL_IDS[$name]=$(echo "$resp" | jq -r '.id')
done

# 3. Create modules.
# 4. Create cycles.
# 5. Create issues from a JSON file.
# 6. Link issues to modules and cycles.

echo "Import complete."
```

This script is a skeleton. For a real project, generate a JSON file with all issues first and iterate over it.

---

## Post-Import Checklist

- [ ] Project appears in the correct workspace.
- [ ] All labels were created.
- [ ] All modules exist with correct names.
- [ ] All cycles have plausible dates.
- [ ] Issues are linked to the correct module and cycle.
- [ ] Priorities and labels are correct on each issue.
- [ ] At least the first 5 Cycle 0 issues are in the "Todo" state.

---

## Troubleshooting

**401 Unauthorized**
- Invalid or expired API key.
- Missing `X-API-Key` header.

**404 Not Found**
- Wrong workspace slug.
- Wrong project ID.
- API endpoint changed. Check [Plane docs](https://docs.plane.so/api-reference/).

**400 Bad Request**
- Invalid JSON. Validate with `jq`.
- Missing required field.
- Invalid enum value in `priority`, `state`, and similar fields.

**Issue created but not visible in module or cycle**
- Linking uses a separate endpoint after issue creation.
- Confirm the `issues` array contains the correct issue ID.

---

## API Quick Reference

| Resource | Method | Endpoint |
|---|---|---|
| Project | POST | `/workspaces/{slug}/projects/` |
| Project | GET | `/workspaces/{slug}/projects/{id}/` |
| Label | POST | `/workspaces/{slug}/projects/{pid}/labels/` |
| State | GET | `/workspaces/{slug}/projects/{pid}/states/` |
| State | POST | `/workspaces/{slug}/projects/{pid}/states/` |
| Module | POST | `/workspaces/{slug}/projects/{pid}/modules/` |
| Cycle | POST | `/workspaces/{slug}/projects/{pid}/cycles/` |
| Issue | POST | `/workspaces/{slug}/projects/{pid}/issues/` |
| Module-Issue link | POST | `/workspaces/{slug}/projects/{pid}/modules/{mid}/module-issues/` |
| Cycle-Issue link | POST | `/workspaces/{slug}/projects/{pid}/cycles/{cid}/cycle-issues/` |

Official documentation: [https://docs.plane.so/api-reference/](https://docs.plane.so/api-reference/)
