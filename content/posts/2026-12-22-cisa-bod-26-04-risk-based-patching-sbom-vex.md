---
title: "CISA BOD 26-04: Federal Patching Runs on Exposure, Not CVSS. Your SBOM and VEX Supply the Context."
seo_title: "CISA BOD 26-04 Explained: Risk-Based Patching, KEV, SBOM and VEX"
description: "CISA's BOD 26-04 replaces BOD 22-01 and BOD 19-02 with remediation timelines set by four factors: public exposure, KEV status, automatable exploitation and technical impact. What the directive requires, how the timelines work, and why SBOMs and VEX are how you answer it."
keywords: "BOD 26-04, CISA BOD 26-04, Binding Operational Directive 26-04, Prioritizing Security Updates Based on Risk, BOD 22-01 revoked, BOD 19-02 revoked, KEV, Known Exploited Vulnerabilities, KEV remediation timelines, risk-based patching, vulnerability prioritization, SSVC, Vulnrichment, automatable, technical impact, publicly exposed, forensic triage, CVSS, FCEB, FedRAMP, SBOM, VEX, vulnerability triage, threat modeling"
categories:
  - education
tags: [cisa, kev, vulnerability-management, vex, sbom, compliance]
tldr: "BOD 26-04, issued by CISA on June 10, 2026, revokes BOD 22-01 and BOD 19-02. Federal civilian agencies get a remediation deadline from four questions: is the asset publicly exposed, is the CVE in KEV, can exploitation be automated, and does it give partial or total control. The answers range from three days plus a forensic triage to \"fix on system upgrade\", and CVSS is no longer required for prioritization. Three of the four answers are published per CVE. The fourth, exposure, depends on where the vulnerable code runs, which is the same context our Threatplane post on SBOM and VEX triage argued for. An SBOM tells you whether the CVE is in the asset at all, and VEX records the decision you made."
author:
  display_name: Cowboy Neil
  login: Cowboy Neil
  url: https://sbomify.com
faq:
  - question: "What is CISA BOD 26-04?"
    answer: "BOD 26-04, \"Prioritizing Security Updates Based on Risk\", is a Binding Operational Directive CISA issued on June 10, 2026. It requires Federal Civilian Executive Branch agencies to remediate vulnerabilities within timelines set by four factors: whether the asset is publicly exposed, whether the CVE is in CISA's Known Exploited Vulnerabilities (KEV) Catalog, whether exploitation can be automated, and whether it gives an attacker partial or total control."
  - question: "Does BOD 26-04 replace BOD 22-01?"
    answer: "Yes. BOD 26-04 supersedes and revokes BOD 22-01 (Reducing the Significant Risk of Known Exploited Vulnerabilities) and BOD 19-02 (Vulnerability Remediation Requirements for Internet-Accessible Systems). The KEV Catalog itself stays, and CISA's implementation guidance says the KEV inclusion criteria are unchanged."
  - question: "What are the BOD 26-04 remediation timelines?"
    answer: "Table 1 of the directive sets five outcomes, in calendar days: 3 days plus a forensic triage, 3 days, 14 days, 60 days, and \"fix on system upgrade\". For example, a publicly exposed asset with a KEV-listed, automatable, total-control vulnerability gets 3 days and a forensic triage, while an internal asset with a vulnerability that is not in KEV, not automatable and gives partial control can wait for the next system upgrade."
  - question: "Does BOD 26-04 still use CVSS?"
    answer: "Not as a requirement. CISA's implementation guidance says that by revoking BOD 19-02, federal agencies are no longer required to use CVSS for prioritization, and that CVSS base scores should not be used alone to assess risk. Exploit automation and technical impact come from CISA's Vulnrichment program, which uses SSVC decision points."
  - question: "Does BOD 26-04 apply to software vendors?"
    answer: "Directly, it applies to federal civilian agencies. It does not apply to contractors unless their procurement contract says so, but agencies must review contracts, keep inventories of third-party hosted systems, and work with cloud providers (through the FedRAMP PMO for FedRAMP offerings) so the same requirements are met. Vendors selling to federal agencies should expect their customers to ask for the information the directive needs."
  - question: "Does BOD 26-04 mention SBOMs or VEX?"
    answer: "No. The directive and its implementation guidance do not mention SBOMs or VEX. They are relevant because the directive's timelines only apply once you know a vulnerable component is on an asset, which is what an SBOM answers, and because the decision you make about each finding needs to be recorded, which is what VEX is for."
date: 2026-12-22
slug: cisa-bod-26-04-risk-based-patching-sbom-vex
---

On June 10, 2026, CISA issued [BOD 26-04: Prioritizing Security Updates Based on Risk](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk). It tells U.S. federal civilian agencies how fast to fix a vulnerability based on where it sits and what it lets an attacker do, rather than on its severity score.

In November, in [sbomify and Threatplane: Putting Vulnerabilities in Context](/2026/11/24/sbomify-and-threatplane-partnership/), we made the same argument from the vendor's side, without mentioning the directive. A CVSS score describes a vulnerability, not your system. A CVSS 10 on an internal batch job is less urgent than a CVSS 7 on a public API, and the way to know the difference is to join what is in your software (the SBOM) with where that software runs (the threat model), then write the decision down as a VEX statement.

This post connects the two. It walks through what BOD 26-04 requires, and shows how the SBOM and VEX triage workflow from that post maps onto the directive's deadlines.

Everything below about the directive comes from CISA's directive page and its [implementation guidance](https://www.cisa.gov/news-events/directives/bod-26-04-implementation-guidance-prioritizing-security-updates-based-risk). This is a summary, not legal advice; read the source if you are subject to it.

## What BOD 26-04 Is

BOD 26-04 is a Binding Operational Directive dated June 10, 2026. Like every BOD, it is compulsory for Federal Civilian Executive Branch (FCEB) agencies and covers agency assets in any federal information system. National security systems and certain Department of War and Intelligence Community systems are excluded.

The headline change is what it replaces. In CISA's words, the directive "supersedes and hereby revokes" two earlier directives:

- **BOD 19-02**, Vulnerability Remediation Requirements for Internet-Accessible Systems (2019), which set deadlines by CVSS severity.
- **BOD 22-01**, Reducing the Significant Risk of Known Exploited Vulnerabilities (2021), which created the [KEV Catalog](/2025/12/30/what-is-kev-cisa-known-exploited-vulnerabilities/) and its due dates.

The KEV Catalog stays, and the guidance says its inclusion criteria are unchanged. What changes is how a KEV entry, or any other vulnerability, turns into a deadline.

CISA's reasoning is that attackers exploit unpatched vulnerabilities quickly, and that their use of AI "may further narrow the time defenders have to react between patch release and possible exploitation." Treating every finding as equally urgent spreads defenders too thin. The directive concentrates effort on the findings that are most likely to hurt.

## Four Questions Instead of One Score

Under BOD 26-04, the remediation deadline for a vulnerability on an asset is set by four variables:

1. **Asset exposure:** is the vulnerable asset publicly exposed? The directive defines this as an agency-owned or agency-managed IT resource reachable by unauthenticated or untrusted entities over public networks, wherever it is hosted. If any detection method (CDM, Cyber Hygiene scanning) finds it exposed, the answer is yes.
2. **KEV status:** is the CVE in CISA's KEV Catalog?
3. **Exploit automation:** can an adversary automate every step needed to exploit it?
4. **Technical impact:** does exploitation give the attacker partial control or total control of the asset? Total control includes exploits that "reliably reveal log-in credentials"; denial of service counts as partial.

Automation and technical impact are the SSVC decision points CISA publishes for every CVE through its [Vulnrichment](https://github.com/cisagov/vulnrichment) program. KEV status is public too. Those three answers belong to the CVE: they are the same for everyone.

The first answer is different. Whether an asset is publicly exposed depends entirely on your deployment. That is the half of the question that a CVE feed cannot answer for you.

## The Remediation Timelines

Table 1 of the directive maps every combination of the four answers to a deadline in calendar days:

| Publicly exposed | In KEV | Automatable | Technical impact | Deadline                   |
| ---------------- | ------ | ----------- | ---------------- | -------------------------- |
| Yes              | Yes    | Yes         | Total            | 3 days and forensic triage |
| Yes              | Yes    | Yes         | Partial          | 3 days                     |
| Yes              | Yes    | No          | Total            | 3 days and forensic triage |
| Yes              | Yes    | No          | Partial          | 14 days                    |
| Yes              | No     | Yes         | Total            | 3 days                     |
| Yes              | No     | Yes         | Partial          | 14 days                    |
| Yes              | No     | No          | Total            | 14 days                    |
| Yes              | No     | No          | Partial          | 60 days                    |
| No               | Yes    | Yes         | Total            | 3 days and forensic triage |
| No               | Yes    | Yes         | Partial          | 14 days                    |
| No               | Yes    | No          | Total            | 14 days                    |
| No               | Yes    | No          | Partial          | 14 days                    |
| No               | No     | Yes         | Total            | 60 days                    |
| No               | No     | Yes         | Partial          | 60 days                    |
| No               | No     | No          | Total            | Fix on system upgrade      |
| No               | No     | No          | Partial          | Fix on system upgrade      |

_Source: CISA, BOD 26-04, Table 1: Remediation Timelines._

A few things stand out.

- **Exposure moves the deadline as much as severity does.** The same KEV-listed, non-automatable, total-control vulnerability gets 3 days and a forensic triage on a public asset and 14 days on an internal one.
- **"Fix on system upgrade" is an official answer.** An internal asset with a vulnerability that is not in KEV and cannot be exploited automatically does not need to be patched ahead of its next scheduled major upgrade or rebuild. The guidance says these findings "need not be prioritized". Under BOD 19-02, a high CVSS score would have forced the issue regardless.
- **Forensic triage comes with the worst cases.** Where the deadline says "& forensic triage", agencies must fix or mitigate within three days and also check whether the asset has already been compromised. The guidance suggests a step-by-step timeline from scoping in the first two hours to an escalation decision by 72 hours, but only the triage itself is required.
- **The clock starts early.** Timelines start when CISA adds the vulnerability to KEV, or when the agency has found it on an asset and reported it to its CDM dashboard, whichever comes first.
- **The answer can change.** CISA calls the timelines dynamic. Taking a system off the internet changes "publicly exposed" from yes to no and pushes the deadline back. A new KEV listing pulls it forward.

And CVSS? The guidance is explicit: "By revoking BOD 19-02, the FCEB no longer requires CVSS use for vulnerability prioritization." CVSS base scores, it adds, "should not be used alone to assess risk." We covered why in [What Is CVSS?](/2026/02/05/what-is-cvss-vulnerability-scoring/); it is good to see it in policy.

## What Agencies Must Do, and When

The required actions are phased from the date of issuance:

- **Effective immediately:** review and update vulnerability management policies (covering KEV remediation, roles and responsibilities, internal validation, and reporting to CISA), monitor the KEV Catalog and "aggressively mitigate" in line with its timelines, automate KEV status reporting through the CDM dashboard (or report manually every two weeks), and keep CISA's Cyber Hygiene scanning running, with quarterly attestation of publicly exposed IP addresses and domains.
- **Within 60 days:** update vulnerability management processes to remediate based on CVE data and the KEV Catalog.
- **Within 180 days:** remediate every vulnerability "as quickly as possible and no later than" the Table 1 timelines, continuously identify and tag every asset reachable from outside the agency network (by organization, environment, exposure, and asset type), and make sure every asset in the CDM dashboard lists all its IP addresses, private ones included.

With a June 10 issue date, the 180-day mark fell on December 7, 2026, so the Table 1 timelines are in force for agencies.

CISA has obligations too: maintain KEV, publish vulnerability metadata through Vulnrichment, publish a standardized data schema for asset tagging, and reassess the Table 1 timelines every fiscal year to decide whether they should get shorter.

## If You Sell to the Federal Government

BOD 26-04 binds agencies, not vendors. The directive says it does not apply to contractors "unless directed by the governing procurement contract." But it does not stop at the agency's own servers either:

- Agencies must review their contracts with the Contracting Officer for any changes needed to comply.
- Agencies must keep an inventory of third-party hosted systems, get status updates on them, and ensure they meet the directive.
- For FedRAMP cloud services, agencies work through the FedRAMP PMO; for others, they work directly with the cloud provider so the supporting infrastructure follows the same requirements, with deviations documented.
- For embedded third-party products, the guidance tells agencies to go to the vendor for the patch.

In practice, your federal customers have a deadline for each vulnerability in your product, and the deadline depends on facts only you can tell them quickly: whether a CVE affects your product at all, whether a fix exists, and when it ships.

## Where SBOMs and VEX Come In

It is worth being precise here. The directive and its guidance do not mention SBOMs or VEX at all. Nothing in BOD 26-04 requires either. But every timeline in Table 1 starts from the same assumption: that you know which vulnerabilities are present on which assets. That is the part SBOMs and VEX make fast and defensible.

**The SBOM answers "is it here?"** When CISA adds a CVE to KEV, the clock may already be running. An agency or vendor with current SBOMs can match the vulnerable component against every product and release in minutes, instead of waiting for a scanner sweep or a vendor email. Without an inventory of what is inside the software, the four-question model has nothing to work on. sbomify scans every SBOM you upload and [flags findings that are in the KEV Catalog](/faq/how-do-i-triage-vulnerabilities/), so the entries that carry the shortest deadlines are at the top of the list.

**The threat model answers "is it exposed?"** This is where our [Threatplane post](/2026/11/24/sbomify-and-threatplane-partnership/) comes back in. Three of the four questions are answered per CVE by CISA. The fourth, exposure, is a property of where a component runs. Mapping SBOM components to the assets in a threat model, with their trust boundaries and internet-facing paths, gives you that answer per component, not just per IP address. It is the difference between knowing a host is public and knowing whether the vulnerable library on it sits in the request path.

**VEX answers "what did you decide, and why?"** BOD 26-04 makes some outcomes explicitly acceptable: an internal, non-KEV, non-automatable finding can wait for the next upgrade. That is a decision, and decisions need a record. A [VEX statement](/faq/how-do-i-use-vex/) is the standard, machine-readable way to say a product is `not_affected` (the vulnerable code is not present or not reachable), or that it is affected and the fix is scheduled. For a vendor, a VEX statement shipped alongside the SBOM is the fastest way to tell a federal customer that a newly listed KEV entry does not apply to your product, before their 3-day clock runs out on a question you could have answered. sbomify has supported authoring, uploading and triaging VEX in CycloneDX, OpenVEX and CSAF since [v26.7.1](/2026/07/30/announcing-sbomify-v26-7-1-the-one-that-says-not-affected/).

Put together, the workflow looks like this:

1. **Inventory:** SBOMs for every product and release, kept current.
2. **Match:** new CVEs and KEV additions matched against those SBOMs as they are published.
3. **Enrich:** KEV status, exploit automation and technical impact from CISA; exposure from your threat model or asset tags.
4. **Decide:** apply the Table 1 deadline, or your own policy built on the same logic.
5. **Record:** a VEX statement for each decision, reviewed and signed off by a person, published to customers alongside the SBOM.

None of these steps is new. BOD 26-04 just makes the order of work explicit, and it puts a clock on it.

## Watch: Threat Modeling Meets SBOMs

For a longer conversation on this exact problem, Steve Springett (creator of CycloneDX and Dependency-Track) and Jonny Tyers (founder of Threatplane) joined Viktor Petersson on Nerding Out With Viktor. They cover why a CVSS 10 is not always a 10, why VEX on its own is a "trust me" statement that needs evidence behind it, and how CycloneDX 2.0 will link SBOM components to threat model assets.

{{< video-embed video_id="70h2IxtA6EI" title="Threat Modeling Meets SBOMs with Steve Springett & Jonny Tyers" description="Steve Springett, creator of CycloneDX and Dependency-Track, and Jonny Tyers, founder of Threatplane, on connecting threat models and SBOMs to triage a growing flood of CVEs: why a CVSS 10 is not always a 10, why VEX alone is not enough, and mapping SBOM components to threat model assets in CycloneDX 2.0." upload_date="2026-12-16T06:00:38-08:00" >}}

## Summary

BOD 26-04 retires the CVSS-driven deadlines of BOD 19-02 and the flat KEV due dates of BOD 22-01. In their place is a 16-row table driven by four questions: is the asset publicly exposed, is the CVE in KEV, can exploitation be automated, and does it give partial or total control. The answers range from three days plus a forensic triage to "fix on system upgrade".

CISA answers three of those questions for every CVE. The fourth, exposure, and the question that comes before all of them, whether the vulnerable component is there at all, are yours to answer. SBOMs tell you what is inside each product, a threat model tells you where it is exposed, and VEX records what you decided. If you already triage that way, BOD 26-04 is mostly a deadline table. If you do not, it is a good reason to start.

{{< cta-ready title="Know which KEV entries hit your products, and say so in VEX" >}}
