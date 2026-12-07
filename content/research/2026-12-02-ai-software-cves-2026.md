---
title: "CVEs in AI software rose sixfold in 2026, outpacing all other software"
description: "Many of the bugs make the software fetch web addresses, read files or run code for an attacker. MCP servers alone had 720, up from 58."
date: 2026-12-02
data_to: "1 December 2026"
slug: ai-software-cves-2026
weight: 4
keywords:
  - "AI security"
  - "MCP server vulnerabilities"
  - "AI agents"
  - "CVE"
  - "sbomify insights"
stats:
  - value: "6<em>×</em>"
    label: "Growth in AI-software CVEs. Everything else: 2.4×"
  - value: "43%"
    label: "Make the software act for the attacker"
  - value: "720"
    label: "CVEs in MCP servers, up from 58"
  - value: "41%"
    label: "Of Python package CVEs are in AI software"
lede: "Published vulnerabilities in AI software rose sixfold in 2026. From January to November, 5,679 CVEs were published in LLM applications, AI agents, MCP servers, model servers and AI workflow builders, up from 948 in the same months of 2025. All other CVEs grew 2.4-fold."
key_findings:
  - "**Sixfold growth.** Even without the biggest product, the OpenClaw agent platform, AI-software CVEs grew more than fivefold."
  - "**Bugs that act for the attacker.** 43% let an attacker make the software fetch a web address, read a file or run code, against 13% elsewhere."
  - "**MCP servers: from 58 to 720.** CVEs in MCP servers, which connect AI agents to tools, rose more than twelvefold in a year."
  - "**Two in five Python package CVEs.** AI software accounts for 41% of this year’s CVEs in [PyPI](https://insights.sbomify.com/ecosystems/pypi/) packages."
  - "**Not more exploited.** AI-software CVEs are no more often known to be exploited than others, and only slightly more often critical."
methodology:
  - label: "Data"
    text: "The sbomify insights live site snapshot of 2 December 2026, 04:01 UTC, with data to 1 December: 416,581 published CVEs. “2026” means January to November 2026 (107,083 CVEs), compared with the same months of 2025 (42,657). 2024 is the full year (39,924). December 2026 is left out of every comparison."
  - label: "Sources and licences"
    text: "CVE records, CNA names and CWE ids: the CVE List (CVE Terms of Use). CVSS scores and CWE ids: the CNA or NVD (US Government work, public domain). Affected packages and ecosystems: OSV and the GitHub Advisory Database (CC BY 4.0). Known exploitation: CISA’s Known Exploited Vulnerabilities catalogue (CC0). CWE names: MITRE’s CWE list (CWE Terms of Use). No EPSS data is used."
  - label: "What counts as AI software"
    text: "A CVE counts when sbomify’s rules match the product category from its model, the product names in the record, the affected package names (for example langchain, vllm, transformers, @modelcontextprotocol/*, *-mcp) or a description that names an LLM application, AI agent, MCP server or similar. AI-branded WordPress and other CMS plugins are left out by design; adding them would add about 7% (408 CVEs in 2026). In a hand-checked random sample of 40 matches, 39 were AI software. “Generative AI” leaves out classic machine-learning frameworks, MLOps tools and notebooks. MCP servers means servers, gateways and SDKs for the Model Context Protocol. OpenClaw means AI-software CVEs that name OpenClaw, Clawdbot or Moltbot."
  - label: "The classifier"
    text: "Bug types, reachability and product categories come from sbomify’s own classification model. They are machine-generated analysis, not fact. All 5,679 AI-software CVEs of 2026 carry a label; 420 published in October and November were labelled for this analysis with the same model. Shares are over labelled CVEs. The SSRF and code-execution findings were checked against CWE ids (CWE-918; CWE-77, 78, 88, 94, 95, 502, 917 and 1336) and agree."
  - label: "Definitions"
    text: "The five types are server-side request forgery, path traversal, command injection, code injection and unsafe deserialisation. Same-CNA comparisons use only CVEs from one CVE numbering authority on both sides. An open-source package CVE is one that maps to a package in OSV or the GitHub Advisory Database. Prompt injection means the description says “prompt injection”; this is a floor, as many such bugs are described only by their effect. “Reached without logging in” means the model labels the CVE as needing no authentication and reachable over the network. A CVE comes from a new vendor when the first vendor or product it names has no CVE published before 2026."
  - label: "Caveats"
    text: "A few batches move the numbers: OpenClaw (676 CVEs in 2026, most assigned by VulnCheck) and huntr’s 272 CVEs on 20 March 2025. Without the huntr batch, growth would be 8.4-fold. Same-CNA comparisons roughly halve the bug-type multipliers; both are given. Vendor and product names are not normalised across CNAs, which over-counts new vendors in both groups. Counts are of published CVEs: they depend on how many bugs people look for and report, not only on how many exist."
insights_links:
  - label: "PyPI package vulnerabilities"
    url: https://insights.sbomify.com/ecosystems/pypi/
  - label: "Server-side request forgery CVEs"
    url: https://insights.sbomify.com/types/ssrf/
  - label: "Command injection CVEs"
    url: https://insights.sbomify.com/types/command-injection/
  - label: "Code injection CVEs"
    url: https://insights.sbomify.com/types/code-injection/
  - label: "Memory corruption CVEs"
    url: https://insights.sbomify.com/types/memory-corruption/
  - label: "Path traversal CVEs"
    url: https://insights.sbomify.com/types/path-traversal/
  - label: "Deserialization CVEs"
    url: https://insights.sbomify.com/types/deserialization/
  - label: "Every CVE published in 2026"
    url: https://insights.sbomify.com/years/2026/
  - label: "CVEs by bug type"
    url: https://insights.sbomify.com/types/
  - label: "Vulnerabilities by package registry"
    url: https://insights.sbomify.com/ecosystems/
---

## Six times as many, from a small base

{{< research-chart >}}
{"title": "AI-software CVEs grew sixfold in 2026; all other CVEs grew 2.4-fold", "subtitle": "CVEs published per month as an index: 100 = the average month of Jan–Nov 2025. Marked: huntr’s batch of 272 CVEs on 20 March 2025. OpenClaw had 199 CVEs in March 2026", "type": "line", "format": "int", "x": ["2024-01", "2024-02", "2024-03", "2024-04", "2024-05", "2024-06", "2024-07", "2024-08", "2024-09", "2024-10", "2024-11", "2024-12", "2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"], "series": [{"name": "AI software", "values": [43, 41, 29, 99, 57, 178, 52, 26, 55, 75, 44, 24, 24, 19, 350, 70, 57, 60, 95, 111, 136, 91, 87, 120, 133, 193, 552, 688, 566, 524, 689, 770, 832, 855, 786], "highlight": true}, {"name": "All other CVEs", "values": [67, 72, 86, 93, 130, 77, 81, 76, 65, 92, 106, 90, 112, 96, 98, 105, 104, 96, 97, 93, 111, 111, 78, 142, 110, 117, 152, 138, 170, 198, 242, 306, 375, 430, 437], "context": true}], "annotations": [{"x": "2025-03", "label": "huntr batch"}], "source": "Source: CVE List (CVE Terms of Use), NVD (public domain), OSV / GitHub Advisory Database (CC BY 4.0); sbomify insights live snapshot, 2 Dec 2026. AI-software set and bug types: sbomify classifier and model (machine-generated)"}
{{< /research-chart >}}

AI software is still a small slice of the total: 5.3% of CVEs this year, up from 1.6% in 2024. Its growth explains about 7% of the year’s extra CVEs: a real part of the surge, not the main driver.

This is not old bugs counted again: only 12 of the 5,679 carry an id from before 2025. If anything, sixfold understates the rise. On 20 March 2025 huntr, Protect AI’s bug bounty for AI software, published 272 CVEs in one day, inflating last year’s base.

Much of it is new code. 56% of this year’s AI-software CVEs with a named vendor come from vendors or projects with no earlier CVE. For other CVEs the figure is 18%.

## Bugs that make the software act for the attacker

{{< research-chart >}}
{"title": "SSRF is 5.4 times as common in AI software, code injection 3.7 times; memory corruption is rare", "subtitle": "Share of CVEs by bug type, Jan–Nov 2026: AI software (5,679 CVEs) against all other CVEs (101,398)", "type": "dumbbell", "format": "pct1", "aLabel": "All other CVEs", "bLabel": "AI software", "rows": [{"label": "SSRF", "a": 0.0194, "b": 0.1039}, {"label": "Path traversal", "a": 0.0429, "b": 0.1245}, {"label": "Code injection", "a": 0.0244, "b": 0.0902}, {"label": "Command injection", "a": 0.0307, "b": 0.0755}, {"label": "Unsafe deserialisation", "a": 0.0118, "b": 0.0407}, {"label": "Authentication bypass", "a": 0.0429, "b": 0.0683}, {"label": "Missing authorisation", "a": 0.1404, "b": 0.1587}, {"label": "SQL injection", "a": 0.044, "b": 0.0132}, {"label": "Cross-site scripting", "a": 0.0955, "b": 0.0308}, {"label": "Memory corruption", "a": 0.125, "b": 0.015}], "source": "Source: CVE List (CVE Terms of Use), NVD (public domain), OSV / GitHub Advisory Database (CC BY 4.0); sbomify insights live snapshot, 2 Dec 2026. AI-software set and bug types: sbomify classifier and model (machine-generated)"}
{{< /research-chart >}}

AI applications fetch web pages, call tools, read files and run code as part of their normal work. Their vulnerabilities follow suit.

[Server-side request forgery](https://insights.sbomify.com/types/ssrf/) (SSRF), where an attacker makes the server send requests for them, is the clearest case. It is 10.4% of AI-software CVEs, against 1.9% of others. The CWE weakness ids in the records, which involve no model, show the same gap.

[Code injection](https://insights.sbomify.com/types/code-injection/), [unsafe deserialisation](https://insights.sbomify.com/types/deserialization/), [path traversal](https://insights.sbomify.com/types/path-traversal/) and [command injection](https://insights.sbomify.com/types/command-injection/) are each two and a half to nearly four times as common. The classic bugs are rare: [memory corruption](https://insights.sbomify.com/types/memory-corruption/) is 1.5% of AI-software CVEs, against 12.5% elsewhere.

{{< research-chart >}}
{"title": "Like for like, the gap shrinks but holds: the five types are 1.8 to 3.5 times as common in AI software", "subtitle": "Share of CVEs that are SSRF, path traversal, command or code injection, or unsafe deserialisation, Jan–Nov 2026. CNA rows compare AI software with other CVEs from the same CVE numbering authority. Packages only: CVEs in open-source packages", "type": "dumbbell", "format": "pct1", "aLabel": "All other CVEs", "bLabel": "AI software", "rows": [{"label": "All CVEs", "a": 0.1292, "b": 0.4348}, {"label": "GitHub CNA only", "a": 0.2236, "b": 0.3972}, {"label": "VulnCheck CNA only", "a": 0.161, "b": 0.3457}, {"label": "VulDB CNA only", "a": 0.1992, "b": 0.5337}, {"label": "Packages only", "a": 0.1856, "b": 0.3824}, {"label": "Without OpenClaw", "a": 0.1292, "b": 0.4569}], "source": "Source: CVE List (CVE Terms of Use), NVD (public domain), OSV / GitHub Advisory Database (CC BY 4.0); sbomify insights live snapshot, 2 Dec 2026. AI-software set and bug types: sbomify classifier and model (machine-generated)"}
{{< /research-chart >}}

Part of the gap comes from who writes the records. Three CVE numbering authorities (CNAs), VulnCheck, GitHub and VulDB, publish 75% of AI-software CVEs. Comparing AI software with other CVEs from the same CNA roughly halves the gap, but does not close it. Like for like, the five types are still about twice as common.

Prompt injection is a growing route to the same results. At least 124 AI-software CVEs this year describe it, up from 31 a year earlier. In 42% of all prompt-injection CVEs, the result is code or command execution.

## MCP servers: from 58 to 720

{{< research-chart >}}
{"title": "MCP server CVEs rose from 58 to 720 in a year; more than half are three bug types", "subtitle": "CVEs in Model Context Protocol servers, gateways and SDKs per month, by bug type, Jan 2025 to Nov 2026", "type": "column", "stacked": true, "format": "int", "x": ["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"], "series": [{"name": "Path traversal", "values": [0, 0, 0, 0, 1, 0, 2, 0, 0, 2, 0, 2, 3, 1, 2, 21, 18, 4, 15, 31, 35, 8, 7]}, {"name": "Command injection", "values": [0, 0, 0, 0, 1, 1, 8, 3, 6, 6, 2, 5, 8, 5, 12, 29, 11, 2, 6, 22, 10, 11, 8]}, {"name": "Server-side request forgery", "values": [0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 2, 0, 1, 4, 15, 6, 6, 11, 34, 25, 9, 12]}, {"name": "All other types", "values": [0, 0, 0, 0, 2, 1, 3, 1, 8, 5, 3, 7, 5, 7, 15, 16, 19, 23, 38, 32, 50, 54, 69]}], "source": "Source: CVE List (CVE Terms of Use), NVD (public domain), OSV / GitHub Advisory Database (CC BY 4.0); sbomify insights live snapshot, 2 Dec 2026. AI-software set and bug types: sbomify classifier and model (machine-generated)"}
{{< /research-chart >}}

The Model Context Protocol (MCP) connects AI agents to tools and data. The first MCP CVE in the data came in May 2025. November 2026 alone had 96, against 5 a year earlier.

More than half are path traversal, command injection or SSRF. Outside AI software, those three make up fewer than 1 in 10 CVEs. The risk is spread thin: 477 different MCP products had a CVE this year, and the most affected, mcp-atlassian, had 35.

## One agent platform, then a long tail

{{< research-chart >}}
{"title": "One agent platform, OpenClaw, has 1 in 8 AI-software CVEs this year; workflow builders, chat UIs and model servers follow", "subtitle": "CVEs published Jan–Nov 2026 per product, with the kind of software. KEV: CVEs in CISA’s Known Exploited Vulnerabilities catalogue", "type": "hbar", "format": "int", "valueLabel": "CVEs", "rows": [{"label": "OpenClaw", "value": 676, "highlight": true, "note": "AI agent framework"}, {"label": "Langflow", "value": 227, "highlight": false, "note": "AI workflow builder; KEV 4"}, {"label": "PraisonAI", "value": 182, "highlight": false, "note": "AI agent framework"}, {"label": "Open WebUI", "value": 158, "highlight": false, "note": "Chat UI"}, {"label": "Flowise", "value": 131, "highlight": false, "note": "AI workflow builder"}, {"label": "vLLM", "value": 120, "highlight": false, "note": "Model serving"}, {"label": "NLTK", "value": 73, "highlight": false, "note": "ML framework"}, {"label": "Hermes Agent", "value": 65, "highlight": false, "note": "AI agent framework"}, {"label": "AutoGPT", "value": 51, "highlight": false, "note": "AI agent framework"}, {"label": "n8n (AI features)", "value": 46, "highlight": false, "note": "AI workflow builder"}, {"label": "MLflow", "value": 44, "highlight": false, "note": "ML framework; KEV 1"}, {"label": "SGLang", "value": 43, "highlight": false, "note": "Model serving"}], "source": "Source: CVE List (CVE Terms of Use), NVD (public domain), OSV / GitHub Advisory Database (CC BY 4.0); sbomify insights live snapshot, 2 Dec 2026. AI-software set and bug types: sbomify classifier and model (machine-generated); CISA KEV (CC0). 622 of OpenClaw's 676 CVEs were assigned by VulnCheck"}
{{< /research-chart >}}

OpenClaw, an AI agent platform, had 676 CVEs this year, most of them assigned by VulnCheck. Langflow, PraisonAI, Open WebUI, Flowise and vLLM follow, each with more than 100.

Fourteen AI-software CVEs have ever been added to CISA’s Known Exploited Vulnerabilities ([KEV](https://insights.sbomify.com/exploited/)) catalogue: six in Langflow, five in LiteLLM and one each in marimo, Ray and MLflow.

Otherwise AI software looks like everything else. This year 0.19% of its CVEs are in KEV, against 0.23% of others. Critical ratings are only slightly more common, 13% against 11%, and the share reachable over the network without logging in is much the same.

## Two in five Python package CVEs

{{< research-chart >}}
{"title": "AI software has 41% of Python package CVEs; generative AI alone doubled its share since 2024, to 32%", "subtitle": "Share of CVEs affecting a PyPI or npm package that are in AI software. 2024: full year; 2025 and 2026: January to November", "type": "column", "format": "pct", "x": ["2024", "Jan–Nov 2025", "Jan–Nov 2026"], "series": [{"name": "PyPI: all AI software", "values": [0.3648, 0.4431, 0.4079]}, {"name": "PyPI: generative AI only", "values": [0.1595, 0.2554, 0.3239]}, {"name": "npm: all AI software", "values": [0.0611, 0.1319, 0.2919]}, {"name": "npm: AI excl. OpenClaw", "values": [0.0611, 0.1319, 0.1591]}], "source": "Source: CVE List (CVE Terms of Use), NVD (public domain), OSV / GitHub Advisory Database (CC BY 4.0); sbomify insights live snapshot, 2 Dec 2026. AI-software set and bug types: sbomify classifier and model (machine-generated). 648 of npm's 2026 AI-software CVEs are OpenClaw"}
{{< /research-chart >}}

AI software now accounts for 41% of CVEs in Python (PyPI) packages, and generative AI alone has doubled its share since 2024. In [npm](https://insights.sbomify.com/ecosystems/npm/) the AI share rose from 6% to 29%, but most of that is OpenClaw. Without it, the share is 16%.

## What software teams should do

- **Know where AI components sit.** LLM frameworks, model servers and MCP SDKs arrive as ordinary packages. An SBOM per release shows which products a new CVE hits.
- **Limit what AI software can reach.** Restrict network, file and command access for agents, MCP servers and workflow builders.
- **Treat MCP servers as dependencies.** Pin versions and track their advisories like any library.
- **Patch the known-exploited first.** Langflow and LiteLLM have CVEs in KEV. Update exposed instances.

sbomify insights publishes a free page for every CVE at [insights.sbomify.com](https://insights.sbomify.com/), with its bug type, whether a fix exists and whether it is known to be exploited. Inside sbomify, it matches vulnerabilities to the products each team ships.
