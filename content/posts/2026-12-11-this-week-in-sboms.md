---

title: "This Week in SBOMs: HashiCorp's CI Breach, PURL and VERS Become Ecma Standards, and an Unpatched orjson"
description: "SBOM news for 5 to 11 December 2026: HashiCorp's CI compromise and HCP Terraform suspension, a compromised zotero-mcp-server release on PyPI, unpatched orjson flaws, glibc, Linux, Node.js, Go, curl, Samba and Apache httpd fixes, Vite and TeamCity in KEV, the Commission's CRA conformity-assessment FAQ, France and Ireland on NIS2, AI functional bills of materials in the House NDAA, ECMA-427 second edition and ECMA-436 VERS, and Dependency-Track v4 reaching end-of-life."
keywords: "This Week in SBOMs, SBOM news, HashiCorp CI compromise, HCSEC-2026-64, HCP Terraform, zotero-mcp-server, MAL-2026-21771, orjson, meteorjson, glibc, CVE-2026-136270, Linux kernel, CVE-2026-143532, Node.js security release, Go 1.27.5, curl 8.24.0, Samba, Apache httpd 2.4.72, Vite, CVE-2026-140097, CISA KEV, CRA conformity assessment FAQ, notified bodies, NIS2, France resilience bill, Ireland National Cyber Security Bill, NDAA, AI functional bill of materials, AIBOM, NSPM-19, ECMA-427, ECMA-436, VERS, PURL, Dependency-Track, SPDX, CycloneDX, CBOM"
categories:
  - news
tags: [sbom, this-week-in-sboms, supply-chain, ci-cd, terraform, pypi, python, linux, glibc, nodejs, go, kev, cra, nis2, aibom, cbom, purl, vers, spdx, cyclonedx, vex]
tldr: "HashiCorp found malicious activity in its CI on 5 December, paused releases, and on 9 December suspended HCP Terraform after finding unauthorised access there; it says published releases and its own providers verified as authentic. A compromised maintainer account pushed a malicious zotero-mcp-server release to PyPI, and orjson's critical flaws were disclosed with no upstream fix. glibc, Linux, Node.js, Go, curl, Samba and Apache httpd all shipped security fixes, and Vite and TeamCity joined KEV. The Commission published a CRA conformity-assessment FAQ, France's NIS2 bill cleared its joint committee, the House NDAA text asks DoD contractors for machine-readable AI functional bills of materials, and the Ecma General Assembly approved PURL's second edition and VERS as ECMA-436."
author:
  display_name: Cowboy Neil
  login: Cowboy Neil
  url: https://sbomify.com
date: 2026-12-11
slug: this-week-in-sboms-2026-12-11
---

This marks the eighth edition of **This Week in SBOMs**, spanning **Saturday 5 December to Friday 11 December 2026**. [The previous week](/2026/12/04/this-week-in-sboms-2026-12-04/) focused on cryptography; this time we return to build pipelines and to the fundamental query every SBOM prompts: who created this artifact, and is it verifiable? Additionally, Friday coincided with exactly one year prior to the enforcement of the core requirements of the [Cyber Resilience Act](/compliance/eu-cra/) on 11 December 2027.

## The big one: HashiCorp's CI compromise

HashiCorp's advisory [HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844) states that on **5 December** it "identified malicious activity involving our CI systems". By 7 December, the company halted new releases and instructed users to utilise dependency lock files for pinning, restricting downloads to official sources and avoid automated updates. StepSecurity's [timeline](https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline), along with Aikido and SafeDep, indicates two valid HashiCorp bot accounts were utilised to push branches containing secret-exfiltration workflows to 12 repositories, such as Vault, Packer, and the principal cloud Terraform providers. HashiCorp has not confirmed this account.

The update on 8 December noted the investigation "did not identify evidence" that the Signore1 signing key was compromised, and found no unauthorised release signing from 4 to 8 December. On **9 December**, HashiCorp revealed "unauthorized access within the HCP Terraform environment", suspending the service, while affirming that releases for Vault, Terraform, Packer, Boundary, Consul, Nomad, and its own providers, "have been verified as authentic". By 11 December it reported "a small subset of customers have been impacted"; HCP Terraform remained suspended. HashiCorp has not confirmed whether these two events are related. It was the week's top security story on [HN](https://news.ycombinator.com/item?id=50807594).

In the same period, GitHub's concluding [update](https://github.blog/security/update-on-the-may-2026-github-security-incident/) concerning its May incident (dated 10 December) estimated the impact at roughly 4,300 internal repositories and attributed it to a malicious Nx Console VS Code extension, [CVE-2026-48027](https://insights.sbomify.com/CVE-2026-48027/).

**Why this matters for SBOM/VEX practitioners:** an SBOM identifies that a pipeline employed `hashicorp/aws` at a specific version. It cannot determine if the binary originated from a secure build process. That function belongs to signatures, provenance data, and lock-file hashes. If your SBOMs document Terraform providers and CLI tools as components of the build environment, you can ascertain "were we exposed?" within minutes. Without such records, you must search lock files across every repository manually.

## Security news that mattered

**A malicious release from a real maintainer on PyPI (10 December).** The package zotero-mcp-server 0.18.1 was distributed via the project's standard release workflow after the maintainer's credentials were compromised, as confirmed by the maintainer on the issue tracker. It contained a dropper for macOS and Windows. It is recorded as [MAL-2026-21771](https://insights.sbomify.com/MAL-2026-21771/), and PyPI currently lists 0.18.0 as the latest version. StepSecurity notes that GHCR images were also affected; we have not verified that. _Why it matters:_ the release possessed valid provenance, as it genuinely originated from the project's pipeline. Provenance indicates where an artefact was constructed. It cannot indicate whether the individual who initiated the build was authorised to.

**orjson: critical flaws, no fix (10 December).** Trail of Bits and OpenAI disclosed key-cache poisoning in the parser and memory-safety bugs in the serialiser, demonstrating code execution. The maintainer did not respond. Affected versions are 3.13.0, all of 3.12.x and 3.11.x, and releases back to at least 3.10.6. The CVEs are [CVE-2026-111182](https://insights.sbomify.com/CVE-2026-111182/), [CVE-2026-111186](https://insights.sbomify.com/CVE-2026-111186/) and [CVE-2026-111189](https://insights.sbomify.com/CVE-2026-111189/), plus two CERT/CC IDs, [CVE-2026-120506](https://insights.sbomify.com/CVE-2026-120506/) and CVE-2026-120505, whose record is not yet published. THN reports that the mapping between the CERT note and the published records is inconsistent. The advice is to move to the standard library `json` or `jiter`, or to the temporary fork `meteorjson`. LWN notes that a Home Assistant auth bypass fixed in 2026.12.2 is rooted in orjson. ([THN](https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html), [HN](https://news.ycombinator.com/item?id=50837317)) _Why it matters:_ orjson is mostly a transitive dependency, roughly 17,000 packages deep by Trail of Bits' count. "No fixed version" is a state your tooling has to handle, ideally with a VEX `affected` statement and a mitigation note rather than silence.

**glibc (8 December).** GLIBC-SA-2026-0033 to 0036 include [CVE-2026-136270](https://insights.sbomify.com/CVE-2026-136270/), where `OUTPUT_CHARSET` is not stripped for setuid programs, enabling local privilege escalation on 2.2 to 2.44, fixed in 2.45 ([THN](https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html)). The others are [CVE-2026-145112](https://insights.sbomify.com/CVE-2026-145112/), [CVE-2026-146837](https://insights.sbomify.com/CVE-2026-146837/) and [CVE-2026-146838](https://insights.sbomify.com/CVE-2026-146838/). _Why it matters:_ glibc ships in almost every container base image, and your SBOM has to list the distro's package version, because distributions backport fixes without bumping upstream.

**Linux kernel.** [CVE-2026-143532](https://insights.sbomify.com/CVE-2026-143532/) (7 December) lets an unprivileged user hijack TCP ports listening on 0.0.0.0. It was introduced in 4.11 and fixed in 6.1.194, 6.6.164, 6.12.121, 6.18.67, 7.3.8 and 7.4-rc4 ([HN](https://news.ycombinator.com/item?id=50800677)). On 9 December, "Use-After-Rebirth" ([CVE-2026-143204](https://insights.sbomify.com/CVE-2026-143204/), [CVE-2026-143466](https://insights.sbomify.com/CVE-2026-143466/)) gave local root without a user namespace ([THN](https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html)). KEV added the BPF reuseport race [CVE-2026-52910](https://insights.sbomify.com/CVE-2026-52910/) the same day.

**Runtime and library releases.**

- **Node.js** 22.24.0, 24.24.0 and 26.15.0 (9 December) fix 17 CVEs. The four rated High are [CVE-2026-143941](https://insights.sbomify.com/CVE-2026-143941/), [CVE-2026-143942](https://insights.sbomify.com/CVE-2026-143942/), [CVE-2026-143943](https://insights.sbomify.com/CVE-2026-143943/) and [CVE-2026-143948](https://insights.sbomify.com/CVE-2026-143948/). Bundled OpenSSL, undici, llhttp and zstd moved too; the Node binary is itself a small SBOM.
- **Go** 1.27.5 and 1.26.12 (8 December) fix [CVE-2026-97053](https://insights.sbomify.com/CVE-2026-97053/), [CVE-2026-97044](https://insights.sbomify.com/CVE-2026-97044/), [CVE-2026-97050](https://insights.sbomify.com/CVE-2026-97050/), [CVE-2026-97049](https://insights.sbomify.com/CVE-2026-97049/), [CVE-2026-97048](https://insights.sbomify.com/CVE-2026-97048/) and [CVE-2026-97047](https://insights.sbomify.com/CVE-2026-97047/) in net/http, IDNA, encoding/json and mime. Statically linked Go binaries only pick these up when they are rebuilt, so the toolchain version belongs in the SBOM.
- **curl 8.24.0** (9 December) fixes 19 CVEs, five Medium and 14 Low. None of their records were on Insights at the time of writing, so we have not listed them.
- **Samba** 4.25.3, 4.24.10 and 4.23.14 (10 December) fix four new CVEs, including AD domain takeover via LDAP (CVE-2026-110538) and SMB reauthentication impersonation (CVE-2026-120972). Their records are not yet published.
- **Apache httpd 2.4.72** (9 December) fixes 14 issues. The critical one, [CVE-2026-137827](https://insights.sbomify.com/CVE-2026-137827/), is mod_http2 heap corruption, reachable only with HTTP/2 enabled and reverse DNS lookups in use. That is exactly the kind of condition a VEX `not_affected` justification exists for.
- **Also:** Unbound 1.26.3 ([CVE-2026-133557](https://insights.sbomify.com/CVE-2026-133557/), [CVE-2026-133569](https://insights.sbomify.com/CVE-2026-133569/), critical DNS-over-QUIC), dbus 1.16.6 ([CVE-2026-143951](https://insights.sbomify.com/CVE-2026-143951/)) and Kubernetes ([CVE-2026-124275](https://insights.sbomify.com/CVE-2026-124275/), [CVE-2026-126533](https://insights.sbomify.com/CVE-2026-126533/)). OpenSSL and PHP were quiet.

**Hex follow-up (7 December).** [Hex client v2.8.0](https://github.com/hexpm/hex/releases/tag/v2.8.0) verifies the registry against three root keys, two of which must sign.

**Also of interest:** PostHog [disclosed](https://posthog.com/blog/posthog-attack-dec-2026) on 11 December an attack in which bugs found by reading its open-source code exposed 329 third-party AI provider keys.

**KEV.** Catalogue 2026.12.11 has 15 entries added from 4 to 11 December. The two open-source ones are the kernel bug above and Vite [CVE-2026-140097](https://insights.sbomify.com/CVE-2026-140097/) (11 December), an RCE against exposed dev servers that was fixed in November, in 8.3.7, 8.2.5, 8.1.7, 7.3.8 and 6.4.6. TeamCity [CVE-2026-136858](https://insights.sbomify.com/CVE-2026-136858/), which we covered last week, arrived on 10 December. The rest are vendor products: PingIDM [CVE-2026-80325](https://insights.sbomify.com/CVE-2026-80325/) and [CVE-2026-80326](https://insights.sbomify.com/CVE-2026-80326/) and Azure APIM [CVE-2026-139934](https://insights.sbomify.com/CVE-2026-139934/) (4 December), Exchange [CVE-2026-145693](https://insights.sbomify.com/CVE-2026-145693/), .NET Framework [CVE-2026-142748](https://insights.sbomify.com/CVE-2026-142748/) (ransomware use known), IIS [CVE-2026-105519](https://insights.sbomify.com/CVE-2026-105519/), Cisco [CVE-2026-131530](https://insights.sbomify.com/CVE-2026-131530/), F5 [CVE-2026-145717](https://insights.sbomify.com/CVE-2026-145717/) and [CVE-2026-144435](https://insights.sbomify.com/CVE-2026-144435/), WhatsApp [CVE-2026-23871](https://insights.sbomify.com/CVE-2026-23871/), PAN-OS [CVE-2026-0342](https://insights.sbomify.com/CVE-2026-0342/) and FortiManager [CVE-2026-147577](https://insights.sbomify.com/CVE-2026-147577/). Most due dates are three days out. More in our [KEV explainer](/2025/12/30/what-is-kev-cisa-known-exploited-vulnerabilities/).

## CRA

**Commission FAQ on conformity assessment (11 December).** The Commission published an 18-page, non-binding [FAQ](https://digital-strategy.ec.europa.eu/en/library/frequently-asked-questions-implementation-conformity-assessment-regime-under-cyber-resilience-act) of 28 questions. The line to note: "The absence of a notified body with the required scope or capacity does not create an exemption from that requirement", and "There are no fast-track procedures established in the CRA". The FAQ does not mention SBOMs. _Why it matters:_ if your product is in an important or critical class, the third-party assessment queue is now your critical path. Notified bodies will want your technical documentation, SBOM included, in reviewable shape well before December 2027.

**ENISA.** The [SRP page](https://www.enisa.europa.eu/topics/product-security/single-reporting-platform-srp) still says the v1.5 documentation "is currently being updated", and the user manual link still serves v1.4. On 7 December ENISA's [note on AI and post-quantum cryptography](https://www.enisa.europa.eu/news/impact-of-ai-on-post-quantum-cryptography) said: "Mapping of cryptographic dependencies via Cryptographic Bills of Materials or other means is a solid first step."

**Open source.**

- Eclipse ORC's [Nov–Dec update](https://orcwg.org/blog/orc-monthly-nov-dec-2026/) (11 December) launched an "Intro to SBOMs" course covering SBOMs under the CRA.
- `cra-due-diligence` merged [PR #55](https://github.com/orcwg/cra-due-diligence/pull/55) on 7 December. It states that "the level of cyber security risk associated with the product integrating the component must be considered".
- OpenSSF's new Korean community [published](https://openssf.org/blog/2026/12/07/from-seoul-launching-k-ossc-and-a-korean-language-practitioners-guide-to-the-eu-cra/) a Korean-language CRA practitioner's guide on 7 December.

Otherwise quiet: no implementing or delegated act, no harmonised-standard citation, and no notified bodies for the CRA listed in NANDO yet.

## NIS2

**France (10 December).** The joint committee [agreed](https://www.senat.fr/salle-de-presse/communiques-de-presse/presse/10-12-2026/resilience-et-cybersecurite-accord-de-cmp.html) the resilience bill transposing NIS2, CER and DORA, and removed Assembly amendments that over-transposed NIS2. Final votes in both chambers are still to come.

**Ireland (11 December).** The National Cyber Security Bill 2026 [completed](https://www.oireachtas.ie/en/bills/bill/2026/120/) Dáil First Stage. Ireland was among the Member States referred to the Court of Justice in July.

**Elsewhere.** There was no Commission infringement package in the window. The draft incident-reporting templates remain open for comment until 22 December. More on our [NIS2 page](/compliance/eu-nis2/).

## CISA and US regulators

**AI functional bills of materials in the NDAA.** The House FY2027 NDAA, [H.R. 11244](https://www.govinfo.gov/content/pkg/BILLS-119hr11244ih/html/BILLS-119hr11244ih.htm), was introduced on 8 December, and the Rules Committee reported a rule for it on 9 December. Section 1545 tells DoD to develop, by 1 June 2027, a policy requiring contractors to "provide artificial intelligence functional bills of materials". These must be machine-readable and cover software, models, data and hardware, and they must rely "to the maximum extent practicable on existing artifacts", naming SBOMs, HBOMs and model cards. Section 1521 sets DoD post-quantum deadlines of 31 December 2030 for key establishment and 31 December 2031 for signatures. We have not confirmed floor passage. _Why it matters:_ an AIBOM requirement has reached the text of annual defence legislation, and it is built on SBOMs, not beside them.

**NSPM-19 (11 December).** The White House [memorandum](https://www.whitehouse.gov/presidential-actions/2026/12/national-security-presidential-memorandum-nspm-19/) gives agencies 30 days to build automated inventories of internet-facing IT and OT systems. Within 60 days, agencies must also set parameters for "analysis of artifacts associated with high-impact systems". It does not mention SBOMs, but it is hard to analyse artefacts without one.

**CISA.** No SBOM, VEX or Secure by Design news. ICSA-26-342-03 (8 December) for Hitachi Energy RTU500 is the week's textbook case: nine bundled libexpat CVEs and three libxml2 CVEs sit alongside the vendor's own. ICSA-26-342-04, -05 and -07 track "Java4Shell", [CVE-2026-114938](https://insights.sbomify.com/CVE-2026-114938/), in "Java runtimes bundled inside products". ICSMA-26-344-01 reports that Mindray ultrasound updates had "no cryptographic validation" ([CVE-2026-130825](https://insights.sbomify.com/CVE-2026-130825/)).

**Elsewhere.** The Federal Register had no SBOM hits, and OMB, FDA and the FCC were quiet. The [Minimum Elements](/compliance/cisa-minimum-elements/) are unchanged.

## Other regulators

The cryptographic inventory theme carried over from last week:

- Canada's cyber centre [told](https://cyber.gc.ca/en/guidance/advances-artificial-intelligence-reinforce-need-prepare-future-cryptographic-threats) organisations on 5 December to "Inventory vulnerable public-key cryptography across systems, services, hardware, firmware and third-party products".
- ECB supervisor Frank Elderson [said](https://www.bankingsupervision.europa.eu/press/speeches/date/2026/html/ssm.sp261209~f9285d8a10.en.html) on 9 December that banks "should already be identifying their cryptographic dependencies".
- South Korea's national strategy (10 December) adds supply-chain security and PQC.

**UK.** The Lords accepted the government's review amendment to the Cyber Security and Resilience Bill on 7 December; it returns to the Commons on 14 December. The [National Cyber Action Plan](https://www.gov.uk/government/publications/national-cyber-action-plan) (9 December) promises a consultation on software security, without mentioning SBOMs.

**Australia.** A correction from last week: the December ISM, published on 3 December, does add CI/CD controls, including pinned third-party actions and blocking artefacts "published within the previous 24 hours". Nothing new from METI or CERT-In.

## Standards

**PURL and VERS are Ecma standards (8 December).** The 132nd Ecma General Assembly [approved](https://ecma-international.org/news/ecma-international-approves-new-standards-13/) "ECMA-427 2nd edition – Package-URL (PURL) specification" and "ECMA-436 1st edition – Version Range Specifier (VERS) specification". That settles the VERS number we could not confirm last week. On 11 December purl-spec [merged](https://github.com/package-url/purl-spec/pull/1013) a new `virtual` type. _Why it matters:_ PURL identifies the component and VERS expresses the affected range. With both standardised, a VEX or advisory can say "this package, these versions" in a form your tools can match without guessing.

**SPDX.** spdx-3-model added a `StakeholderNeed` class and relationships ([#1243](https://github.com/spdx/spdx-3-model/pull/1243)), and SPDX Lite now accepts a `specVersion` with no patch number ([#1525](https://github.com/spdx/spdx-spec/pull/1525)). The NTIA conformance checker v6.1.1, with its stricter [BSI TR-03183](/compliance/bsi-tr-03183/) check, is still unreleased.

**CycloneDX.** A 2.0 release has not yet arrived. The specification incorporated the `FIPS186-5` and `RFC7296` references into the cryptography registry ([#1272](https://github.com/CycloneDX/specification/pull/1272)) and shifted 2.0 modules to shared schema IDs ([#1250](https://github.com/CycloneDX/specification/pull/1250)). cdxgen integrated an opt-in post-quantum rule pack for CBOMs ([#5019](https://github.com/CycloneDX/cdxgen/pull/5019)), and resolved a low-severity installation escape vulnerability, GHSA-ppmx-4m2g-8j3m, which does not yet appear on Insights.

## The wider landscape

- **Dependency-Track:** Versions 5.2.3 and 4.14.8 (9 December) addressed an OIDC defect (GHSA-58v4-33qg-wxj8; no CVE assigned, absent from Insights). The project subsequently [announced](https://github.com/DependencyTrack/dependency-track/pull/8251) that v4 has reached end-of-life. Main currently maps CycloneDX `resolved_with_pedigree` to a RESOLVED status upon VEX import ([#8182](https://github.com/DependencyTrack/dependency-track/pull/8182)). If you remain on v4, this marked your final update.
- **OpenSSF:** it [clarified](https://openssf.org/blog/2026/12/09/the-next-chapter-what-comes-after-slsa-github-generator-and-slsa-verifier/) the successor to `slsa-github-generator` and `slsa-verifier`, and the Alpha-Omega Q4 report indicates that Eclipse projects can now submit SBOMs to the Eclipse SBOM Registry via CI without relying on long-lived keys.
- **Tools:** [OpenVEX go-vex v0.2.10](https://github.com/openvex/go-vex/releases/tag/v0.2.10) includes a new validator. [ORT 101.0.0](https://github.com/oss-review-toolkit/ort/releases/tag/101.0.0) generates CycloneDX 1.7. Apache Airflow now [includes](https://github.com/apache/airflow/pull/78196) SPDX SBOMs and provenance data with release images.
- **Research:** "[Why Top-Level SBOMs Are Not Enough](https://arxiv.org/abs/2612.14705)" (9 December) contends that the CRA's baseline SBOM depth is insufficient for rebranded hardware supplied by non-EU original equipment manufacturers.

## What to watch next week

- The restoration of HCP Terraform, alongside any HashiCorp communication connecting its two separate incidents.
- The Commons considering the Lords' message on the UK bill on 14 December, and the concluding votes in France.
- Ireland's Second Stage (reported for 17 December, unconfirmed), and the deadline for the NIS2 template consultation on 22 December.
- Whether the maintainer of orjson will reply or if dependent projects will migrate, plus the publication of CVE records for Samba, curl and orjson.
- NDAA floor proceedings, and the issuance of the NTIA conformance checker v6.1.1.

_This Week in SBOMs concentrates on regulatory changes, standard evolution, and open-source community engagement. Vendor product launches and promotional content are omitted, although vendor-specific security incidents are reported. Have you spotted something we missed? Please get in touch._
