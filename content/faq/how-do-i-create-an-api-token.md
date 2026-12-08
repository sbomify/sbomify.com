---
title: "How do I create an API token in sbomify?"
description: "Create a personal API token in sbomify with a narrow scope and short expiry, use it in CI to upload SBOMs, and delete it when you no longer need it."
answer: "Open Settings, then the API tokens tab, and click Generate token. Give it a name, pick the narrowest Access scope that does the job (Publish only is made for CI uploads), and a short Expiration. sbomify shows the token only once, so copy it and store it as a secret in your CI. To revoke it, delete it from Your tokens. It stops working right away."
tldr: "API tokens are personal and live in Settings, under API tokens. Choose a scope and an expiry, copy the token once, store it as a CI secret named SBOMIFY_TOKEN, and delete it when you are done. On GitHub Actions, OIDC trusted publishing removes the need for a token altogether, and an AI assistant can sign in over MCP to read without one."
weight: 63
keywords: [API token, sbomify token, personal access token, SBOMIFY_TOKEN, CI token, token scope, publish only, token expiry, revoke token, MCP, read-only token, AI agent token]
url: /faq/how-do-i-create-an-api-token/
---

## Walkthrough

{{< video-embed-native video_url="https://marketing-assets.sbomify.com/screencasts/api_tokens.webm" title="How to create an API token for an AI agent in sbomify" description="Narrated screencast: compare the token scopes, create a token with the AI agent scope and read what it can and cannot do, copy it, and delete it." upload_date="2026-10-29T00:00:00Z" >}}

## Creating a token

API tokens live in **Settings**, on the **API tokens** tab. You can also reach it from **API keys** in the sidebar. Tokens are personal, so other members cannot see or manage yours.

1. Click **Generate token**
2. Enter a **Token name** that says where it is used, for example `GitHub Actions: web-dashboard`
3. Pick the narrowest **Access scope** that does the job:
   - **Publish only (CI/CD upload)** is made for CI uploads
   - **Read-only** reads but changes nothing
   - **AI agent** reads fix prompts and sends VEX rulings for approval. Nothing it sends changes your vulnerabilities until someone approves it
   - **Full access** can do everything your role allows
4. Give it a short **Expiration**, for example 30 days. The default is 90 days
5. Click **Generate token**

sbomify shows the token only once, so copy it now. Store it as a secret in your CI, never in your code. A token can never do more than your own role allows.

## What each scope leaves out

A scope only narrows what your role allows. A few actions are left out of the **Publish only**, **AI agent** and **Read-only** scopes, so those tokens get a 403 when they try them:

- Changing compliance controls: activating or importing a framework, setting control statuses and evidence, and running a sync (`controls:manage`)
- Starting or saving a CRA assessment (`cra_assessment:manage`). **Read-only** can read an assessment (`cra_assessment:read`). Both are for owners and admins
- Approving a VEX document that was uploaded for review. That also needs permission to publish artifacts (`artifact:publish`), which operators do not have

**Publish only** and **AI agent** tokens cannot read private components either: a product read with one of them leaves its private components out, and out of its counts.

If an automation starts getting a 403, give it a token with the scope that covers the action, usually **Full access** held by an owner or admin.

## Connecting an AI assistant over MCP

sbomify runs a Model Context Protocol (MCP) server at `https://app.sbomify.com/mcp`. You can connect an AI assistant to it in two ways:

- **Sign in, with no token.** A client that supports MCP sign-in, such as Claude Code, opens the sbomify sign-in page in your browser. That session can read whatever your role can read, and writes nothing.
- **With a token.** Send a token from this page as a bearer token. Use one when the assistant needs to write, such as uploading an artifact or sending VEX rulings. The server only offers the tools the token's scope allows.

Give each assistant its own token rather than sharing one with CI. See the [MCP server guide](/guides/mcp/) for the setup.

## Using it in CI

To see where the token goes, open a component, open the **Component actions** menu, and choose **CI/CD integration**. The [sbomify GitHub Action](https://github.com/sbomify/sbomify-action) reads the token from the `SBOMIFY_TOKEN` secret, and the setup wizard shown there writes the pipeline that uploads your SBOMs.

On GitHub Actions you can skip the token entirely: [OIDC trusted publishing](/faq/how-do-i-set-up-oidc-trusted-publishing/) trades a short-lived GitHub token for a short-lived sbomify token on every run.

## Revoking a token

Back in **Settings**, your tokens are listed under **Your tokens**, with when each was last used and when it expires. When you no longer need one, delete it and confirm. It stops working right away, and anything still using it is locked out.

## Further reading

- [How do AI agents work in sbomify?](/faq/how-do-ai-agents-work-in-sbomify/)
- [Connect AI agents to sbomify](/guides/mcp/) - the MCP server, by sign-in or by token
- [How do I set up OIDC trusted publishing?](/faq/how-do-i-set-up-oidc-trusted-publishing/) - uploads from GitHub Actions with no stored token
- [How do I use the sbomify setup wizard?](/faq/how-do-i-use-the-sbomify-setup-wizard/) - generates the CI workflow for you
- [How do I generate an SBOM?](/faq/how-do-i-generate-an-sbom/) - the pipeline your token uploads from
- [How do I upload an SBOM?](/faq/how-do-i-upload-an-sbom/) - uploading by hand instead
