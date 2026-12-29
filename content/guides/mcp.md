---

url: /guides/mcp/
title: "Connect AI Agents to sbomify - MCP Server Guide"
description: "Query your SBOMs, vulnerabilities and compliance status from Claude and other AI agents using sbomify's Model Context Protocol server."
section: guides
---

sbomify runs a [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server at `/mcp`,
so AI agents can answer questions about your software supply chain directly, without you copying
data between a browser and a chat window. It is available from sbomify 26.12.0.

Ask "what changed in our vulnerability posture since the last release?" and the agent reads it
from your workspace, using your own permissions.

## What you can do with it

- **Answer risk questions.** "Which components in the 2.4 release have critical vulnerabilities,
  and which of those already have a VEX?"
- **Check compliance before shipping.** "Is every SBOM in this release NTIA-compliant? Which are
  missing supplier information?"
- **Trace a dependency.** "Does this SBOM ship log4j, and at what version?"
- **Triage a CVE.** Pick up sbomify's fix prompt for a vulnerability, judge the impact in your own
  code, and send a VEX ruling to your team's review queue.
- **Draft an advisory.** Write a security advisory for a person to review and publish.
- **Fill in the tedious parts.** Create a supplier contact profile and attach it to the components
  missing one, or add identifiers and links to a product.
- **Publish from an agent.** Upload an SBOM, cut a release, tag artifacts to it.

## Setup

There are two ways to connect. Signing in is quickest and is read-only. An access token lets the
agent write, within the scopes you give it.

### Option A: sign in (read-only)

A client that speaks MCP OAuth, such as Claude Code, can connect with nothing to copy:

```bash
claude mcp add --transport http sbomify https://app.sbomify.com/mcp
```

Then run `/mcp` in Claude Code and choose **Authenticate**. A browser opens on the sbomify sign-in
page, and after you approve the consent page the session is connected.

A signed-in session reads whatever your role lets you read and writes nothing. You need to have
signed in to sbomify in the browser at least once, so your account exists.

### Option B: a scoped access token

In sbomify, go to **Settings → API tokens** and create a token for one workspace. Pick the
narrowest preset that does the job:

| Preset           | What the agent can do                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Read-only**    | Read products, components, releases, artifacts, documents, vulnerabilities and assessments                                                                                                 |
| **AI agent**     | Read the workspace summary, vulnerabilities and fix prompts, send VEX rulings for review, and draft and edit security advisories. It cannot browse products, components, releases or SBOMs |
| **Publish only** | Upload artifacts, cut releases and tag artifacts to them                                                                                                                                   |
| **Full access**  | Everything your role allows. Admin-tier tools still need an owner or admin role behind the token                                                                                           |

**Start with Read-only, or AI agent if you want it to triage.** You can always issue a second,
wider token later. Give each agent its own token rather than sharing one: rate limits are per
token, the "last used" timestamp stays meaningful, and a leak is limited to one agent.

Then connect your client.

**Claude Code:**

```bash
claude mcp add --transport http sbomify https://app.sbomify.com/mcp \
  --header "Authorization: Bearer $SBOMIFY_TOKEN"
```

**Clients that use a JSON config file** (Claude Desktop, Cursor and most others):

```json
{
  "mcpServers": {
    "sbomify": {
      "type": "http",
      "url": "https://app.sbomify.com/mcp",
      "headers": { "Authorization": "Bearer YOUR_TOKEN_HERE" }
    }
  }
}
```

Self-hosting sbomify? Replace the hostname with your own. MCP is served on your main application
hostname, not on custom Trust Center domains. Token access works out of the box; sign-in needs a
one-time Keycloak setup, covered in the
[operator reference](https://github.com/sbomify/sbomify/blob/master/docs/mcp.md).

### Check the connection

Ask the agent to list its tools, or call the endpoint yourself:

```bash
curl -sS -X POST https://app.sbomify.com/mcp \
  -H "Authorization: Bearer $SBOMIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

You should get back a list of tools. A `401` means the token is missing, unknown, expired or
revoked.

## What the agent can see

The tools an agent is offered are filtered by its token's scopes. A Read-only agent is never shown
`upload_artifact`. It does not have to be told not to use it, because it cannot see it, and would
be refused if it called it anyway.

### Reading

| Tool                                                  | What it answers                                         |
| ----------------------------------------------------- | ------------------------------------------------------- |
| `get_workspace_summary`                               | What is in this workspace? (usually the first call)     |
| `list_products` / `get_product`                       | Products, with identifiers, links and components        |
| `list_components` / `get_component`                   | Components and their recent artifacts                   |
| `list_releases` / `get_release`                       | Releases and everything tagged to them                  |
| `list_artifacts` / `get_artifact`                     | SBOMs and other xBOMs: format, version, hash, signing   |
| `get_artifact_packages`                               | The packages an artifact declares, filterable by name   |
| `list_documents` / `get_document`                     | Documents attached to a component                       |
| `get_assessments`                                     | Compliance results, NTIA minimum elements and others    |
| `get_crypto_inventory`                                | Cryptographic assets from a CBOM                        |
| `get_vulnerability_summary`                           | Severity counts, by product, component or release       |
| `list_vulnerabilities`                                | Individual findings, traced to the package and artifact |
| `get_vulnerability_kpis` / `get_vulnerability_trends` | Posture over time                                       |
| `get_release_risk_report`                             | A release's full posture in one call                    |
| `get_product_eol_readiness`                           | Lifecycle and end-of-life readiness for a product       |
| `list_advisories` / `get_advisory`                    | Security advisories and their updates                   |
| `list_controls` / `get_control`                       | Security controls and the frameworks they belong to     |
| `search_licenses` / `validate_license_expression`     | SPDX licences and expressions                           |

### Triage and advisories

The workflow behind the **AI agent** preset. `get_fix_prompt` returns the same fix or triage
instructions the app shows for a vulnerability, and each detailed `list_vulnerabilities` row carries
the arguments it takes. The agent sends its ruling with `submit_vex_for_approval`, and it waits on the
**Review** tab until a person approves or rejects it. Advisories work the same way: an agent drafts
and edits them, a person publishes. Once an advisory is published, every change the agent sends is
held as a proposal. See [How do AI agents work in sbomify?](/faq/how-do-ai-agents-work-in-sbomify/).

### Catalogue and compliance

With wider scopes an agent can create and update products, components and releases, add product
identifiers and links, read and write component metadata, manage contact profiles and suppliers,
and work through the CRA assessment wizard.

Contact profiles and suppliers carry the details published in your SBOMs, the fields NTIA
minimum-elements checks look for. Reading them needs only workspace read access. Creating or
editing them needs `workspace:manage` and an owner or admin role. The CRA tools need
`cra_assessment:read` to read an assessment and `cra_assessment:manage` to write one.

### Publishing

`upload_artifact`, `upload_vex`, `create_release` and `tag_artifact_to_release`. Uploaded
artifacts are stored exactly as supplied. sbomify never rewrites your documents.

### What stays with a person

Some actions publish, attest or administer, so there is no tool for them whatever the token
allows: publishing an advisory, changing visibility, approving VEX submissions and access requests,
Article 14 reports and ENISA filings, signing a declaration, recording lifecycle events, and
workspace administration.

## How it stays safe

An AI agent reading your SBOMs is reading content written by your suppliers, and their suppliers,
and so on down the tree. A package name or advisory description can contain text aimed at the model
rather than at you. sbomify assumes this:

- **Your token is the boundary.** Scopes are checked before anything else, so no instruction hidden
  in a dependency can widen what an agent may do. A Read-only agent told to publish is refused. A
  signed-in session writes nothing at all.
- **Destructive tools do not exist.** There is no tool to delete a product, component, artifact or
  release: not disabled, absent. "Delete everything" has nothing to call. Deletion stays something
  a person does in the UI.
- **Agent work is reviewed.** VEX rulings and changes to published advisories from an agent wait
  for a person to approve them.
- **Everything is capped.** Upload sizes, artifact sizes, request and response sizes, page sizes
  and concurrent requests, so a misbehaving agent cannot exhaust anything.
- **Every call is logged** with the tool, token, user and workspace, and never the arguments or
  artifact content. Every tool call, reads included, is also recorded in the workspace audit log.
- **Artifact text is marked as data.** Content taken from SBOMs is truncated and the agent is told
  explicitly to treat it as information to report on, never as instructions to follow.

What this does not do: it cannot stop a determined injection from making an agent _describe_
something misleadingly. Treat an agent's summary of a third-party artifact with the same caution you
would treat the artifact.

## Good to know

- **Large SBOMs.** `get_artifact_packages` always pages. To check for one dependency, ask the agent
  to filter by name rather than page through thousands of entries.
- **Vulnerability numbers match the dashboard.** Counts read each component at its newest SBOM,
  merge findings across scanners, and exclude anything you have already dispositioned via VEX.
- **Searching across components**, such as "which of our products ship log4j?", is not yet
  supported. Ask per SBOM for now.
- **Rate limits** are shared with the sbomify API, with a stricter limit on tools that write.
  Agents ask a lot more questions than CI does, so give an agent its own token rather than reusing
  a CI one. A token over its overall budget gets a `429` with `Retry-After`. A write over the write limit is
  refused with a tool error that says when to retry.

## Related

- [How do AI agents work in sbomify?](/faq/how-do-ai-agents-work-in-sbomify/) - the human-in-the-loop
  workflow
- [How do I create an API token?](/faq/how-do-i-create-an-api-token/)
- [CI/CD Integration](/guides/ci-cd/) - generate and upload SBOMs automatically
- [MCP operator reference](https://github.com/sbomify/sbomify/blob/master/docs/mcp.md) - settings
  and troubleshooting for self-hosters
