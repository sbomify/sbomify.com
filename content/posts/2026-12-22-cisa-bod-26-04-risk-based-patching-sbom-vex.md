---
title: "Your VEX Statements Matter More Under CISA's BOD 26-04"
seo_title: "CISA BOD 26-04 Explained for Software Vendors"
description: "CISA's BOD 26-04 sets federal patch deadlines from exposure, KEV status, automation and impact instead of CVSS. The directive never mentions VEX, but for vendors selling to agencies, a VEX statement can decide which deadline their customer is on."
keywords: "BOD 26-04, CISA BOD 26-04, Binding Operational Directive 26-04, Prioritizing Security Updates Based on Risk, BOD 22-01 revoked, BOD 19-02 revoked, KEV, KEV remediation timelines, forensic triage, fix on system upgrade, Vulnrichment, SSVC, CVSS, FedRAMP, software vendors, SBOM, VEX, not_affected, threat modeling"
categories:
  - education
tags: [cisa, kev, vulnerability-management, vex, sbom, compliance]
tldr: "CISA issued BOD 26-04 on June 10, 2026. It revokes BOD 22-01 and BOD 19-02 and gives federal civilian agencies a patch deadline for each vulnerability based on four things: whether the asset is publicly exposed, whether the CVE is in KEV, whether exploitation can be automated, and whether it gives partial or total control. Deadlines run from 3 days plus a forensic triage down to fix on system upgrade. The directive does not mention SBOMs or VEX, but every deadline assumes the agency knows the vulnerable code is really in the product. If you sell software to agencies, a VEX statement is how you answer that before their clock runs out."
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
    answer: "Not directly. It does not apply to contractors unless their procurement contract says so. But agencies must keep third-party hosted systems in line with it, work through the FedRAMP PMO for FedRAMP cloud services, and go to the vendor for patches to embedded third-party products, so vendors selling to agencies will be asked for the answers the directive needs."
date: 2026-12-22
slug: cisa-bod-26-04-risk-based-patching-sbom-vex
---

On June 10, 2026, CISA issued [BOD 26-04, "Prioritizing Security Updates Based on Risk"](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk). It revokes BOD 22-01, the directive that created the [KEV Catalog](/2025/12/30/what-is-kev-cisa-known-exploited-vulnerabilities/), and BOD 19-02, which tied federal patch deadlines to CVSS severity. Agencies had 180 days to get there, and that ran out on December 7. Agencies are now held to the new deadlines.

The deadline for a vulnerability on an asset comes from four questions. Is the asset publicly exposed? Is the CVE in KEV? Can an attacker automate the exploit? Does it give them partial or total control? CISA answers the last three for every CVE through its [Vulnrichment](https://github.com/cisagov/vulnrichment) program. The first depends on how the agency deployed the software, and no feed can tell you that.

Here is our view. The directive is written for agencies, but if you sell software to them, you decide how much of it lands on your customer. Some of their deadlines will start from findings that a VEX statement from you could have closed.

## The rows vendors should know

[CISA's Table 1](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk) has 16 rows. These are the ones worth remembering:

| Publicly exposed | In KEV | Automatable | Technical impact | Deadline                   |
| ---------------- | ------ | ----------- | ---------------- | -------------------------- |
| Yes              | Yes    | Yes         | Total            | 3 days and forensic triage |
| No               | Yes    | Yes         | Total            | 3 days and forensic triage |
| No               | No     | No          | Total or partial | Fix on system upgrade      |

The first row is what anyone would expect. The second is the one people miss. Being on an internal network buys an agency nothing when the CVE is in KEV, automatable and gives total control. They get three days, and they also have to run a forensic triage to check whether the box was already compromised.

The last row is the change we like most. An internal asset with a vulnerability that is not in KEV and can't be exploited automatically can wait for its next scheduled upgrade, and CISA's guidance says these findings "need not be prioritized". Under BOD 19-02, a high CVSS score would have forced the patch anyway. The guidance is blunt about it: "By revoking BOD 19-02, the FCEB no longer requires CVSS use for vulnerability prioritization." We made the case against sorting by CVSS alone in [What Is CVSS?](/2026/02/05/what-is-cvss-vulnerability-scoring/), so it's good to see it in federal policy.

The clock starts when CISA adds a CVE to KEV or when the agency finds it on an asset, whichever comes first. A KEV listing for a library inside your product can start a three-day clock at your customer before you have read the advisory.

## Where vendors come in

BOD 26-04 does not apply to contractors unless the procurement contract says it does. That doesn't get you off the hook. Agencies have to keep their third-party hosted systems in line with the directive, and FedRAMP cloud services go through the FedRAMP PMO. For third-party products embedded in something they bought, CISA's guidance tells agencies to go to the vendor for the patch. That's you.

The directive never mentions SBOMs or VEX. It doesn't need to. Every row in Table 1 assumes the agency knows the vulnerable code is actually on the asset, and those findings usually come from scanners matching component versions. A scanner flags a library your product ships but never calls just as loudly as one in your request path. Each of those matches is a deadline for your customer until somebody says otherwise.

That somebody should be you, in a [VEX statement](/faq/how-do-i-use-vex/). A `not_affected` status with a justification, published with the SBOM for that release, takes the finding off the agency's list. An `affected` status with a fix date tells them which row they're on and when it ends. If you publish neither, the safe thing for them is to assume the worst row and email your support team.

## Exposure is the hard part

Exposure is the question CISA can't answer for anyone. In November we wrote about [partnering with Threatplane](/2026/11/24/sbomify-and-threatplane-partnership/) to answer it per component. Map the components in your SBOM to the assets in a threat model and you know which ones sit behind an internet-facing request path and which ones run in an isolated batch job. That post didn't mention BOD 26-04, but it's the same logic CISA had written into federal policy five months earlier. A vendor with that mapping writes better VEX. An agency with it can tell a 3-day row from a 14-day row without guessing.

sbomify flags KEV findings when it scans your SBOMs, and it has supported VEX authoring and triage since [v26.7.1](/2026/07/30/announcing-sbomify-v26-7-1-the-one-that-says-not-affected/).

## Steve Springett and Jonny Tyers on threat models and SBOMs

Steve Springett and Jonny Tyers went through this on Nerding Out With Viktor, including why a VEX statement on its own is a "trust me" unless there's evidence behind it. It's worth the hour.

{{< video-embed video_id="70h2IxtA6EI" title="Threat Modeling Meets SBOMs with Steve Springett & Jonny Tyers" description="Steve Springett, creator of CycloneDX and Dependency-Track, and Jonny Tyers, founder of Threatplane, on connecting threat models and SBOMs to triage a growing flood of CVEs: why a CVSS 10 is not always a 10, why VEX alone is not enough, and mapping SBOM components to threat model assets in CycloneDX 2.0." upload_date="2026-12-16T06:00:38-08:00" >}}

{{< cta-ready title="Ship VEX with your SBOMs" >}}
