---
title: "Open-source package CVEs grew nearly fivefold in 2026, outpacing the wider surge"
description: "npm is now the largest registry for CVEs. More than 3,400 packages got their first-ever CVE, over twice as many as a year earlier."
date: 2026-12-02
data_to: "1 December 2026"
slug: open-source-package-cves-2026
weight: 6
keywords:
  - "open source vulnerabilities"
  - "npm"
  - "software supply chain"
  - "SBOM"
  - "sbomify insights"
stats:
  - value: "4.8<em>×</em>"
    label: "Package CVEs, Jan–Nov, against 2025"
  - value: "8.7<em>×</em>"
    label: "npm CVEs, now the largest registry"
  - value: "3,420"
    label: "Packages with their first-ever CVE"
  - value: "1 in 4"
    label: "Exploitable only if your code calls it"
lede: "CVEs in open-source packages grew 4.8-fold this year, almost twice as fast as CVEs overall. From January to November, CVEs naming a package in the eight main registries rose from 3,093 to 14,814. All CVEs grew 2.5-fold over the same months, so packages’ share of the total nearly doubled, to 14%."
key_findings:
  - "[npm](https://insights.sbomify.com/ecosystems/npm/) went from fifth-largest registry for CVEs to largest, with almost nine times as many."
  - "3,420 packages got their first-ever CVE, more than two and a half times as many as a year earlier."
  - "Since September, GitHub has given a machine-readable fix for almost every package CVE; VulnCheck for one in three."
  - "Two in three library CVEs can only be exploited if your code calls the affected function."
methodology:
  - label: "Data"
    text: "All figures come from the sbomify insights live snapshot of 2 December 2026 (04:01 UTC), with data to 1 December. Monthly series stop at November 2026. Year comparisons are January to November 2025 against the same months of 2026 unless stated."
  - label: "Sources and licences"
    text: "CVE records come from the CVE List (CVE Terms of Use). Affected packages and fixed versions come from OSV and the GitHub Advisory Database (CC BY 4.0) and from the CVE records’ own package data. Malicious-package records come from OpenSSF Malicious Packages (Apache-2.0). CVSS scores are as published by the CNA, CISA’s ADP enrichment (CC0) or NVD (public domain; CVSS is a FIRST specification). CWE ids (CWE Terms of Use) were used to cross-check the model’s labels. No EPSS or CNA credit data is used."
  - label: "Classifier"
    text: "Component type, product kind, the fix stated in the description and the “specific call” label come from sbomify’s own classification model. They are machine-generated analysis, not fact. Shares are over labelled rows, which cover 99.99% of package CVEs. October and November labels came from a separate run of the same model. For package CVEs from August to November, that run flags fewer CVEs as needing a specific call (24.2% against 29.3%), so the reachability figures may be conservative. A hand-read sample of flagged CVEs was labelled correctly."
  - label: "Definitions"
    text: "A package CVE names at least one affected package in npm, PyPI, Maven, Go, crates.io, Packagist (including Drupal’s mirror), RubyGems or NuGet. One CVE can count in several registries, so per-registry counts do not add up to the total. A first-ever CVE is the first CVE to name a package, by its name as held today, so a renamed package can look new. A structured fix means the snapshot holds a fixed version on 2 December 2026; it says nothing about when the fix arrived. AI software uses the definition in sbomify’s companion release on AI software: the model’s product category, the package name or the description identifies an LLM application, AI agent, MCP server, model server, AI workflow builder or similar. OpenClaw counts AI-software CVEs naming OpenClaw, Clawdbot or Moltbot. WordPress plugin CVEs are those assigned by Wordfence, Patchstack or WPScan, or labelled as a CMS plugin that names WordPress."
  - label: "Malicious packages"
    text: "The tea.xyz flood is records describing tea protocol reward farming. Bulk batches are days on which OpenSSF published 2,000 or more records. Dates are OpenSSF publication dates, not upload dates. Payload themes are keyword counts over record descriptions. The median description grew from 74 to 617 characters, so only shifts among descriptions of 300 characters or more are reported."
insights_links:
  - label: "npm package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/npm/
  - label: "Packagist package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/packagist/
  - label: "PyPI package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/pypi/
  - label: "Maven package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/maven/
  - label: "Go module vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/go/
  - label: "crates.io package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/crates.io/
  - label: "NuGet package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/nuget/
  - label: "RubyGems package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/rubygems/
  - label: "Every CVE published in 2026"
    url: https://insights.sbomify.com/years/2026/
  - label: "CVEs by bug type"
    url: https://insights.sbomify.com/types/
---

## npm went from fifth to first

In 2025 npm was fifth of the eight registries for CVEs. In 2026 it led every month, and its CVEs grew almost ninefold, from 470 to 4,104. The growth is broad. OpenClaw, an AI agent platform, accounts for 648 of them; without it npm still grew more than sevenfold. The number of npm packages with a CVE more than tripled.

{{< research-chart >}}
{"title": "npm became the largest registry for CVEs and led every month of 2026", "subtitle": "CVEs naming an affected package, by registry and month published, January 2025 to November 2026. A CVE counts once per registry", "type": "line", "format": "int", "height": 340, "x": ["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"], "series": [{"name": "PyPI", "values": [27, 24, 168, 39, 54, 56, 51, 40, 71, 68, 52, 75, 105, 136, 171, 255, 324, 293, 313, 382, 353, 489, 310]}, {"name": "npm", "values": [19, 42, 42, 39, 30, 29, 53, 46, 80, 43, 47, 59, 124, 197, 482, 377, 329, 407, 331, 400, 468, 581, 408], "highlight": true}, {"name": "Go", "values": [51, 32, 54, 52, 46, 49, 32, 69, 56, 65, 62, 79, 83, 137, 303, 208, 299, 206, 236, 333, 314, 299, 332]}, {"name": "Maven", "values": [39, 26, 58, 54, 34, 54, 68, 79, 86, 100, 25, 48, 56, 38, 71, 136, 147, 234, 111, 134, 207, 216, 239]}, {"name": "Packagist", "values": [110, 45, 59, 71, 55, 45, 30, 46, 26, 60, 38, 58, 62, 99, 242, 149, 238, 99, 258, 148, 229, 300, 239]}, {"name": "crates.io, RubyGems, NuGet", "values": [23, 13, 32, 17, 26, 22, 30, 21, 16, 30, 12, 26, 41, 63, 84, 135, 70, 130, 184, 101, 78, 191, 227]}], "annotations": [{"x": "2026-03", "label": "OpenClaw: 198 npm CVEs"}], "source": "Source: CVE List (CVE Terms of Use); OSV and GitHub Advisory Database (CC BY 4.0) for package ecosystems; sbomify insights live snapshot, 2 Dec 2026. March 2026: 198 of npm’s 482 CVEs were in OpenClaw. December 2026 (one day) excluded."}
{{< /research-chart >}}

These are new bugs, not old ones counted again: only 3.5% of this year’s package CVEs carry an earlier year’s id, against 13.3% in 2025. Two CVE numbering authorities (CNAs), the organisations that issue CVE ids, produced 88% of the increase. GitHub’s went from 1,239 package CVEs to 7,672. VulnCheck’s went from 10 to 3,874.

{{< research-chart >}}
{"title": "Package CVEs grew almost twice as fast as all CVEs; npm grew 8.7-fold", "subtitle": "CVEs published January to November 2026 as a multiple of the same months of 2025, by registry", "type": "hbar", "format": "x", "valueLabel": "2026 vs 2025", "rows": [{"label": "npm", "value": 8.73, "note": "(470 → 4,104)", "highlight": true}, {"label": "crates.io", "value": 5.57, "note": "(111 → 618)"}, {"label": "NuGet", "value": 5.53, "note": "(79 → 437)"}, {"label": "Go", "value": 4.84, "note": "(568 → 2,750)"}, {"label": "PyPI", "value": 4.82, "note": "(650 → 3,131)"}, {"label": "RubyGems", "value": 4.79, "note": "(52 → 249)"}, {"label": "Packagist", "value": 3.53, "note": "(585 → 2,063)"}, {"label": "Maven", "value": 2.55, "note": "(623 → 1,589)"}, {"label": "All registry packages", "value": 4.79, "note": "(3,093 → 14,814)"}, {"label": "All CVEs", "value": 2.51, "note": "(42,657 → 107,083)"}], "source": "Source: CVE List (CVE Terms of Use); OSV and GitHub Advisory Database (CC BY 4.0) for package ecosystems; sbomify insights live snapshot, 2 Dec 2026. Without its largest project (OpenClaw, 648 CVEs) npm grew 7.4-fold."}
{{< /research-chart >}}

## Thousands of packages are on the list for the first time

3,420 registry packages got their first-ever CVE between January and November, 2.4 times the previous full-year record. CVEs on these first-time packages make up 43% of this year’s package CVEs. They are less often fixed: 77% list a fixed version, against 86% for packages with earlier CVEs. They are also more often critical. And more of them are in AI software: 27%, against 12% for established packages, and still 19% without OpenClaw.

{{< research-chart >}}
{"title": "3,420 packages got their first-ever CVE in 2026, 2.4 times the previous record", "subtitle": "Registry packages whose first CVE was published that year; 2026 is January to November", "type": "column", "format": "int", "x": ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026 (Jan–Nov)"], "series": [{"name": "Packages with a first-ever CVE", "values": [934, 675, 929, 1013, 1371, 1204, 1052, 1404, 3420]}], "highlightX": ["2026 (Jan–Nov)"], "source": "Source: CVE List (CVE Terms of Use); OSV and GitHub Advisory Database (CC BY 4.0) for package ecosystems; sbomify insights live snapshot, 2 Dec 2026. Registries: npm, PyPI, Go, Maven, Packagist, crates.io, RubyGems, NuGet."}
{{< /research-chart >}}

WordPress plugins are going the other way. Their CVEs grew by only a third, fewer plugins got a first CVE (3,808, down from 5,328), and the plugins already on the list collected more CVEs each.

## Fix data depends on who publishes

Scanners and SBOM tools decide whether a fix exists from structured version data, not the description. For package CVEs published from September to November, GitHub’s CNA gave a machine-readable fixed version for 99%. VulnCheck did so for 33%, yet 78% of its descriptions name an upgrade or patch. For nearly half of VulnCheck’s package CVEs, the fix is in the text but invisible to tools.

{{< research-chart >}}
{"title": "GitHub’s package CVEs almost always carry a machine-readable fix; most of VulnCheck’s state it only in the text", "subtitle": "Package and WordPress plugin CVEs published September to November 2026: fixed version in structured data, against a fix stated in the description", "type": "dumbbell", "format": "pct", "aLabel": "Fixed version in structured data", "bLabel": "Fix stated in the description", "rows": [{"label": "GitHub CNA (n=2,155)", "a": 0.987, "b": 0.9889}, {"label": "Other CNAs (n=1,010)", "a": 0.6525, "b": 0.9119}, {"label": "VulnCheck (n=2,266)", "a": 0.3274, "b": 0.7833}, {"label": "WordPress (n=5,584)", "a": 0.2475, "b": 0.5575}], "source": "Source: CVE List (CVE Terms of Use); OSV and GitHub Advisory Database (CC BY 4.0); sbomify insights live snapshot, 2 Dec 2026. Fix stated in the description: sbomify insights model (machine-generated). Structured fix as held on 2 Dec 2026. WordPress: plugin CVEs across all CNAs. Other CNAs: package CVEs from CNAs other than GitHub and VulnCheck."}
{{< /research-chart >}}

That publisher mix, plus the lag before fix data reaches new records, explains most of the late-2026 fall in package CVEs with a known fix: from 91–94% a month in the first half to 50% in November. It does not mean maintainers are slower. The data shows whether a fix exists today, not when it arrived.

## Installed does not mean exposed

sbomify’s classification model labels whether a flaw can only be exploited when the application calls a specific function or API. That is true of one in four package CVEs this year, two in three library CVEs, and 3% of CVEs outside the registries. Go and [Packagist](https://insights.sbomify.com/ecosystems/packagist/) are lowest because most of their CVEs are in applications shipped as modules, not libraries.

{{< research-chart >}}
{"title": "One in four package CVEs, and two in three library CVEs, need your code to call the affected function", "subtitle": "Share of CVEs published January to November 2026 that the model labels as needing a specific function or API call. Non-package CVEs name no registry package", "type": "hbar", "format": "pct", "valueLabel": "Requires a specific call", "rows": [{"label": "Package libraries", "value": 0.6749, "note": "(n=5,573)", "highlight": true}, {"label": "All packages", "value": 0.2576, "note": "(n=14,812)", "highlight": true}, {"label": "RubyGems", "value": 0.6024, "note": "(n=249)"}, {"label": "Maven", "value": 0.4223, "note": "(n=1,589)"}, {"label": "NuGet", "value": 0.405, "note": "(n=437)"}, {"label": "npm", "value": 0.3109, "note": "(n=4,104)"}, {"label": "PyPI", "value": 0.306, "note": "(n=3,131)"}, {"label": "crates.io", "value": 0.2751, "note": "(n=618)"}, {"label": "Packagist", "value": 0.1042, "note": "(n=2,063)"}, {"label": "Go", "value": 0.0841, "note": "(n=2,748)"}, {"label": "Non-package CVEs", "value": 0.0334, "note": "(n=92,265)"}], "source": "Source: CVE List (CVE Terms of Use); OSV and GitHub Advisory Database (CC BY 4.0) for package ecosystems; sbomify insights live snapshot, 2 Dec 2026; classifier: sbomify insights model (machine-generated)."}
{{< /research-chart >}}

For these CVEs, having a vulnerable version installed does not mean you are exposed. A VEX statement, a machine-readable note saying whether a product is affected, can record that. The labels are machine-generated and, if anything, under-count.

## Malicious packages: a steadier stream, nastier payloads

Malicious packages sit outside the CVE system: no OpenSSF Malicious Packages record carries a CVE id. The 2025 total of 192,731 records looks like an explosion, but 93% of it came from three events. The biggest was a flood of 140,728 spam packages farming tea.xyz rewards in November 2025. The other two were single-day bulk imports in August and September. Strip these out and the stream grew from 12,999 records in 2025 to 17,731 in 2026, up 36%.

{{< research-chart >}}
{"title": "The 2025 malicious-package peak was one spam flood and two bulk imports; the steady stream rose 36% in 2026", "subtitle": "OpenSSF Malicious Packages records by year published; 2026 runs to 1 December", "type": "column", "stacked": true, "format": "k", "x": ["2022", "2023", "2024", "2025", "2026"], "series": [{"name": "Steady stream", "values": [2754, 5926, 7151, 12999, 17731]}, {"name": "tea.xyz token-farming flood (Nov 2025)", "values": [0, 0, 0, 140728, 0]}, {"name": "Single-day bulk batches (2,000+ records)", "values": [4691, 2849, 5340, 39004, 3024]}], "source": "Source: OpenSSF Malicious Packages (Apache-2.0) via the sbomify insights live snapshot, 2 Dec 2026. ‘Published’ is the date OpenSSF published the record, not the upload date."}
{{< /research-chart >}}

The payloads are more capable. Among detailed reports, those of 300 characters or more, mentions of install-time scripts rose from 13% to 54%, and of downloaders, backdoors and remote-access tools from 8% to 32%. Mentions of compromised legitimate packages rose from almost none to 8%, and of AI developer tooling to 7%. These are keyword counts over report text, not verified behaviour.

## What teams should do

- **Know what you ship.** Keep an SBOM for every release, so a first-ever CVE on a dependency is caught the day it lands.
- **Treat a missing fixed version as unknown, not unfixed.** Read the advisory before deciding there is no upgrade.
- **Check reachability before you escalate.** See whether your code calls the affected function, and record the answer as VEX.
- **Screen for malicious packages separately.** They carry no CVE ids, so CVE feeds miss them.
