---
title: "Announcing sbomify v26.12.0: The One That Talks to Your AI Assistant"
description: "sbomify v26.12.0 adds an MCP server so AI assistants can work with your SBOMs, an append-only workspace audit log, sign-in through any OIDC provider, Slack notifications, custom metadata, native Google Cloud Storage and TEA 1.0.0. A few changes need attention on upgrade."
keywords: "sbomify release, MCP server, Model Context Protocol, SBOM AI assistant, audit log, OIDC single sign-on, Slack notifications, TEA 1.0.0, Transparency Exchange API, Vanta, Google Cloud Storage, self-hosted SBOM platform"
author:
  display_name: Viktor Petersson
categories:
  - announcement
tags: [sbom, release, mcp, ai, audit-log, oidc, slack, tea, vanta, self-hosting]
tldr: "sbomify v26.12.0 lets AI assistants such as Claude work with your workspace over the Model Context Protocol, signed in as you and limited to what you are allowed to do. Every change in a workspace now lands in an append-only audit log that PostgreSQL itself protects. You can sign in through Okta, Entra ID, Auth0 or any other OIDC provider, get the VEX queue and new vulnerabilities in Slack, and tag products and components with your own metadata. The Transparency Exchange API moves to 1.0.0, Vanta connects through your own Vanta app, and self-hosters gain a native Google Cloud Storage backend. TEA 0.4.0 clients, Vanta connections and some API tokens need attention on upgrade."
date: 2026-12-02
slug: announcing-sbomify-v26-12-0-the-one-that-talks-to-your-ai-assistant
---

More and more of the questions people ask sbomify start somewhere else: in a chat with an AI assistant, in an editor, in an agent working through a backlog of findings. "Which of our products ship the vulnerable version of this library?" "Draft a VEX statement for this one." Until now, answering meant someone copying data from sbomify into the conversation and back again.

v26.12.0 removes that step. Here is what matters for you.

## sbomify Speaks MCP

sbomify now runs a [Model Context Protocol](https://modelcontextprotocol.io) server at `/mcp`. Point an MCP-capable assistant at it and it can read your products, components, releases, SBOMs and vulnerabilities, and act on them, through the same API the app uses.

- **It is scoped like any other access.** Connect with a personal access token scoped to one workspace and the actions the agent needs, or, from a client that speaks MCP OAuth such as Claude Code, sign in through the browser and approve it on a consent page. The tool list an assistant sees is filtered by what it is allowed to do, and a call outside that is refused.
- **It covers the platform.** Tools span products, components, releases, artifacts, documents, vulnerabilities, assessments, advisories, suppliers, security controls, CRA assessments and licenses, each with a title an assistant can show you before it runs.
- **It fits the agent workflow we already have.** Agents can list findings, ask for a fix prompt for a specific vulnerability and package, and queue VEX decisions for a human to review, exactly as they can over the REST API.
- **Every call is on the record.** Each MCP tool call lands in the new audit log, reads included.

On the hosted platform, the endpoint is `https://app.sbomify.com/mcp`. In Claude Code, that is:

```bash
claude mcp add --transport http sbomify https://app.sbomify.com/mcp
```

Self-hosters need one setup step in Keycloak, covered below.

---

## An Audit Log You Can Trust

Compliance work eventually asks "who changed this, and when?" v26.12.0 answers it with a workspace audit log.

Every change in a workspace writes an entry: who made it, whether a person, an API token or an AI assistant, what they changed, and whether it was allowed. Refused attempts are recorded too. Request bodies and secrets are not. Owners and admins can filter the log and export it as CSV or JSON Lines for their own SIEM or auditor.

The log is append-only, and that is enforced by PostgreSQL rather than by application code. Triggers refuse updates, truncation and any deletion before the retention window ends, and each workspace's entries form a hash chain, so a removed or edited row shows. Owners choose how long entries are kept, from 30 days to ten years, with a year by default. Shortening that window is owner-only, because the nightly purge applies it at once.

The audit log is part of the Enterprise plan, and it is always on for deployments with billing switched off, which covers most self-hosted installs.

---

## Sign In Your Way

sbomify has always signed you in through Keycloak. You can now point it at any OIDC provider instead: Okta, Microsoft Entra ID, Auth0, Authentik, Zitadel or your own. Set the provider's discovery URL and client credentials, and sign-in and sign-out go through it. Leave those settings empty and nothing changes.

---

## Your Security Signal, in Slack

Connect a Slack workspace from Settings, Integrations, and choose where things go: the VEX review queue to the people who triage, new vulnerabilities to the team that owns the product, and a digest for everyone else. Disconnecting revokes sbomify's token in Slack too.

---

## TEA 1.0.0

We are [bullish on the Transparency Exchange API](/2026/03/01/why-were-bullish-on-tea/), and this release moves sbomify to its first stable version. sbomify now serves TEA 1.0.0 on the platform, on your Trust Center's custom domain and on public workspace URLs, with signed page tokens, sorting, flat component releases and per-artifact revisions as the specification defines them. A collection now gets a new version when a document is added or removed, not only when an SBOM changes.

TEA 0.4.0 is gone. Clients built on libtea 26.x discover 1.0.0 by themselves. Clients still on libtea 0.5.x only speak 0.4.0 and need upgrading. Product pages now show TEIs in the `tei://` form that 1.0.0 clients resolve.

---

## Vanta, Connected Properly

The Vanta integration now connects through an application you create in your own Vanta account, with read access only, instead of a shared sbomify app. That keeps the credentials, and the decision to grant them, with you.

It also got smarter about frameworks you already track. If you maintained SOC 2 or ISO 27001 by hand in sbomify and then connect Vanta, the sync links Vanta's controls to yours instead of leaving two unrelated copies. It records the relationship only: nothing in your own catalogue changes status behind your back. On the Trust Center, compliance frameworks are now listed compactly and open one at a time, so a page with three frameworks no longer scrolls for several screens.

---

## Smaller Things Worth Knowing

- **Custom metadata.** Products and components take your own key/value pairs, such as a cost centre, an owning team or an internal system id, in the app and through the API. Only members of your workspace see them.
- **Replace on purpose.** Adding an SBOM or document to a release can say `replace: true` to swap the existing one of the same kind, and the response says what it replaced.
- **Signature and provenance checks match real pipelines.** Legacy cosign bundles, `attest-blob` bundles and multi-line in-toto files now verify, and the status chip reflects the latest run.
- **VEX drift looks at what you ship.** Drift is now computed for each component's newest SBOMs and the SBOMs of live releases, the same set the vulnerability pages show, instead of every SBOM ever uploaded.
- **xBOM.** The app says xBOM where it used to say BOM, for any bill of materials that is not an SBOM, CBOM, HBOM, AI BOM or VEX.
- **API tokens are held to their scopes in more places.** Controls catalogs and CRA assessments now have their own permissions, and the read-only, publish and agent presets no longer include them. If an automation starts getting a 403, give its token the matching scope.
- **A patched scanner.** The bundled osv-scanner moves to 2.7.1, built with a Go release that fixes [CVE-2026-111943](https://insights.sbomify.com/CVE-2026-111943/) and [CVE-2026-78669](https://insights.sbomify.com/CVE-2026-78669/).

---

## For Self-Hosters

- **Vanta needs reconnecting.** `VANTA_CLIENT_ID`, `VANTA_CLIENT_SECRET` and `VANTA_OAUTH_AUTHORIZE_URL` are removed. Existing connections fail their next sync and ask a workspace admin for the client ID and secret of an app created in their own Vanta account.
- **MCP sign-in needs a Keycloak client scope.** Token access works out of the box. For OAuth sign-in from clients like Claude Code, run `bin/keycloak-mcp-realm.sh` once per realm, and again if `APP_BASE_URL` changes. It is safe to run again. `KEYCLOAK_PUBLIC_URL` must match Keycloak's public hostname. The details are in [`docs/mcp.md`](https://github.com/sbomify/sbomify/blob/v26.12.0/docs/mcp.md).
- **The audit log is tamper-proof only if the app cannot own it.** Run sbomify as a database role that does not own the audit tables, and the triggers cannot be dropped from the application side.
- **New options.** `OIDC_DISCOVERY_URL` and friends for sign-in, `STORAGE_BACKEND=gcs` for a native, keyless Google Cloud Storage backend through Workload Identity, and `SLACK_CLIENT_ID` and `SLACK_CLIENT_SECRET` for Slack. All are optional.
- **Helm users: set the image tag.** The chart's `appVersion` has not caught up with this release, so set `image.tag: v26.12.0`. The chart now also requires either `auth.keycloak.serverUrl` or `auth.oidc.discoveryUrl`.
- **Migrations** in this release are additive. Take a snapshot first as usual.

---

## Getting Started

If you are on the **hosted platform**, this is already live. The five minutes worth spending: add sbomify as an MCP server in your assistant and ask it which of your products are affected by the last vulnerability that worried you. If you use Vanta, reconnect it with your own Vanta app from Settings, Integrations.

If you **self-host**, read the notes above, then pull `ghcr.io/sbomify/sbomify:v26.12.0`.

For the full technical detail, see the [v26.12.0 release notes on GitHub](https://github.com/sbomify/sbomify/releases/tag/v26.12.0).

As always, tell us how this lands, especially what you end up asking your assistant to do with sbomify. That is the part we are most curious about. Open a support ticket from inside [the app](https://app.sbomify.com) and it will reach us.
