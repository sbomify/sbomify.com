---
title: "How do I use the workspace audit log in sbomify?"
description: "See who did what in your sbomify workspace: what the audit log records, how owners and admins filter and export it, how long it is kept, and why it cannot be changed."
answer: "Open Settings, then the Audit log tab. It lists what members, the AI agents acting for them and your CI pipelines did in the workspace, newest first. Owners and admins can filter it by action, outcome, actor and date, and export it as CSV or JSON Lines. The workspace owner sets how long events are kept, from 30 to 3650 days, 365 by default. The audit log is available on the Enterprise plan, and always on for self-hosted installs with billing switched off."
tldr: "Every change in a workspace is written to an append-only audit log that nobody can edit, with a hash chain that shows if an entry was tampered with. Owners and admins filter and export it, and the owner decides how long it is kept. Enterprise plan, or any self-hosted install with billing off."
plan: "Enterprise"
weight: 83
keywords: [audit log, sbomify audit log, workspace audit, activity log, audit trail, export audit log, SIEM, JSON Lines, CSV export, log retention, tamper evident, hash chain, Enterprise]
url: /faq/how-do-i-use-the-audit-log/
---

## Where to find it

Open **Settings** and go to the **Audit log** tab. Only owners and admins see it. The audit log is part of the **Enterprise** plan. On self-hosted installs with billing switched off, it is always on.

## What it records

The audit log keeps a record of what people did in the workspace:

- Changes to the workspace, its members and invitations, API tokens, products, components, releases, artifacts and documents, trusted publishers, security advisories and integrations. For an update, it records which fields changed, from what and to what. Secrets and long text, such as an integration's credentials, are recorded by name only
- Signing in and out
- Every tool an AI agent calls over MCP, reads included, since an agent's reads are part of what it did for someone
- Exports of the audit log itself
- Any other request that changes something, including the ones that were refused or failed

Reads in the app and the API are not recorded. Background jobs, such as scheduled scans, are not user activity and are not recorded either.

Each event shows when it happened, who did it, what they did and to what, where it came from (the web app, the API, MCP or CI), and whether it succeeded, failed or was refused. When an AI agent or a CI pipeline acted, the event says so, and names the person the agent acted for.

## Filtering and exporting

Filter the list by **Action**, **Outcome**, **Actor** (an email address) and a **From** and **To** date. To keep a copy, or to send it to your SIEM, click **Export CSV** or **Export JSON**. The JSON export is JSON Lines, one event per line. One export holds up to 100,000 events, so narrow the dates for more.

The same events are available through the API under `/api/v2/audit/`. An owner's or admin's session works, and a scoped token needs `audit_log:read`.

## How long events are kept

Events are kept for 365 days by default. The workspace owner can set any period from 30 to 3650 days under **Retention**, on the same tab. Admins can see the period but not change it, so nobody can shorten the window to erase their own history. Changing it is recorded in the log too.

Older events are deleted automatically once they pass the retention period. Nothing can delete them sooner.

## Why it cannot be changed

The audit log is append-only, and the database enforces it, not only the app. Events cannot be edited, and they cannot be deleted while they are inside the retention period. The database also stamps the time of each event, so it cannot be backdated.

Each workspace's events are linked in a hash chain. If an event is edited or removed, the chain no longer verifies, so tampering shows.

If you self-host and want the log to be tamper-proof as well as tamper-evident, run the app as a database role that does not own the audit tables. See the [self-hosting guide](/self-hosting/#audit-log).

## Further reading

- [How do I invite team members?](/faq/how-do-i-invite-team-members/) - the roles that decide who can read the log
- [How do I create an API token?](/faq/how-do-i-create-an-api-token/) - tokens show up in the log by name
- [How do AI agents work in sbomify?](/faq/how-do-ai-agents-work-in-sbomify/) - what an agent can do, and how its actions are marked
- [Is sbomify free?](/faq/is-sbomify-free/) - what each plan includes
