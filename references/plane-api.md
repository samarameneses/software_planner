# Plane.so API - Quick Reference

> This file is an internal skill reference. It is not delivered to the user. Use it to consult endpoints, payloads, and Plane.so rules when generating `09-plane-import.md`.
>
> **Official docs**: https://docs.plane.so/api-reference/
> **Last checked**: May 2026. Always validate against official docs before generating production payloads.

---

## Authentication

- Header: `X-API-Key: <token>`
- Token path: Avatar -> **Settings** -> **API Tokens**
- The token is shown only once. Tell the user to save it immediately.
- The token has the scope of the workspace where it was created.

```bash
curl -H "X-API-Key: $PLANE_API_KEY" -H "Content-Type: application/json" ...
```

---

## Base URL

- **Official cloud**: `https://api.plane.so/api/v1`
- **Self-hosted**: `https://<your-domain>/api/v1`

---

## URL Structure

All calls follow this pattern:

```text
{base_url}/workspaces/{workspace_slug}/projects/{project_id}/{resource}/
```

- `workspace_slug`: appears in the app URL, such as `app.plane.so/<slug>/...`.
- `project_id`: UUID returned when the project is created.

---

## Main Endpoints

### Workspaces

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/` |
| Detail | GET | `/workspaces/{slug}/` |

### Projects

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/{slug}/projects/` |
| Create | POST | `/workspaces/{slug}/projects/` |
| Detail | GET | `/workspaces/{slug}/projects/{id}/` |
| Update | PATCH | `/workspaces/{slug}/projects/{id}/` |
| Delete | DELETE | `/workspaces/{slug}/projects/{id}/` |

Create payload:

```json
{
  "name": "Project name",
  "identifier": "PROJ",
  "description": "Short description",
  "network": 2
}
```

`network` values:
- `0`: Secret, invited members only.
- `2`: Public inside the workspace.

`identifier`: 1-12 uppercase characters. Prefixes all issues, such as `PROJ-1`.

Partial response:

```json
{
  "id": "project-uuid",
  "name": "...",
  "identifier": "PROJ",
  "workspace": "workspace-uuid",
  "created_at": "2026-05-22T..."
}
```

Save `id` as `PROJECT_ID`.

---

### States

Default states are created automatically when a project is created.

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/{slug}/projects/{pid}/states/` |
| Create | POST | `/workspaces/{slug}/projects/{pid}/states/` |
| Update | PATCH | `/workspaces/{slug}/projects/{pid}/states/{id}/` |
| Delete | DELETE | `/workspaces/{slug}/projects/{pid}/states/{id}/` |

Create payload:

```json
{
  "name": "In Review",
  "color": "#f59e0b",
  "group": "started",
  "description": "Waiting for code review"
}
```

Valid `group` values:
- `backlog`: ideas and future items, not committed.
- `unstarted`: committed but not started, such as Todo.
- `started`: in progress, such as In Progress or In Review.
- `completed`: done.
- `cancelled`: discarded.

Each project has one default state per group automatically. Multiple states can share the same group.

---

### Labels

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/{slug}/projects/{pid}/labels/` |
| Create | POST | `/workspaces/{slug}/projects/{pid}/labels/` |
| Update | PATCH | `/workspaces/{slug}/projects/{pid}/labels/{id}/` |
| Delete | DELETE | `/workspaces/{slug}/projects/{pid}/labels/{id}/` |

Create payload:

```json
{
  "name": "frontend",
  "color": "#3b82f6",
  "description": "UI issues"
}
```

Save each returned label `id`.

---

### Modules

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/{slug}/projects/{pid}/modules/` |
| Create | POST | `/workspaces/{slug}/projects/{pid}/modules/` |
| Detail | GET | `/workspaces/{slug}/projects/{pid}/modules/{id}/` |
| Update | PATCH | `/workspaces/{slug}/projects/{pid}/modules/{id}/` |
| Delete | DELETE | `/workspaces/{slug}/projects/{pid}/modules/{id}/` |

Create payload:

```json
{
  "name": "Cycle 0 - Technical Setup",
  "description": "Environment and hello-world in production",
  "status": "planned",
  "start_date": "2026-06-01",
  "target_date": "2026-06-07",
  "lead": null,
  "members": []
}
```

Valid `status` values:
- `backlog`
- `planned`
- `in-progress`
- `paused`
- `completed`
- `cancelled`

Dates use `YYYY-MM-DD` format and are optional.

---

### Cycles

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/{slug}/projects/{pid}/cycles/` |
| Create | POST | `/workspaces/{slug}/projects/{pid}/cycles/` |
| Detail | GET | `/workspaces/{slug}/projects/{pid}/cycles/{id}/` |
| Update | PATCH | `/workspaces/{slug}/projects/{pid}/cycles/{id}/` |
| Delete | DELETE | `/workspaces/{slug}/projects/{pid}/cycles/{id}/` |

Create payload:

```json
{
  "name": "Sprint 0",
  "description": "Technical setup",
  "start_date": "2026-06-01",
  "end_date": "2026-06-07",
  "owned_by": null
}
```

Difference between Module and Cycle in Plane:
- Module is a thematic or feature grouping, not time-based.
- Cycle is a time-based sprint or iteration.
- An issue can belong to both at the same time.
- In this skill, use one Module per roadmap cycle and one Cycle per corresponding sprint. In projects where Module does not equal Cycle, use Modules by feature and Cycles by sprint.

---

### Issues

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/{slug}/projects/{pid}/issues/` |
| Create | POST | `/workspaces/{slug}/projects/{pid}/issues/` |
| Detail | GET | `/workspaces/{slug}/projects/{pid}/issues/{id}/` |
| Update | PATCH | `/workspaces/{slug}/projects/{pid}/issues/{id}/` |
| Delete | DELETE | `/workspaces/{slug}/projects/{pid}/issues/{id}/` |

Create payload:

```json
{
  "name": "Configure basic CI/CD",
  "description_html": "<p>GitHub Actions with lint and tests on push</p>",
  "priority": "medium",
  "state": "state-uuid",
  "labels": ["label-uuid-1", "label-uuid-2"],
  "assignees": [],
  "parent": null,
  "estimate_point": null,
  "start_date": null,
  "target_date": "2026-06-07"
}
```

Valid `priority` values:
- `urgent`
- `high`
- `medium`
- `low`
- `none`

Fields:
- `description_html`: accepts HTML such as `<p>`, `<ul>`, `<strong>`, `<code>`, and links.
- `description`: markdown or plain text alternative, but `description_html` is canonical.
- `state`: UUID of a valid state, required.
- `labels`: array of UUIDs, optional.
- `parent`: UUID of another issue for sub-issues, optional.
- `estimate_point`: number or null.

The response includes the created issue `id`. Save it to link to Module and Cycle.

---

### Link Issue To Module

Linking is a separate endpoint. It does not go in the issue creation payload.

```text
POST /workspaces/{slug}/projects/{pid}/modules/{module_id}/module-issues/
```

Payload:

```json
{
  "issues": ["issue-uuid-1", "issue-uuid-2"]
}
```

The endpoint accepts a list, so multiple issues can be linked at once.

---

### Link Issue To Cycle

Same logic, separate endpoint:

```text
POST /workspaces/{slug}/projects/{pid}/cycles/{cycle_id}/cycle-issues/
```

Payload:

```json
{
  "issues": ["issue-uuid-1", "issue-uuid-2"]
}
```

---

### Issue Comments

| Operation | Method | Endpoint |
|---|---|---|
| List | GET | `/workspaces/{slug}/projects/{pid}/issues/{iid}/comments/` |
| Create | POST | `/workspaces/{slug}/projects/{pid}/issues/{iid}/comments/` |

Payload:

```json
{
  "comment_html": "<p>Comment with <strong>formatting</strong></p>"
}
```

---

### Sub-Issues

To create a child issue, pass `parent` in the issue payload:

```json
{
  "name": "Sub-task X",
  "parent": "parent-issue-uuid",
  "state": "state-uuid"
}
```

---

## Known Limitations As Of May 2026

1. **Rate limit**: around 100 requests per minute per API key. For large imports above 50 issues, add `sleep 0.3` between script calls.
2. **Bulk create**: the API does not have a native bulk issue creation endpoint. Each issue requires one POST.
3. **CSV import through UI**: available but inconsistent across versions. Prefer the API when possible.
4. **Attachments**: require a two-step flow, upload file then link to issue. Not covered in the skill MVP.
5. **Webhooks**: available but out of scope. This skill performs one-shot import, not continuous synchronization.

---

## Post-Import Validation

```bash
curl -s -H "X-API-Key: $PLANE_API_KEY" \
  "$PLANE_BASE_URL/workspaces/$PLANE_WORKSPACE/projects/$PROJECT_ID/issues/" \
  | jq '.results | length'

curl -s -H "X-API-Key: $PLANE_API_KEY" \
  "$PLANE_BASE_URL/workspaces/$PLANE_WORKSPACE/projects/$PROJECT_ID/modules/" \
  | jq '.[] | {name, total_issues}'
```

---

## Common Error Codes

| Status | Meaning | Likely cause |
|---|---|---|
| 400 | Bad Request | Malformed JSON, missing required field, invalid enum |
| 401 | Unauthorized | Invalid, expired, or missing API key |
| 403 | Forbidden | API key lacks workspace or project permission |
| 404 | Not Found | Wrong workspace slug or resource ID |
| 429 | Too Many Requests | Rate limit exceeded; wait 60 seconds and resume |
| 500 | Internal Server Error | Plane bug; retry after a few seconds, report if persistent |

---

## Recommended Color Conventions

Label and state colors that work well in light and dark mode:

| Category | Suggested color | Hex |
|---|---|---|
| Frontend | Blue | `#3b82f6` |
| Backend | Green | `#10b981` |
| Infra / DevOps | Purple | `#8b5cf6` |
| Bug | Red | `#ef4444` |
| Feature | Cyan | `#06b6d4` |
| MVP | Amber | `#f59e0b` |
| Post-MVP | Gray | `#94a3b8` |
| Tech debt | Brown | `#a16207` |
| Docs | Blue gray | `#64748b` |
| Urgent | Dark red | `#dc2626` |

---

## Notes For Agent 10

When Agent 10 generates `09-plane-import.md`:

1. Always instruct the user to export environment variables first: `PLANE_API_KEY`, `PLANE_WORKSPACE`, and `PLANE_BASE_URL`.
2. Always generate curl commands that extract `id` from the response and save it in a variable. Use `jq` where useful.
3. Always follow this order: Project -> States -> Labels -> Modules -> Cycles -> Issues -> Linking.
4. Never put a real API key in examples. Use `${PLANE_API_KEY}` or a clear placeholder.
5. Always remember that linking an issue to a module or cycle uses a separate endpoint.
6. Always include CSV as fallback even when API is the main path.
7. Warn about rate limits for large imports above 50 issues.
8. If the user does not have `jq`, suggest a Python alternative or installing `jq`.
