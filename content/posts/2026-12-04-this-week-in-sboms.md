---

title: "This Week in SBOMs: Chrome Drops P-256 CAs, NSA Says Inventory Your Crypto, and a 21-Year-Old Kernel Firewall Bypass"
description: "SBOM news for 28 November to 4 December 2026: AI-found lattice cryptanalysis, NSA's push for an immediate post-quantum transition, Chrome distrusting ECDSA P-256 CA keys from 15 March 2027, a Linux conntrack IPv6 firewall bypass, OpenSSL 4.1.1, Django, TeamCity and Mercurial fixes, malicious PyPI pairs, three KEV additions, ENISA SRP v1.5, ORC due-diligence records with PURLs, BSI NIS2 registration numbers, Ireland's NIS2 bill, ECMA-427 second edition heading to the Ecma GA, and a stricter BSI check in the SPDX conformance checker."
keywords: "This Week in SBOMs, SBOM news, CBOM, cryptographic inventory, post-quantum cryptography, NSA PQC advisory, Chrome P-256 distrust, CA bundle, Let's Encrypt, Google Trust Services, CIRG, ML-KEM, ML-DSA, CVE-2026-139281, nf_conntrack, OpenSSL 4.1.1, CVE-2026-120665, Django4Shell, CVE-2026-124827, TeamCity, CVE-2026-136858, Mercurial 7.2.6, DevGating, PyPI malware, Hugging Face Spaces, Hex.pm root keys, CISA KEV, ENISA SRP v1.5, Eclipse ORC, CRA due diligence, NIS2, BSI, Ireland National Cyber Security Bill, ECMA-427, ECMA-424, CycloneDX 2.0, SPDX NTIA conformance checker, BSI TR-03183, Dependency-Track VEX"
categories:
  - news
tags: [sbom, this-week-in-sboms, supply-chain, cbom, pqc, post-quantum, cryptography, ca-bundle, linux, openssl, django, ci-cd, pypi, kev, cra, nis2, bsi, enisa, spdx, cyclonedx, purl, vex]
tldr: "The week belonged to cryptography. A review group said AI-found quantum attacks on module lattices are real but 'galactic' in cost against ML-KEM and ML-DSA; NSA nonetheless told national security systems to move to post-quantum now and to record which algorithms every system uses, and Chrome said it will stop trusting ECDSA P-256 CA keys from 15 March 2027. That is a CBOM and CA-bundle inventory problem with a date on it. Elsewhere: a 21-year-old Linux conntrack bug lets fragmented IPv6 slip past stateful firewalls, OpenSSL shipped its 1 December releases, Django, TeamCity and Mercurial patched critical flaws, KEV added three entries, ENISA's SRP moved to v1.5, and ECMA-427's second edition goes to the Ecma General Assembly on 8 December."
author:
  display_name: Cowboy Neil
  login: Cowboy Neil
  url: https://sbomify.com
date: 2026-12-04
slug: this-week-in-sboms-2026-12-04
---

This is the seventh **This Week in SBOMs**, covering **Saturday 28 November to Friday 4 December 2026**. [Last week](/2026/11/27/this-week-in-sboms-2026-11-27/) was about build pipelines. This week the component everyone had to look for was not a package at all, but an algorithm. If you have been putting off a cryptographic inventory, this was the week the reasons stopped being theoretical.

## The big one: lattice cryptanalysis, an NSA push, and Chrome's P-256 deadline

On **30 November** the Cryptography Incident Review Group published an [initial assessment](https://cirg.org/statements/1/) of mathematical results Anthropic shared with its members on 16 November. The headline claim is "a quantum, quasi-polynomial-time algorithm for attacking certain module-lattice problems, including some versions of Ring- and Module-LWE". The reviewers are clear about the limits: Anthropic "found no improvement in classical (non-quantum) attacks on any mainstream lattice cryptosystems", and against ML-KEM and ML-DSA the new attack "requires vastly more computation than the best previously known attacks", at a scale they call "galactic". They also say "it is reasonable to expect that the attack will be improved". ([HN](https://news.ycombinator.com/item?id=50707834), [THN](https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html))

On **1 December** the UK NCSC [said](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research) the research "does not represent a threat to the standardised and deployed lattice-based post-quantum cryptography algorithms ML-KEM and ML-DSA", and kept its target of 2031 for migrating high-priority systems. On **2 December** ONCD, NSA and CISA issued a [joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) that recent advances "do not present an immediate and widespread threat", while NSA separately advised an immediate transition to post-quantum cryptography for national security systems. nsa.gov refused our fetches, so for the advisory text we rely on [Schneier](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) and [The Record](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance). Schneier quotes the guidance as: "Record which algorithms each system uses for key establishment, signatures, and certificates, particularly checking for algorithms not approved in CNSA 2.0 or CNSA 1.0". His reading is that this "implies a break to elliptic curve systems", but no agency has named an affected algorithm, so treat that as inference. It was the week's top security story on [HN](https://news.ycombinator.com/item?id=50730738).

The browsers moved faster than the regulators. On **3 December** the Chrome team [wrote](https://blog.google/security/keeping-https-connections-safe-in-chrome/): "As of March 15, 2027, Chrome intends to stop trusting Certification Authority (CA) keys using ECDSA P-256 (secp256r1)." Sites that chain to such a CA will get a full-page interstitial. Google Trust Services [moved](https://status.pki.goog/incidents/VSQyEJ7pzBoGYGBAkbUG) default issuance to RSA the same day, and Let's Encrypt [published](https://letsencrypt.org/2026/12/03/crypto-algorithms) its algorithm plans, with Merkle Tree Certificates aimed at early February 2027. THN [reports](https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html), citing ctlogs.dev, that about 27.5% of November's new certificates came from P-256 issuing CAs; we have not checked that figure. BSI ([3 December](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/261203_Umstieg_quantensichere_Kryptografie.html)) put inventory first: "Kryptografische Abhängigkeiten müssen inventarisiert werden".

**Why this matters for SBOM/VEX practitioners:** there is no CVE here, so your scanner will say nothing. The questions are which components implement or call which algorithms, which products pin or bundle a CA store, and which embedded TLS clients will hit an interstitial or a failed handshake after 15 March. That is a [CBOM](/2024/04/10/future-proofing-cybersecurity-with-the-cryptography-bill-of-materials-cbom/), plus an SBOM that lists bundled CA certificates as components rather than ignoring them. Our [Quantum Act piece](/2026/11/30/eu-quantum-act-cbom-sbom-post-quantum/) from Monday covers the EU procurement side.

## Security news that mattered

**Linux conntrack lets fragmented IPv6 past stateful firewalls (30 November).** [CVE-2026-139281](https://insights.sbomify.com/CVE-2026-139281/) is a `u8` that truncates an IPv6 header offset in `nf_conntrack_reasm.c`, so conntrack can record the wrong ports. The bug dates from 2.6.15. [OSV](https://osv.dev/vulnerability/CVE-2026-139281) lists fixes in 5.10.275, 5.15.226, 6.1.193, 6.6.163, 6.12.119, 6.18.65, 7.3.6 and 7.4-rc1; Red Hat [rates it](https://access.redhat.com/security/cve/cve-2026-139281) Critical. The fix was merged in October, so the CVE arrived weeks after the patch. ([THN](https://thehackernews.com/2026/12/critical-21-year-old-linux-kernel-flaw.html), [HN](https://news.ycombinator.com/item?id=50751730)) _Why it matters:_ every appliance kernel has this code; whether it is exploitable depends on IPv6 and conntrack rules, which is exactly what a VEX statement should say.

**OpenSSL 4.1.1, 4.0.4 and 3.5.10 (1 December).** The [advisory](https://openssl-library.org/news/secadv/20261201.txt) fixes three Moderate issues, [CVE-2026-120665](https://insights.sbomify.com/CVE-2026-120665/), [CVE-2026-120667](https://insights.sbomify.com/CVE-2026-120667/) and [CVE-2026-123780](https://insights.sbomify.com/CVE-2026-123780/), which affect only the 4.x lines, and a Low one, [CVE-2026-120666](https://insights.sbomify.com/CVE-2026-120666/), where AES-SIV ignores AAD supplied after the plaintext ([oss-security](https://www.openwall.com/lists/oss-security/2026/12/01/7)). _Why it matters:_ three of four bugs do not touch 3.x, so most of your fleet gets a "not affected" VEX rather than an emergency rebuild.

**Django 6.1.4, 6.0.11 and 5.2.20 (2 December).** Seven CVEs, the loudest being [CVE-2026-124827](https://insights.sbomify.com/CVE-2026-124827/), a server-side file write through GeoDjango's `RasterField` that THN calls "Django4Shell" ([Django](https://www.djangoproject.com/weblog/2026/dec/02/security-releases/), [THN](https://thehackernews.com/2026/12/new-django4shell-vulnerability-enables.html)). _Why it matters:_ only reachable if you use `django.contrib.gis` with raster fields; another good VEX candidate.

**TeamCity build-agent impersonation (2 December).** [CVE-2026-136858](https://insights.sbomify.com/CVE-2026-136858/) lets an unauthenticated attacker "impersonate an existing authorized build agent"; JetBrains fixed it in 2026.1.7, 2026.2.3 and 2026.3 ([JetBrains](https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/)). SecurityWeek [reports](https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/), citing watchTowr honeypots, exploitation attempts a day later. _Why it matters:_ a hijacked build agent produces an accurate SBOM of a tampered artefact. Provenance is what catches it.

**Mercurial 7.2.6 (3 December).** Four advisories, HG-SA-2026-001 to -004, chain into client-side code execution from cloning, pulling or even `hg log --patch` on untrusted data, with no CVE IDs assigned ([Mercurial](https://mercurial-scm.org/news/2026/0009-release-7.2.6), [oss-security](https://www.openwall.com/lists/oss-security/2026/12/03/15)). _Why it matters:_ version-control clients belong in your build-environment SBOM, and advisories without CVEs will not show up in CVE-keyed scanners.

**Package and model registries.**

- **PyPI "DevGating":** Island [describes](https://www.island.io/blog/devgating-the-pypi-malware-that-stays-silent-until-it-finds-a-developer) eight packages whose payload is split across two packages from different accounts and persists through a `.pth` file ([THN](https://thehackernews.com/2026/12/8-malicious-pypi-packages-use-python.html)). We have not confirmed removal from PyPI. Per-package scanning misses this; an inventory of the whole environment does not.
- **Hugging Face Spaces:** JFrog [found](https://research.jfrog.com/post/hf-spaces-market-cheats-but-serves-malware/) 3,501 Spaces linked to 1,559 GitHub repositories pushing fake game cheats; Hugging Face has disabled them ([THN](https://thehackernews.com/2026/12/hackers-flood-hugging-face-and-github.html)). An argument for recording model and Space provenance in an AIBOM.
- **Hex.pm follow-up:** Hex [published](https://hex.pm/docs/public_keys) new registry root keys on 3 December, each generated on its own hardware security key. Client support has been merged but not released; the latest Hex client is still v2.7.0, so keep fetching only from repo.hex.pm.

**Also of interest:**

- Exim version 4.100.3 resolves a high-severity out-of-bounds write that has no CVE assigned yet ([oss-security](https://www.openwall.com/lists/oss-security/2026/12/01/6)). Meanwhile, the Debian patch for telnetd-ssl contains a pre-authentication environment injection flaw identified as [CVE-2026-141380](https://insights.sbomify.com/CVE-2026-141380/) ([oss-security](https://www.openwall.com/lists/oss-security/2026/12/02/4)); a distribution-specific bug that upstream version matching gets wrong.
- Docker Sandboxes 0.55.0 addresses [CVE-2026-136998](https://insights.sbomify.com/CVE-2026-136998/), where authorising an agent kit failed to bind its sanctioned domains ([THN](https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html)).
- Acquia disclosed a November breach in which environment variables and credentials may have been copied, per [SecurityWeek](https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/); we have not reviewed Acquia's official statements.
- 1Password [states](https://1password.com/blog/update-on-nov-2026-security-incident) that all impacted clients have been contacted; the root-cause analysis is still pending.

**KEV.** The 2026.12.03 catalogue release included three items within this period: Rejetto HFS [CVE-2026-61500](https://insights.sbomify.com/CVE-2026-61500/) and TYPO3 CMS [CVE-2026-125160](https://insights.sbomify.com/CVE-2026-125160/) on 30 November, plus Acronis Backup [CVE-2026-87887](https://insights.sbomify.com/CVE-2026-87887/) on 3 December. The HFS record carried a three-day deadline. Catching up from last Friday: Drupal [CVE-2026-136716](https://insights.sbomify.com/CVE-2026-136716/), GeoServer [CVE-2026-120705](https://insights.sbomify.com/CVE-2026-120705/) and [CVE-2026-129243](https://insights.sbomify.com/CVE-2026-129243/) were added on 27 November. Java4Shell, [CVE-2026-114938](https://insights.sbomify.com/CVE-2026-114938/), remains absent from the list. Details on using the catalogue can be found in our [KEV explainer](/2025/12/30/what-is-kev-cisa-known-exploited-vulnerabilities/).

## CRA

**ENISA's SRP is now at v1.5 (dated 1 December).** The [SRP page](https://www.enisa.europa.eu/topics/product-security/single-reporting-platform-srp) states: "On 01 December 2026, the CRA SRP was upgraded to version 1.5. The documentation available on this site is currently being updated". As no changelog exists yet, review the FAQ and user manual prior to submitting your next Article 14 notification.

**Eclipse ORC: due-diligence records based on PURLs.** On 3 December `orcwg/cra-due-diligence` [merged](https://github.com/orcwg/cra-due-diligence/pull/29) an initial draft defining the contents of a due-diligence record, which identifies every component "by its PURL with the exact version", alongside a JSON Schema and validator. Regarding attestations, the [PURL pull request](https://github.com/orcwg/cra-attestations/pull/45) was discussed on 4 December; the author now suggests permitting "a link to a list of them in any format; the list may be partial". _Why it matters:_ if both proposals succeed, an integrator's CRA due-diligence documentation will align with SBOM entries via identifier rather than manually.

Otherwise quiet: no implementing or delegated act, no new harmonised standard (EN 40000-1-1 and -1-2 were released on 19 November), and the Commission's [open-source page](https://digital-strategy.ec.europa.eu/en/policies/cra-open-source) update on 30 November involved only a link change. Further background is available on our [CRA page](/compliance/eu-cra/).

## NIS2

**BSI: one year of NIS2 in Germany (4 December).** BSI [reports](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/261204_NIS2_resiliente-Cybernation.html) 20,141 registered entities as of 30 September and indicates that fine proceedings have commenced against entities that missed the registration duty.

**Ireland (1 December).** The Cabinet [approved](https://www.gov.ie/en/department-of-justice-home-affairs-and-migration/press-releases/minister-jim-ocallaghan-to-publish-the-national-cyber-security-bill-2026/) the publication of the National Cyber Security Bill 2026, implementing NIS2; however, the text has not yet been released.

**Brussels.** Revisions to the Cybersecurity Act and amendments to NIS2 were merely "any other business" at the 1 December Telecom Council ([agenda](https://data.consilium.europa.eu/doc/document/ST-16109-2026-INIT/en/pdf)), with the presidency's results note omitting any mention of them. The Commission's draft NIS2 incident-reporting templates remain open for comment until 22 December. No infringement package this week. Additional information is on our [NIS2 page](/compliance/eu-nis2/).

## CISA and US regulators

Beyond the cryptography statement above, nothing on SBOM, VEX or Secure by Design. The Federal Register returned no hits for SBOM-related terms. On 30 November Senator Slotkin introduced [S. 5829](https://www.govinfo.gov/content/pkg/BILLS-119s5829is/html/BILLS-119s5829is.htm), the Quantum Defense Readiness Act, setting DoD deadlines for NIST post-quantum algorithms; it has no inventory clause. The FDIC's IT exam [request for information](https://www.federalregister.gov/documents/2026/12/01/2026-24372/request-for-information-regarding-information-technology-exams) (1 December) asks about IT asset inventories and post-quantum readiness. CISA's two medical advisories on 1 December, for Mirth Connect ([ICSMA-26-335-01](https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-335-01)) and DCMTK ([ICSMA-26-335-02](https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-335-02)), both cover open-source components inside medical products and ship with CSAF. The [Minimum Elements](/compliance/cisa-minimum-elements/) are unchanged.

## Other regulators

Most of the week's regulatory traffic was about post-quantum cryptography, covered above. The EBA's [innovation factsheet](https://www.eba.europa.eu/publications-and-media/press-releases/nearly-all-eu-banks-use-ai-tokenisation-gaining-momentum-and-preparations-quantum-related-security) (3 December) says banks "need to start preparing now" for PQC. The UK Cyber Security and Resilience Bill returns to the Lords on 7 December with three competing motions on a review clause; it still has no SBOM requirement. Australia's December ISM is reported to add CI/CD controls, but cyber.gov.au timed out on us, so that is unconfirmed. Nothing new from METI, CERT-In or the G7.

## Standards

**ECMA-427 second edition goes to the Ecma GA on 8 December.** TC54's 12 November [minutes](https://github.com/Ecma-TC54/meetings/pull/17), posted on 2 December, say PURL's second edition "will be submitted to the GA for approval on 08 December". They also record a Joint Development Foundation objection that ECMA-424 and the ISO/IEC 5962 draft are "in direct conflict"; the committee "is not aware of any such conflicts". We still cannot confirm a number for VERS.

**CycloneDX.** No 2.0 yet. On 4 December the specification [merged](https://github.com/CycloneDX/specification/pull/1264) HQC, FrodoKEM, Falcon, Classic McEliece and BIKE into the cryptography registry, plus CBOM behaviour work on the 2.0 branch. [cyclonedx-python-lib 11.14.0](https://github.com/CycloneDX/cyclonedx-python-lib/releases/tag/v11.14.0) shipped on 30 November. _Why it matters:_ timely, given the week; your CBOM needs names for the algorithms you are migrating to.

**SPDX.** The NTIA conformance checker [merged](https://github.com/spdx/ntia-conformance-checker/pull/502) a change so that `--comply bsi` fails SPDX 2 input outright, because [BSI TR-03183-2](/compliance/bsi-tr-03183/) v2.1.0 requires SPDX 3.0.1 or higher; it is not released yet, as v6.1.1 is still pending. SPDX 3.1 stayed at RC1.

**PURL.** Test-suite work only: the purl-spec repo added `test_case_id` to its test schema.

## The wider landscape

- **Dependency-Track** [merged](https://github.com/DependencyTrack/dependency-track/pull/8114) a change that attributes VEX import audit entries to the uploader and records the document's serial number, version and authors, which are "recorded as stated and are not verified". Not released yet.
- **OpenSSF** TAC [accepted](https://github.com/ossf/tac/pull/667) Ortelius as a sandbox project on 2 December; it correlates SBOMs and deployments with OSV data. Sigstore shipped [cosign v2.6.6](https://github.com/sigstore/cosign/releases/tag/v2.6.6), a security release for the v2 line.
- **Trivy** [v0.77.0](https://github.com/aquasecurity/trivy/blob/v0.77.0/CHANGELOG.md) adds crypto-asset checks; **Eclipse SW360** 20.2.0 fixes CycloneDX export and SPDX import.
- **Research:** [RelicBOM](https://arxiv.org/abs/2611.41599) (30 November) recovers SBOM components from ELF binaries and reports 39.6% recovery against "at most 0.3%" for the tools it compared.

## House news

This column excludes vendor announcements, so our own appear here. We released [sbomify v26.12.0](/2026/12/02/announcing-sbomify-v26-12-0-the-one-that-talks-to-your-ai-assistant/) on 2 December, with an MCP server, a workspace audit log and TEA 1.0.0 support, and on 30 November published [our reading of the EU Quantum Act](/2026/11/30/eu-quantum-act-cbom-sbom-post-quantum/).

## What to watch next week

- The Ecma General Assembly on 8 to 9 December, where the second edition of ECMA-427 is up for approval.
- The Lords' consideration of the UK bill on 7 December, and the joint committee on France's resilience bill on 10 December.
- Go releases pre-announced for 8 December, Node.js releases on or after 9 December, and Samba on 10 December.
- Google Trust Services winding down issuance from its P-256 chains, and whether other CAs and browsers follow Chrome.
- A Hex client release with root-key verification, and ENISA's updated v1.5 documentation.

_This Week in SBOMs focuses on regulatory updates, standards developments, and open-source community activity. Vendor product launches and promotional material are excluded, though vendor-specific security incidents are reported. Releases from our team are marked as house news. Have you noticed something we overlooked? Please contact us._
