---
title: "Your VEX Statements Matter More Under CISA's BOD 26-04"
seo_title: "CISA BOD 26-04 Explained for Software Vendors"
description: "How vendors can document whether a CVE affects a release while federal agencies work to meet CISA’s BOD 26-04 deadlines."
keywords: "BOD 26-04, CISA BOD 26-04, Binding Operational Directive 26-04, Prioritizing Security Updates Based on Risk, BOD 22-01 revoked, BOD 19-02 revoked, KEV, KEV remediation timelines, forensic triage, fix on system upgrade, Vulnrichment, SSVC, CVSS, FedRAMP, software vendors, SBOM, VEX, not_affected, threat modeling"
categories:
  - education
tags: [cisa, kev, vulnerability-management, vex, sbom, compliance]
tldr: "Federal civilian agencies may have as little as three calendar days to remediate a vulnerability under BOD 26-04. A release-specific VEX statement gives the agency evidence to assess whether the vulnerability affects the software it runs."
author:
  display_name: Cowboy Neil
  login: Cowboy Neil
  url: https://sbomify.com
faq:
  - question: "What is CISA BOD 26-04?"
    answer: "BOD 26-04, \"Prioritizing Security Updates Based on Risk\", is a Binding Operational Directive CISA issued on June 10, 2026. Federal Civilian Executive Branch agencies must remediate vulnerabilities within deadlines set by four factors: whether the asset is publicly exposed, whether the CVE is in CISA's Known Exploited Vulnerabilities (KEV) Catalog, whether exploitation can be automated, and whether it gives an attacker partial or total control."
  - question: "Does BOD 26-04 replace BOD 22-01?"
    answer: "Yes. BOD 26-04 supersedes and revokes BOD 22-01 (Reducing the Significant Risk of Known Exploited Vulnerabilities) and BOD 19-02 (Vulnerability Remediation Requirements for Internet-Accessible Systems). The KEV Catalog stays, and CISA's implementation guidance says the KEV inclusion criteria are unchanged."
  - question: "Does BOD 26-04 still use CVSS?"
    answer: "Not as a requirement. CISA's implementation guidance says that by revoking BOD 19-02, federal agencies are no longer required to use CVSS for prioritization, and that CVSS base scores should not be used alone to assess risk."
  - question: "Does BOD 26-04 apply to software vendors?"
    answer: "BOD 26-04 applies to contractors only if their procurement contract requires it. Agencies remain responsible for compliance on third-party hosted systems and work through the FedRAMP PMO for FedRAMP cloud services."
date: 2026-12-22
slug: cisa-bod-26-04-risk-based-patching-sbom-vex
---

In November we wrote about [how we use SBOMs and threat models to triage vulnerabilities with Threatplane](/2026/11/24/sbomify-and-threatplane-partnership/). Suppose a scanner flags an image library in your SBOM. The bug is in the TIFF decoder. You ship the library with TIFF support compiled out.

We'd publish that build detail in a [VEX statement](/faq/how-do-i-use-vex/) alongside the SBOM for that release. Otherwise every customer who gets the same scanner finding has to ask you how you built the library.

## Federal remediation deadlines

CISA issued [BOD 26-04, "Prioritizing Security Updates Based on Risk"](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk) on June 10, 2026. The 180-day implementation period ended on December 7. The directive revoked BOD 22-01 and BOD 19-02. Federal Civilian Executive Branch agencies no longer have to use [CVSS](/2026/02/05/what-is-cvss-vulnerability-scoring/) to prioritize fixes.

Agencies determine whether an asset is publicly exposed. CISA publishes data on [Known Exploited Vulnerabilities (KEV)](/2025/12/30/what-is-kev-cisa-known-exploited-vulnerabilities/), exploit automation and technical impact through [Vulnrichment](https://github.com/cisagov/vulnrichment).

Under rows 1 and 9 of [CISA's Table 1](https://www.cisa.gov/sites/default/files/2026-06/BOD_26-04_Table_1_Remediation_Timelines_0.png), agencies have three calendar days to remediate a KEV vulnerability if an attacker can automate exploitation and gain total control. Both rows require forensic triage.

| Publicly exposed | In KEV | Automatable | Technical impact | Deadline                   |
| ---------------- | ------ | ----------- | ---------------- | -------------------------- |
| Yes              | Yes    | Yes         | Total            | 3 days and forensic triage |
| No               | Yes    | Yes         | Total            | 3 days and forensic triage |
| No               | No     | No          | Total or partial | Fix on system upgrade      |

The remediation period starts when CISA adds the vulnerability to KEV or when the agency identifies it on an asset and updates the Continuous Diagnostics and Mitigation dashboard, whichever happens first.

## Documenting the affected builds

CISA directs agencies to contact the vendor for patches to embedded third-party software. BOD 26-04 requires neither an SBOM nor a VEX statement.

For the build without TIFF support, we'd mark the CVE `not_affected` and include the build flag that excluded the decoder. If we also shipped a build with the vulnerable decoder enabled and reachable through file uploads, we'd mark that build `affected` and tell customers which release contains the fix.

A threat model helps trace how an uploaded file gets to the decoder. For example, a public web server might pass the file to an internal worker for resizing. The agency can use that data flow to check which asset processes the file and assess its exposure.

sbomify flags KEV findings when it scans your SBOMs, and it has supported VEX authoring and triage since [v26.7.1](/2026/07/30/announcing-sbomify-v26-7-1-the-one-that-says-not-affected/).

## Steve Springett and Jonny Tyers on threat models and SBOMs

{{< video-embed video_id="70h2IxtA6EI" title="Threat Modeling Meets SBOMs with Steve Springett & Jonny Tyers" description="Steve Springett, creator of CycloneDX and Dependency-Track, and Jonny Tyers, founder of Threatplane, on connecting threat models and SBOMs to triage a growing flood of CVEs: why a CVSS 10 is not always a 10, why VEX alone is not enough, and mapping SBOM components to threat model assets in CycloneDX 2.0." upload_date="2026-12-16T06:00:38-08:00" >}}

{{< cta-ready title="Ship VEX with your SBOMs" >}}
