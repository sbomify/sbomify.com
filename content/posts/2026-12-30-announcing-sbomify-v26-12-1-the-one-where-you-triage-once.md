---
title: "Announcing sbomify v26.12.1: The One Where You Triage Once"
description: "sbomify v26.12.1 lets one VEX decision cover a package across a whole product, compares any two releases, adds CycloneDX VDR downloads, subscribes to components on other TEA servers, and finds a vulnerability by any of its ids. The SBOM freshness window is removed, and a few API changes need attention on upgrade."
keywords: "sbomify release, product VEX rules, VEX triage, release diff, CycloneDX VDR, Vulnerability Disclosure Report, TEA subscription, Transparency Exchange API, vulnerability search, CRA Annex I, Trust Center, self-hosted SBOM platform"
author:
  display_name: Viktor Petersson
categories:
  - announcement
tags: [sbom, release, vex, vdr, tea, cra, trust-center, self-hosting]
tldr: "sbomify v26.12.1 lets you triage a finding once for a whole product instead of once per component: a product rule covers every component that ships the package, now and later, and the release VEX and Trust Center explain what it hides. You can compare any two releases of a product, download a CycloneDX VDR for a component or a release, subscribe to components published on another TEA 1.0 server, and paste a CVE or GHSA id into search to see where it stands. CRA assessments show up as a controls framework, the Trust Center shows its evidence at a glance, and advisories can describe real product lines. The SBOM freshness window is gone, and a handful of API changes need attention on upgrade."
date: 2026-12-30
slug: announcing-sbomify-v26-12-1-the-one-where-you-triage-once
---

A product is rarely one component. It is an API, a web app, a worker and an agent, and they often share the same libraries. When a vulnerability lands in one of those libraries and it does not affect you, the analysis is the same everywhere. Until now, sbomify still asked you to record it once per component, and again when a new component joined the product.

v26.12.1 lets you make that call once. Here is what matters for you.

## One Decision, the Whole Product

The triage dialog's "Applies to" now offers **This package across <product>** for each product the component belongs to. Save it, and sbomify writes a product rule: this vulnerability, in this package, is not affected or a false positive in every component of the product. That includes components added to the product later.

- **It covers every version of the package.** The point is not to triage again after every upgrade. The rule keeps the ecosystem, so a rule on an npm package does not touch a PyPI package with the same name.
- **A component's own decision wins.** If an analyst marked a finding exploitable on one component, a product rule cannot hide it there.
- **Rules only hide.** A product rule says not affected or false positive. Exploitable, in triage and risk accepted stay per component, where the finding stays visible.
- **Nothing is hidden without an explanation.** The release VEX download carries every product rule that applies to the release's findings, and the Trust Center shows them, so a customer reading your release sees why a finding is not listed.
- **Who may set one.** The same people who may rule on a single component. A CI token bound to one component can read a product's rules but not set one, because a rule reaches the rest of the product.

Rules are also available through `GET` and `POST /api/v1/vulnerability-scanning/products/{product_id}/triage`, so an agent or a script can manage them.

---

## What Changed Between Two Releases?

"What changed between 1.4 and 1.5?" is the first question after a release, and sbomify could not answer it on one page. Now it can. Open a release, pick another one under **Compare with**, and the diff page lists the components added, removed and updated, and the vulnerabilities introduced and resolved, with counts at the top. A select switches the baseline and a button swaps the direction.

The diff reads each release the way its own Vulnerabilities list does, at the scan that covers that release and with that release's VEX decisions. When both releases ship the same package version and a finding only shows up because the scanner learned something new, the diff says it was **newly reported** rather than introduced, so the release does not take the blame for the scan. The same data is available as JSON at `GET /api/v1/release-diff` for release automation.

---

## A VDR for Every Release

Components and releases already offered their SBOM, VEX and CBOM. They now offer the fourth document as well: a CycloneDX **Vulnerability Disclosure Report**. A release's VDR lists the vulnerabilities in the SBOMs it pins, with that release's own VEX decisions, including the ones that suppress a finding, as a VDR should.

A missing scan is not a clean scan. When a component has not been scanned yet, or its scan failed, the VDR names it and marks the report incomplete, so an empty list never passes for good news. VDRs name open vulnerabilities, so they stay inside your workspace, even for public products.

---

## Subscribe to Components on Another TEA Server

Not every part of your product is built by you. A new component type, the **TEA subscription**, points at a component published on any [Transparency Exchange API](/2026/03/01/why-were-bullish-on-tea/) 1.0 server. sbomify reads that server's metadata without downloading its artifacts, pins its artifacts into your product releases, and checks it on a schedule. When an upstream artifact changes after you pinned it, disappears, or its release reaches end of support or end of life, the release page says so.

Your own TEA endpoint serves the pinned artifacts with their upstream links, so a customer reading your product through TEA sees the whole thing. A four-step import wizard on the New component page walks you through finding the server, the component and the releases to pin into. Subscriptions do not count toward your plan's component limit.

---

## Paste a CVE, Get an Answer

The search bar now understands vulnerability ids. Paste a CVE, a GHSA, a PYSEC or any other OSV id and see:

- **Which components report it**, matched on any of its aliases. OSV files many PyPI advisories under a GHSA id with the CVE as an alias, and pasting the CVE now finds them.
- **What was decided about it**, whether or not a scan still reports it.
- **Which releases ship it**, each linking to the release's Vulnerabilities page filtered to that id.

When none of your latest scans report the id, search says so in words, and adds that a scanner may not cover it yet. An empty list used to read as "not affected".

---

## Compliance You Can Show

- **CRA Annex I is a controls framework.** Your CRA assessment answers now appear on the Controls tab as an EU CRA Annex I framework, per product, and stay in sync as you answer. Existing assessments are brought over on upgrade. Nothing becomes public until you activate the framework, which needs a Business plan.
- **A Trust Center that shows its evidence.** Frameworks switch through tabs and open on a grid of category cards with the controls you pass and a count, and the header shows how many controls pass. It only ever counts passing controls, so it never reveals how many are left. Empty columns, duplicate certificates and the scanning setup hint are gone, and product pages list their frameworks too.
- **Advisories for real product lines.** An advisory can now say which version a problem starts at, and give each line of a product, such as an OS line, its own status. The Trust Center and CSAF show each line on its own. You can also publish a post-mortem for something already fixed, backdate timeline events, and preview Markdown before you save.

---

## Smaller Things Worth Knowing

- **The SBOM freshness window is gone.** It called an SBOM stale because of its age, which says nothing about whether it is still accurate. Release lifecycles now answer whether a release is current. What freshness did well, noticing that a pipeline stopped uploading, lives on as an **Uploads stopped** badge on the component page, which learns each component's usual rhythm, bursts included.
- **Active release limits.** Plans can now limit how many releases a workspace keeps active. No plan sets one today. When one does, sbomify archives the oldest release that a newer one replaces, never the newest of a line, and never fails a CI upload. The audit log and the release page say why.
- **More in the audit log.** Withdrawing, archiving, reactivating and replacing a release, and its support and end-of-life dates, are now recorded.
- **AI assistants see what you see.** The MCP vulnerability tools now read the same data and ranking as the Vulnerabilities page.
- **Steadier Dependency-Track syncs.** A sync stops early when the server stops answering, and a BOM it keeps refusing is recorded instead of retrying the whole workspace for hours.
- **Security updates.** Django 5.2.20, and osv-scanner 2.7.1 rebuilt with a golang.org/x/net release that fixes [CVE-2026-97044](https://insights.sbomify.com/CVE-2026-97044/) and [CVE-2026-97047](https://insights.sbomify.com/CVE-2026-97047/).

---

## For API Users

- **Freshness fields return `null`.** `freshness` on components and `sbom_freshness_days` on workspaces stay in the schema and always return `null`.
- **CRA report requests are strict.** Creating or editing a report, or recording a filing, with an unknown top-level key gets a 422 that names it. These requests used to succeed and drop the field.
- **Supersession needs an actor.** A `supersededBy` CLE event without a person or token behind it gets a 400.
- **Advisory lines.** On a product with several lines, the advisory status `PATCH` needs the `applies_to` query parameter.
- **New endpoints** for the release diff, VDR downloads, product triage rules and TEA subscriptions.

---

## For Self-Hosters

- **Migrations.** Two of them drop the freshness columns, so any window you configured is lost, and rolling back does not bring it back. Another brings existing CRA assessments into the controls framework and cannot be reversed. One validates a constraint over the audit log table, which takes a moment on a large log. Take a database snapshot first, as usual.
- **Rescan after upgrading.** Go standard library versions are now written the way OSV can match them. Rescan your SBOMs once the new version is up. Rulings made on `go1.20`-style versions or on Go release candidates reopen once.
- **PostHog moves to a first-party host.** If you turned analytics on, events now go to `https://t.sbomify.com` by default, and so does the anonymous installation report. Set `POSTHOG_HOST` to keep another host, or `TELEMETRY_ENABLED=False` to turn the report off.
- **The health check path is configurable** with `HEALTH_CHECK_PATH` in Compose, or `caddy.healthPath` in the Helm chart. The default stays the same.
- **Sentry reports drop secrets.** Invitation, reset, download and OAuth link secrets, and credentials such as API keys, no longer reach Sentry. Transactions for those routes get new `[redacted]` names, so update any saved search or alert on the old ones.
- **Helm users.** The chart now moves with the app, so a default install pulls `v26.12.1` without setting `image.tag`.

---

## Getting Started

If you are on the **hosted platform**, this is already live. The five minutes worth spending: open the finding that shows up in the most components of your biggest product, rule on it once across the product, and watch it settle everywhere. Then compare your last two releases and see what actually changed.

If you **self-host**, read the notes above, then pull `ghcr.io/sbomify/sbomify:v26.12.1` and rescan once it is up.

For the full technical detail, see the [v26.12.1 release notes on GitHub](https://github.com/sbomify/sbomify/releases/tag/v26.12.1).

As always, tell us how this lands, especially where a product rule is too broad or too narrow for the way your products share code. Open a support ticket from inside [the app](https://app.sbomify.com) and it will reach us.
