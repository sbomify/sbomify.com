---
title: "Monthly AI-credited CVEs rose nearly 25-fold this year, but remain a small part of the surge"
description: "AI finders are now credited on most new CVEs at curl, Bouncy Castle and other core projects. They work on libraries and databases, and barely touch network devices or industrial systems."
date: 2026-12-02
data_to: "1 December 2026"
slug: ai-credited-cves-2026
weight: 3
keywords:
  - "AI vulnerability research"
  - "AI-found CVEs"
  - "CVE credits"
  - "sbomify insights"
stats:
  - value: "710"
    label: "AI-credited CVEs in November, up from 29 in January"
  - value: "2,440"
    label: "CVEs crediting an AI finder this year"
  - value: "3.6<em>%</em>"
    label: "Share of 2026's extra CVEs that credit AI"
  - value: "0"
    label: "AI finders in 1,519 credited IoT and industrial CVEs"
lede: "CVEs that credit an AI tool or AI-first research team as the finder rose from 29 in January to 710 in November. Yet they are a small part of this year's surge: 3.6% of the extra CVEs published in 2026."
key_findings:
  - "AI credits rose nearly 25-fold in ten months, and the CVE numbering authorities (CNAs) publishing them grew from 18 to 47."
  - "The rise is broad: without the two largest publishers, the monthly count still grew more than elevenfold."
  - "AI-credited CVEs are 3.6% of this year's extra CVEs, a floor, because most CVEs credit no one."
  - "At Bouncy Castle, [curl](https://insights.sbomify.com/products/haxx/curl/), JFrog and LibreOffice, most of this year's CVEs credit an AI finder."
  - "AI finders favour memory-safety bugs in libraries and databases, and barely touch network, IoT or industrial devices."
methodology:
  - label: "Data"
    text: "CVEs, publication dates, CNAs, CVSS scores and classifier labels come from the sbomify insights live snapshot of 2 December 2026, 04:01 UTC. Credits are not in that snapshot. They come from the CVE List as of 1 December 2026, which covers records published to 30 November, so December is left out of every figure. Comparisons are January to November 2026 (107,083 CVEs) against the same months of 2025 (42,657)."
  - label: "Sources and licences"
    text: "CVE records, CNA credits, descriptions and CNA-supplied CWE ids: the CVE List (CVE Terms of Use). CVSS scores as published by the CNA or by NVD (NVD is a US Government work in the public domain; CVSS is a FIRST specification). CWE names: MITRE's CWE list (CWE Terms of Use). Known-exploited status: CISA's Known Exploited Vulnerabilities catalogue (CC0 1.0). No EPSS data is used."
  - label: "What counts as AI-credited"
    text: "A CVE whose credits name an AI tool, AI model or AI-first research team in a finding role: finder, reporter, tool, analyst, coordinator, other or untyped. We matched credits with a pattern checked by hand. It covers Anthropic and Claude, OpenAI, Codex and GPT models, Google Big Sleep and Gemini, AISLE, Manus, Wordfence Prism, XBOW, depthfirst, ZeroPath, ZAST.AI, Fluid Attacks' AI SAST scanner, Tenzai, CodeAnt AI and other AI-first firms. We removed 59 matches that named people or unrelated firms. We left out 330 credits on 329 CVEs that could not be confirmed as AI, such as QNAP's \"Coral\", QClawer, OpenSec Intelligence and Wordfence Argus; counting them gives the 3.8% upper figure. Wordfence Prism and Manus are treated as AI tools. Credits to OpenAI or Anthropic staff count as that family even where no tool is named. Each CVE has one main family. AI credited as developer or reviewer of a fix is counted separately, not as a finder."
  - label: "Classifier"
    text: "Vulnerability types, component types and fix types come from sbomify's own classification model. They are machine-generated analysis, not fact. CVEs from October and November 2026 not yet labelled on the live site were labelled for this analysis with the same model. All 2,440 AI-credited CVEs and 104,637 of 104,643 other 2026 CVEs carry a label, and shares are over labelled CVEs. \"Same CNAs\" comparisons weight other CVEs to match the AI-credited CVEs' mix of CNAs. We checked the memory-safety finding against CNA-supplied CWE ids (memory-safety CWEs: 119, 120, 121, 122, 125, 787, 416, 415, 476, 190, 191, 401, 789, 824, 908). \"Credited\" means the CVE record carries any credit. An old id year means the year in the CVE id is earlier than the year of publication."
  - label: "Limits"
    text: "Credits under-count AI use. Most CVEs credit no one and the Linux CNA credits no one at all, so the share of the surge is a floor and cannot be scaled up. The kernel description count is a minimum, because wording varies. The project figures describe projects picked for their AI credits. The differences in vulnerability type hold only once the mix of CNAs is controlled for. Eight AI-credited CVEs are in CISA's Known Exploited Vulnerabilities catalogue; that is too few to say anything about exploitation. No individual researcher is named; organisations and tools are named as they appear in credits."
insights_links:
  - label: "curl CVEs"
    url: https://insights.sbomify.com/products/haxx/curl/
  - label: "FFmpeg CVEs"
    url: https://insights.sbomify.com/products/ffmpeg/ffmpeg/
  - label: "Linux kernel CVEs"
    url: https://insights.sbomify.com/products/linux/linux-kernel/
  - label: "Cross-site scripting CVEs"
    url: https://insights.sbomify.com/types/xss/
  - label: "Use-after-free CVEs"
    url: https://insights.sbomify.com/types/use-after-free/
  - label: "Server-side request forgery CVEs"
    url: https://insights.sbomify.com/types/ssrf/
  - label: "Command injection CVEs"
    url: https://insights.sbomify.com/types/command-injection/
  - label: "Every CVE published in 2026"
    url: https://insights.sbomify.com/years/2026/
  - label: "CVEs by bug type"
    url: https://insights.sbomify.com/types/
  - label: "Vulnerabilities by package registry"
    url: https://insights.sbomify.com/ecosystems/
---

## From 29 a month to 710

The rise came in steps. Wordfence's AI tool, Prism, began to appear in WordPress plugin credits in volume in July. Credits to the AI agent Manus followed from August. In November, credits naming Anthropic or Claude reached 164 CVEs, and credits to the AI security firm AISLE reached 205. November includes one AISLE batch of 118 [FFmpeg](https://insights.sbomify.com/products/ffmpeg/ffmpeg/) CVEs, but without each month's largest batch it would still have 592.

{{< research-chart >}}
{"title": "AI-credited CVEs rose from 29 in January to 710 in November", "subtitle": "CVEs published each month whose credits name an AI tool, model or AI-first research team as the finder, 2026 against the same month of 2025. November includes one batch of 118 FFmpeg CVEs (9 November).", "type": "line", "x": ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"], "area": true, "series": [{"name": "2026", "values": [29, 35, 63, 53, 72, 106, 222, 303, 281, 566, 710], "highlight": true}, {"name": "Same month 2025", "values": [0, 0, 1, 0, 1, 1, 43, 39, 20, 20, 10], "context": true}], "annotations": [{"x": "2026-07", "label": "Wordfence Prism scales up"}], "format": "int", "source": "Source: CVE List credits (CVE Terms of Use), sbomify insights live snapshot 2 Dec 2026; AI credits matched by sbomify's audited pattern. December 2026 (one day) excluded."}
{{< /research-chart >}}

No single finder owns the rise. Six AI families each account for between 221 and 545 CVEs this year, and 70 CNAs published at least one. Leave out Wordfence and VulnCheck, the two largest publishers, and the count still climbs from 27 in January to 316 in November.

{{< research-chart >}}
{"title": "Six AI families each account for hundreds of this year's CVEs", "subtitle": "AI-credited CVEs per month by the AI family named in the credit, January to November 2026. One Google Big Sleep CVE is counted in Other.", "type": "column", "stacked": true, "x": ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"], "series": [{"name": "Anthropic / Claude", "values": [0, 22, 8, 17, 8, 31, 13, 45, 71, 127, 164], "color": "--s1"}, {"name": "OpenAI", "values": [0, 0, 0, 1, 2, 3, 34, 46, 10, 57, 68], "color": "--s7"}, {"name": "AISLE", "values": [18, 5, 17, 11, 19, 14, 34, 57, 58, 63, 205], "color": "--s3"}, {"name": "Wordfence Prism", "values": [0, 0, 0, 1, 1, 13, 119, 71, 72, 129, 139], "color": "--s4"}, {"name": "Manus", "values": [0, 0, 0, 0, 0, 0, 2, 39, 28, 133, 78], "color": "--s5"}, {"name": "Other AI firms", "values": [11, 8, 38, 23, 42, 45, 20, 45, 42, 57, 56], "color": "--s6"}], "format": "int", "source": "Source: CVE List credits (CVE Terms of Use), sbomify insights live snapshot 2 Dec 2026; AI credits matched by sbomify's audited pattern"}
{{< /research-chart >}}

## A small part of a bigger surge

From January to November, 64,426 more CVEs were published than a year earlier. About 2,300 of those extra records credit an AI finder: 3.6%, or 3.8% if unverified AI-like credits are counted.

That is a floor, not an estimate. More than half of this year's CVEs credit no one at all, and the data cannot show how much AI use goes uncredited.

{{< research-chart >}}
{"title": "About 4 in every 100 of 2026's extra CVEs credit an AI finder", "subtitle": "January to November 2026 brought 64,426 more CVEs than a year earlier; 2,305 more of them credit an AI finder. Each square is 1% of the extra CVEs.", "type": "waffle", "total": 100, "format": "dec1", "parts": [{"label": "AI-credited (3.6%)", "value": 3.6}], "restLabel": "No AI credit (most CVEs credit no one)", "source": "Source: CVE List credits (CVE Terms of Use), sbomify insights live snapshot 2 Dec 2026; AI credits matched by sbomify's audited pattern. A floor, not an estimate: credits under-count AI use."}
{{< /research-chart >}}

The [Linux kernel](https://insights.sbomify.com/products/linux/linux-kernel/) shows what the credits miss. Its CNA published 10,042 CVEs this year and credited no one. Yet 57 kernel records say in the description that XBOW, AI-assisted review or an AI model found the bug. AI also works on fixes: 159 CVEs this year credit an AI as developer or reviewer of the fix, 143 of them from CIRCL, which credits a Claude model with fixes to MISP.

## The main finder at core projects

At some core open-source projects, AI finders are now credited on most new CVEs. Bouncy Castle published 79 CVEs this year, up from 6, and 53 credit an AI finder. curl published 70, up from 9, and 40 credit AI. These projects were picked for their AI credits, so they show where AI finders work, not a rate for open source as a whole.

{{< research-chart >}}
{"title": "At Bouncy Castle, curl, JFrog and LibreOffice, most of this year's CVEs credit an AI finder", "subtitle": "Share of each CNA's CVEs from January to November 2026 that credit an AI finder (CNAs with 50+ CVEs and 20+ AI-credited). Fluid Attacks is a security firm crediting its own AI scanner.", "type": "hbar", "format": "pct", "valueLabel": "AI-credited share of the CNA's 2026 CVEs", "rows": [{"label": "Bouncy Castle", "value": 0.671, "highlight": true, "note": "(53 of 79)"}, {"label": "Fluid Attacks", "value": 0.602, "highlight": false, "note": "(50 of 83)"}, {"label": "curl", "value": 0.571, "highlight": true, "note": "(40 of 70)"}, {"label": "JFrog", "value": 0.528, "highlight": true, "note": "(38 of 72)"}, {"label": "LibreOffice", "value": 0.51, "highlight": true, "note": "(26 of 51)"}, {"label": "OpenSSL", "value": 0.403, "highlight": false, "note": "(31 of 77)"}, {"label": "FreeBSD", "value": 0.304, "highlight": false, "note": "(24 of 79)"}, {"label": "Concrete CMS", "value": 0.274, "highlight": false, "note": "(32 of 117)"}, {"label": "wolfSSL", "value": 0.239, "highlight": false, "note": "(22 of 92)"}, {"label": "PostgreSQL", "value": 0.209, "highlight": false, "note": "(45 of 215)"}, {"label": "Apache", "value": 0.172, "highlight": false, "note": "(277 of 1,615)"}, {"label": "Red Hat", "value": 0.132, "highlight": false, "note": "(201 of 1,519)"}, {"label": "Mozilla", "value": 0.128, "highlight": false, "note": "(140 of 1,090)"}, {"label": "Wordfence", "value": 0.128, "highlight": false, "note": "(556 of 4,357)"}], "source": "Source: CVE List credits (CVE Terms of Use), sbomify insights live snapshot 2 Dec 2026; AI credits matched by sbomify's audited pattern"}
{{< /research-chart >}}

## Libraries and databases, not routers

AI finders work on the components other software is built from. Among 2026 CVEs that credit a finder, about 1 in 6 database CVEs and 1 in 8 library CVEs credit an AI. In libraries the share rose from 3.7% in January to 11.6% in November.

Devices are the gap. Network, IoT and industrial CNAs credit a finder on more than half of their CVEs, yet only 9 of 2,921 credited network-device CVEs name an AI, and none of 1,519 credited IoT and industrial-control CVEs do.

{{< research-chart >}}
{"title": "AI finders work on databases and libraries, and barely touch network devices, IoT or industrial systems", "subtitle": "Of 2026 CVEs that credit anyone, the share crediting an AI finder, by component type (types with 300+ credited CVEs). The kernel is left out: the Linux CNA credits no one.", "type": "hbar", "format": "pct1", "valueLabel": "AI-credited share of credited CVEs", "rows": [{"label": "Database", "value": 0.1762, "highlight": true, "note": "(74 of 420)"}, {"label": "Library", "value": 0.1297, "highlight": true, "note": "(674 of 5,198)"}, {"label": "Browser", "value": 0.128, "highlight": false, "note": "(139 of 1,086)"}, {"label": "Operating system", "value": 0.104, "highlight": false, "note": "(57 of 548)"}, {"label": "Server software", "value": 0.0795, "highlight": false, "note": "(303 of 3,812)"}, {"label": "CMS plugin", "value": 0.0413, "highlight": false, "note": "(583 of 14,110)"}, {"label": "Desktop application", "value": 0.041, "highlight": false, "note": "(94 of 2,292)"}, {"label": "Container or infrastructure", "value": 0.0373, "highlight": false, "note": "(19 of 510)"}, {"label": "Web application", "value": 0.0335, "highlight": false, "note": "(386 of 11,525)"}, {"label": "Developer tool", "value": 0.028, "highlight": false, "note": "(59 of 2,110)"}, {"label": "Cloud service", "value": 0.0092, "highlight": false, "note": "(4 of 436)"}, {"label": "Network device", "value": 0.0031, "highlight": false, "note": "(9 of 2,921)"}, {"label": "Industrial control system", "value": 0.0, "highlight": false, "note": "(0 of 553)"}, {"label": "IoT or embedded device", "value": 0.0, "highlight": false, "note": "(0 of 966)"}], "source": "Source: CVE List credits (CVE Terms of Use), sbomify insights live snapshot 2 Dec 2026; AI credits matched by sbomify's audited pattern; classifier: sbomify insights model (machine-generated)."}
{{< /research-chart >}}

## Memory-safety bugs over authorisation flaws

Wordfence Prism's heavy output of [cross-site scripting](https://insights.sbomify.com/types/xss/) reports skews a raw comparison, so sbomify compared AI-credited CVEs with other CVEs from the same CNAs. AI finds are 2.6 times as likely to be null-pointer dereferences and 1.9 times as likely to be [use-after-free](https://insights.sbomify.com/types/use-after-free/) bugs. They are about 30% less likely to be missing-authorisation, [server-side request forgery](https://insights.sbomify.com/types/ssrf/) or [command-injection](https://insights.sbomify.com/types/command-injection/) flaws. The CNAs' own weakness codes (CWE ids), which involve no model, agree: 23% of AI-credited CVEs with a CWE carry a memory-safety one, against 18% of others.

{{< research-chart >}}
{"title": "AI finds lean towards memory-safety bugs and away from authorisation, SSRF and command-injection flaws", "subtitle": "How often each bug type appears among AI-credited CVEs compared with other CVEs from the same CNAs (1× = same rate), January to November 2026. The five highest and five lowest, among types with 20+ AI-credited CVEs.", "type": "hbar", "format": "x", "valueLabel": "AI-credited vs same-CNA rate", "ghostLabel": "Same rate (1×)", "rows": [{"label": "Null pointer dereference", "value": 2.56, "ghost": 1, "highlight": true, "note": "(n=59)", "tip": "AI-credited share 2.4%; same-CNA share 0.9%"}, {"label": "Use after free", "value": 1.89, "ghost": 1, "highlight": true, "note": "(n=128)", "tip": "AI-credited share 5.3%; same-CNA share 2.8%"}, {"label": "Weak cryptography", "value": 1.5, "ghost": 1, "highlight": false, "note": "(n=49)", "tip": "AI-credited share 2.0%; same-CNA share 1.4%"}, {"label": "Memory corruption", "value": 1.5, "ghost": 1, "highlight": true, "note": "(n=307)", "tip": "AI-credited share 12.7%; same-CNA share 8.4%"}, {"label": "SQL injection", "value": 1.49, "ghost": 1, "highlight": false, "note": "(n=139)", "tip": "AI-credited share 5.7%; same-CNA share 3.9%"}, {"label": "Code injection", "value": 0.72, "ghost": 1, "highlight": false, "note": "(n=52)", "tip": "AI-credited share 2.1%; same-CNA share 3.0%"}, {"label": "Missing authorisation", "value": 0.71, "ghost": 1, "highlight": false, "note": "(n=263)", "tip": "AI-credited share 10.8%; same-CNA share 15.2%"}, {"label": "Server-side request forgery", "value": 0.7, "ghost": 1, "highlight": false, "note": "(n=46)", "tip": "AI-credited share 1.9%; same-CNA share 2.7%"}, {"label": "Unsafe deserialisation", "value": 0.69, "ghost": 1, "highlight": false, "note": "(n=22)", "tip": "AI-credited share 0.9%; same-CNA share 1.3%"}, {"label": "Command injection", "value": 0.67, "ghost": 1, "highlight": false, "note": "(n=39)", "tip": "AI-credited share 1.6%; same-CNA share 2.4%"}], "source": "Source: CVE List credits (CVE Terms of Use), sbomify insights live snapshot 2 Dec 2026; AI credits matched by sbomify's audited pattern; classifier: sbomify insights model (machine-generated)"}
{{< /research-chart >}}

Each finder has its own fingerprint. Nearly a third of OpenAI's CVEs are use-after-free bugs, and almost half of all its CVEs are at Mozilla. About half of AISLE's are [memory corruption](https://insights.sbomify.com/types/memory-corruption/) or [denial of service](https://insights.sbomify.com/types/denial-of-service/). Prism finds web flaws in WordPress plugins. AI-credited CVEs are also new bugs, not old ones under new ids: under 1% reuse an old id year, against 7.5% of others. They are less often critical, and most are fixed by an upgrade.

{{< research-chart >}}
{"title": "Each AI finder has its own fingerprint: OpenAI on use-after-free, AISLE on memory and crash bugs, Wordfence Prism on web flaws", "subtitle": "Bug-type mix of each AI family's CVEs, January to November 2026, as a share of the family's CVEs. Read down each column; eight most common types.", "type": "heatmap", "format": "pct", "valueLabel": "Share of the family's CVEs", "x": ["Anthropic / Claude", "Wordfence Prism", "Other AI firms", "OpenAI", "Manus", "AISLE"], "y": ["Memory corruption", "Use after free", "Null pointer dereference", "Denial of service", "Cross-site scripting", "SQL injection", "Missing authorisation", "Security feature bypass"], "values": [[0.18, 0, 0.073, 0.195, 0.007, 0.289], [0.075, 0, 0.021, 0.308, 0, 0.028], [0.014, 0, 0.005, 0.014, 0.007, 0.096], [0.121, 0, 0.06, 0.014, 0.161, 0.2], [0.026, 0.418, 0.189, 0.009, 0.071, 0.012], [0.016, 0.18, 0.044, 0, 0.05, 0.004], [0.059, 0.196, 0.117, 0.109, 0.168, 0.024], [0.115, 0, 0.034, 0.068, 0.054, 0.04]], "source": "Source: CVE List credits (CVE Terms of Use), sbomify insights live snapshot 2 Dec 2026; AI credits matched by sbomify's audited pattern; classifier: sbomify insights model (machine-generated)"}
{{< /research-chart >}}

## What software teams should do

- **Expect more reports in the components you build on.** An SBOM for each release traces a new library CVE to the products that ship it.
- **Keep upgrade paths short.** Most AI-credited CVEs are fixed by moving to a newer version.
- **Do not read a quiet category as a safe one.** Few AI credits in devices shows where AI finders work, not that the bugs are absent.
- **Judge each CVE on its own.** Who found a bug does not say whether it affects you. sbomify insights shows the fix and exploit status for every CVE and, inside sbomify, matches CVEs to the products you ship.
