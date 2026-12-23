---

url: /resources/
title: SBOM Resources
description: "Discover the full SBOM life cycle: Generation, Distribution, and Analysis. Explore tools, benchmarks, and resources for creating, sharing, and utilizing Software Bills of Materials."
noindex: true
---

New to SBOMs? Start with [What is an SBOM?](/what-is-sbom/) to learn the basics.

The SBOM life cycle can be broken down into three phases: [generation, distribution, and analysis](/features/generate-collaborate-analyze/). The structure below aligns with the life cycle.

![Lifecycle](/assets/images/d2/lifecycle.svg)

There's also a GitHub repository called [sbom-benchmarks](https://github.com/sbomify/sbom-benchmarks) that sets to benchmark the various tools (from the Generation phase) against each other, along with providing examples how they are used.

For step-by-step guides on generating SBOMs for specific languages and platforms, see our comprehensive [SBOM Guides](/guides/).

## Free SBOM Tools

sbomify's [free SBOM tools](/tools/) run entirely in your browser: no sign-up, and the files you check are never uploaded.

- [SBOM Checker and Validator](/tools/sbom-checker/) – Validate a CycloneDX or SPDX SBOM against its schema and check it against the [CISA 2026](/compliance/cisa-minimum-elements/) and [NTIA](/compliance/ntia-minimum-elements/) minimum elements and [BSI TR-03183-2](/compliance/bsi-tr-03183/) for the EU Cyber Resilience Act
- [CBOM Validator](/tools/cbom-checker/) – Validate a CycloneDX Cryptography Bill of Materials and the fields every cryptographic asset needs
- [HBOM Validator](/tools/hbom-checker/) – Validate a CycloneDX Hardware Bill of Materials and the fields that identify every part
- [AIBOM Validator](/tools/aibom-checker/) – Validate a CycloneDX or SPDX 3 AI Bill of Materials and the fields every model and dataset needs

**Related educational content:**

- [SBOM Generation Tools Compared](/2026/01/26/sbom-generation-tools-comparison/) – In-depth comparison of Syft, Trivy, cdxgen, and more
- [Trivy Compromise: Hardening sbomify-action](/2026/03/26/trivy-compromise-hardening-sbomify-action/) – March 2026 supply chain advisory
- [SBOM Formats: CycloneDX vs SPDX](/2026/01/15/sbom-formats-cyclonedx-vs-spdx/) – Choosing the right format for your use case
- [SBOM Scanning: Vulnerability Detection](/2026/02/01/sbom-scanning-vulnerability-detection/) – How to scan SBOMs for known vulnerabilities
- [SBOM Management Best Practices](/2026/01/18/sbom-management-best-practices/) – Organizing, monitoring, and acting on SBOMs at scale
- [What Is CTEM? Continuous Threat Exposure Management Explained](/2026/11/23/what-is-ctem-continuous-threat-exposure-management/) – Gartner's five-stage exposure management cycle and where SBOMs fit in
- [Your VEX Statements Matter More Under CISA's BOD 26-04](/2026/12/22/cisa-bod-26-04-risk-based-patching-sbom-vex/) – Why the directive that replaced BOD 22-01 makes vendor VEX statements count

---

## Video Resources

### Product tour: from SBOM to security disclosure

A narrated, four-minute tour of sbomify: products and components, versioned SBOMs and releases, vulnerability triage with VEX, CRA compliance, and disclosure through security advisories and the Trust Center. For step-by-step videos of each feature, see the [FAQ](/faq/).

{{< video-embed-native video_url="https://marketing-assets.sbomify.com/screencasts/marketplace_walkthrough.webm" title="sbomify product tour: AI agents do the legwork, you make the call" description="Narrated four-minute tour of sbomify: know what you ship, keep every SBOM versioned, let an AI agent propose a VEX ruling and draft an advisory, approve them as a person, prove CRA compliance, and disclose it on your Trust Center." upload_date="2026-10-29T00:00:00Z" >}}

### CRA-Ready SBOMs: A Practical Blueprint for High-Quality Generation

{{< video-embed-native video_url="https://video.fosdem.org/2026/ud2208/UYTGWA-sbom-generation.av1.webm" title="CRA-Ready SBOMs: A Practical Blueprint for High-Quality Generation" description="A four-phase SBOM generation model addressing the EU's Cyber Resilience Act requirements, covering authoring, augmenting, enriching, and signing SBOMs to exceed minimal compliance standards." upload_date="2026-02-03T18:53:55Z" >}}

See also the [FOSDEM schedule page](https://fosdem.org/2026/schedule/event/UYTGWA-sbom-generation/) for more details.

### Threat Modeling Meets SBOMs with Steve Springett & Jonny Tyers

{{< video-embed video_id="70h2IxtA6EI" title="Threat Modeling Meets SBOMs with Steve Springett & Jonny Tyers" description="Steve Springett, creator of CycloneDX and Dependency-Track, and Jonny Tyers, founder of Threatplane, on connecting threat models and SBOMs to triage a growing flood of CVEs: why a CVSS 10 is not always a 10, why VEX alone is not enough, and mapping SBOM components to threat model assets in CycloneDX 2.0." upload_date="2026-12-16T06:00:38-08:00" >}}

See also [sbomify and Threatplane: Putting Vulnerabilities in Context](/2026/11/24/sbomify-and-threatplane-partnership/) and [Your VEX Statements Matter More Under CISA's BOD 26-04](/2026/12/22/cisa-bod-26-04-risk-based-patching-sbom-vex/).

### Introduction to SBOMs: sbomify at Ubuntu Engineering Sprint

{{< video-embed video_id="5mlR1lPz1no" title="sbomify at Ubuntu Engineering Sprint" description="Introduction to SBOMs and sbomify presented at the Ubuntu Engineering Sprint." upload_date="2024-11-22T03:02:16-08:00" >}}

### Interview with the creator of CycloneDX: Steve Springett

{{< video-embed video_id="oSBDSJf0FeA" title="SBOMs, CycloneDX, and Software Security with Steve Springett" description="Exploring the world of software security and compliance with Steve Springett, diving into how SBOMs and CycloneDX are reshaping how we track and secure our software supply chains." upload_date="2024-10-21T09:00:59-07:00" >}}

### Interview with "the father of SBOMs": Allan Friedman

{{< video-embed video_id="E77ohYZA2vo" title="SBOMs and Cybersecurity: A Deep Dive with Allan Friedman" description="An in-depth discussion about SBOMs with Allan Friedman, formerly of CISA." upload_date="2024-07-29T07:37:01-07:00" >}}

### A deep dive into the SBOM format SPDX

{{< video-embed video_id="fJS7_VO_Was" title="A deep dive into the SBOM format SPDX with Kate Stewart and Gary O'Neall" description="Exploring the evolution and impact of SPDX in software transparency with Kate Stewart from the Linux Foundation and Gary O'Neall, a long-time SPDX contributor." upload_date="2025-01-16T16:00:34-08:00" >}}

### CRA deep dive with Sarah Fluchs

{{< video-embed video_id="e9_bpsJKOL0" title="CRA Explained: What the Cyber Resilience Act Means for Device Manufacturers" description="Podcast episode with EU CRA expert Sarah Fluchs explaining SBOM requirements, the 5-year support mandate, and vulnerability management for device manufacturers." upload_date="2025-12-17T06:01:09-08:00" >}}

### SBOMs & CRA Deep Dive: Compliance, Liability & the Future of Secure Products

{{< video-embed video_id="EIBj-eVlu80" title="SBOMs & CRA Deep Dive: Compliance, Liability & the Future of Secure Products" description="A deep dive into SBOMs and the EU Cyber Resilience Act, covering compliance obligations, liability implications, and what the future of secure products looks like." upload_date="2026-03-24T04:18:49-07:00" >}}

### How SBOMs and Engineering Discipline Can Help You Avoid Trivy's Compromise

{{< video-embed video_id="thfUpenosBs" title="How SBOMs and Engineering Discipline Can Help You Avoid Trivy's Compromise" description="InfoQ podcast episode with Viktor Petersson on how SBOMs and engineering discipline help teams detect and respond to supply chain compromises like the March 2026 Trivy incident." upload_date="2026-04-13T03:27:37-07:00" >}}

Also available on [Spotify](https://open.spotify.com/episode/5wzJM6Sk3ZRbvC8sfmFBPb) and [Apple Podcasts](https://podcasts.apple.com/gb/podcast/how-sboms-and-engineering-discipline-can-help-you/id1106971805?i=1000761075185).

---

## Articles & Press

- [QCon London 2026: SBOMs Move from Best Practice to Legal Obligation as CRA Enforcement Looms](https://www.infoq.com/news/2026/03/sbom-viktor-petersson/) – InfoQ coverage of Viktor Petersson's QCon London 2026 talk on how the EU CRA and existing US regulations are turning SBOMs into a mandatory compliance requirement.
- [U.S. Army, Lockheed Martin detail SBOM progress](https://www.techtarget.com/searchitoperations/feature/366611692/US-Army-Lockheed-Martin-detail-SBOM-progress) – TechTarget reporting on how the U.S. Army and Lockheed Martin are operationalizing SBOMs, with commentary from sbomify.
- [Cybersecurity Legislation Driving SBOMs](https://www.eetimes.eu/cybersecurity-legislation-driving-sboms/) – EE Times Europe on how cybersecurity legislation is driving SBOM adoption.

---

## Generation / Authoring

The SBOM generation phase, also known as authoring, is where you create an SBOM from a source. There are various strategies for generating SBOMs, but this phase generally involves taking a set of inputs (such as a dependency file) and generating an SBOM in either the [CycloneDX](https://cyclonedx.org/) or [SPDX](https://spdx.dev/) format.

### Generic

Tools that spans multiple formats and languages.

- [sbomify GitHub Action](https://github.com/sbomify/sbomify-action/) from sbomify
- [Snyk](https://github.com/snyk/cli) from Snyk
- [Syft](https://github.com/anchore/syft) from Anchore
- ~~[Trivy](https://github.com/aquasecurity/trivy) from Aqua~~ ([removed from sbomify-action](/2026/03/26/trivy-compromise-hardening-sbomify-action/) following its March 2026 compromise)

### Specific

Language or format-specific tools.

#### Docker / Containers

See guide [SBOM Generation Guide for Docker and Containers](/guides/docker/) for more details.

You can see how they compare side-by-side in the [sbom-benchmark](https://github.com/sbomify/sbom-benchmarks/tree/master/docker) repository.

- [bom](https://github.com/kubernetes-sigs/bom) from The Linux Foundation
- [Tern](https://github.com/tern-tools/tern)

#### Python

See guide [The ultimate SBOM guide for Python](/guides/python/) for more language specific details.

You can see how they compare side-by-side in the [sbom-benchmark](https://github.com/sbomify/sbom-benchmarks/tree/master/python) repository.

- [CycloneDX Python](https://github.com/CycloneDX/cyclonedx-python) from CycloneDX
- [sbom4python](https://github.com/anthonyharrison/sbom4python) from Anthony Harrison
- [SPDX Python](https://github.com/spdx/tools-python) from SPDX

#### Rust

See guide [SBOM Generation Guide for Rust - Cargo](/guides/rust/) for more language specific details.

- [CycloneDX Rust](https://github.com/CycloneDX/cyclonedx-rust-cargo) from CycloneDX
- [sbom-rs](https://github.com/psastras/sbom-rs) from Paul Sastrasinh
- [sbom4rust](https://github.com/anthonyharrison/sbom4rust) from Anthony Harrison

#### Go

See guide [SBOM Generation Guide for Go - Go Modules](/guides/go/) for more language specific details.

- [CycloneDX Go](https://github.com/CycloneDX/cyclonedx-gomod) from CycloneDX
- [SPDX Golang](https://github.com/spdx/tools-golang) from SPDX

#### .NET

See guide [SBOM Generation Guide for .NET - NuGet](/guides/dotnet/) for more language specific details.

- [CycloneDX .NET](https://github.com/CycloneDX/cyclonedx-dotnet-library) from CycloneDX
- [SBOM Tool](https://github.com/microsoft/sbom-tool) from Microsoft

#### Java

See guide [SBOM Generation Guide for Java - Maven, Gradle](/guides/java/) for more language specific details.

- [CycloneDX Java](https://github.com/CycloneDX/cyclonedx-core-java) from CycloneDX
- [SPDX Java](https://github.com/spdx/Spdx-Java-Library) from SPDX

#### JavaScript

See guide [SBOM Generation Guide for JavaScript - npm, yarn, pnpm, Bun](/guides/javascript/) for more language specific details.

- [CycloneDX JavaScript](https://github.com/CycloneDX/cyclonedx-javascript-library)
- [Retire.js](https://github.com/RetireJS/retire.js) from RetireJS
- [sbom4js](https://github.com/anthonyharrison/sbom4js) from Anthony Harrison

#### Ruby

See guide [SBOM Generation Guide for Ruby - Bundler](/guides/ruby/) for more language specific details.

- [CycloneDX Ruby](https://github.com/CycloneDX/cyclonedx-ruby-gem) from CycloneDX

#### PHP

See guide [SBOM Generation Guide for PHP - Composer](/guides/php/) for more language specific details.

- [CycloneDX PHP Composer](https://github.com/CycloneDX/cyclonedx-php-composer) from CycloneDX

#### Swift

See guide [SBOM Generation Guide for Swift - Swift Package Manager](/guides/swift/) for more language specific details.

#### Dart / Flutter

See guide [SBOM Generation Guide for Dart and Flutter - pub](/guides/dart/) for more language specific details.

#### Elixir

See guide [SBOM Generation Guide for Elixir - Mix](/guides/elixir/) for more language specific details.

#### Scala

See guide [SBOM Generation Guide for Scala - sbt](/guides/scala/) for more language specific details.

#### C/C++

See guide [SBOM Generation Guide for C/C++ - Conan](/guides/cpp/) for more language specific details.

Related blog posts by [Chris Swan](/authors/cswan/):

- [The C conundrum - generating SBOMs when there's no lockfile](/2024/11/18/c-conundrum/)
- [Using Conan for C SBOMs](/2025/09/04/conan/)

#### Terraform

See guide [SBOM Generation Guide for Terraform - Infrastructure as Code](/guides/terraform/) for more language specific details.

#### Yocto

See guide [SBOM Generation Guide for Yocto - Embedded Linux](/guides/yocto/) for more details.

Related blog posts:

- [Mastering SBOM Generation with Yocto](/2025/02/21/mastering-sbom-generation-with-yocto/)

#### Raspberry Pi

See guide [SBOM Generation Guide for Raspberry Pi - rpi-image-gen](/guides/raspberry-pi/) for more details.

Related blog posts:

- [Unpacking Raspberry Pi's Built-In SBOM Magic](/2025/04/17/unpacking-raspberry-pi-s-built-in-sbom-magic/)

#### Others

- [Hoppr](https://hoppr.dev/) from Lockheed Martin Corporation
- [OSS Review Toolkit](https://github.com/oss-review-toolkit/ort) (ORT)
- [protobom](https://github.com/protobom/protobom)

### Assembly and Enrichment

- [CycloneDX Editor/Validator](https://github.com/Festo-se/cyclonedx-editor-validator/) from Festo
- [jq](https://github.com/jqlang/jq) is commonly used for assembly
- [Parlay](https://github.com/snyk/parlay) from Snyk
- [sbomasm](https://github.com/interlynk-io/sbomasm) from Interlynk
- [sbomaudit](https://github.com/anthonyharrison/sbomaudit) from Anthony Harrison

---

## Distribution / Transportation

The distribution phase, also known as Transportation, focuses on how you share the SBOM with internal and external stakeholders.

- [sbomify](/)
- [Project Koala](https://github.com/CycloneDX/transparency-exchange-api) (a.k.a. Transparency Exchange API) from CycloneDX

---

## Analysis

The analysis phase involves how you use the SBOM, typically for compliance or security purposes. Mature organizations may use multiple tools or services for different purposes.

- [bomber](https://github.com/devops-kung-fu/bomber) from DKFM
- [bomshell](https://github.com/puerco/bomshell) from Adolfo García Veytia (a.k.a. Puerco)
- [CBOM Validator](/tools/cbom-checker/), [HBOM Validator](/tools/hbom-checker/) and [AIBOM Validator](/tools/aibom-checker/) from sbomify
- [Cybellum](https://cybellum.com/) from Cybellum
- [Dependency Track](https://dependencytrack.org/) from OWASP
- [Eclipse SW360](https://github.com/eclipse-sw360/sw360)
- [Grype](https://github.com/anchore/grype) from Anchore
- [GUAC](https://guac.sh) from OpenSSF
- [Helm](https://www.medcrypt.com/solutions/helm) from Medcrypt
- [NTIA Conformance Checker](https://github.com/spdx/ntia-conformance-checker) from SPDX
- [Open Source Vulnerabilities](https://osv.dev/) (OSV) from Google
- [SBOM Checker](/tools/sbom-checker/) from sbomify
- [SBOM Observer](https://sbom.observer/) from Bitfront
- [sbomaudit](https://github.com/anthonyharrison/sbomaudit) from Anthony Harrison
- [sbommerge](https://github.com/anthonyharrison/sbommerge) from Anthony Harrison
- [sbomqs](https://github.com/interlynk-io/sbomqs) from Interlynk
- [sbom-tools](https://github.com/sbom-tool/sbom-tools) from sbom-tool
- [SecObserve](https://github.com/SecObserve/SecObserve) from Stefan Fleckenstein
- [vciy](https://vciy.com/vex) ([GitHub Action](https://github.com/VoxellInc/vciy-action)) from Voxell, Inc.

---

## Compliance & Standards

For detailed information on SBOM compliance requirements across NTIA, CISA, EU CRA, FDA, and schema mappings to CycloneDX/SPDX, see our [SBOM Compliance Requirements](/compliance/) page.

**External resources:**

- [OpenChain CRA Compliance](https://openchainproject.org/cracompliance) – The OpenChain Project's CRA requirement and self-certification checklist, developed in the open on [GitHub](https://github.com/OpenChain-Project/CRA-Compliance) and building on ISO/IEC 18974 (open source security assurance). Where [BSI TR-03183-2](/compliance/bsi-tr-03183/) specifies what a CRA-ready SBOM must contain, OpenChain's checklist covers the process and policy side of getting an organisation ready. The two complement each other.
- [Open Regulatory Compliance Working Group (ORC WG)](https://orcwg.org/) – Hosted by the Eclipse Foundation, ORC WG is where open source foundations, maintainers, and industry work out what the CRA means for open source in practice. Its [CRA Hub](https://github.com/orcwg/cra-hub) collects an FAQ, a resource inventory, a summary of the requested harmonised standards, and input on the important and critical product categories. Start here if you are working out whether you are an **open-source steward** under [CRA Article 24](/compliance/eu-cra/) rather than a manufacturer.

<div class="mt-16 pt-6 border-t border-line">
  <a href="https://github.com/sbomify/sbomify.com/blob/master/content/resources.md" class="inline-flex items-center gap-2 !text-ink-subtle hover:!text-ink transition-colors !no-underline text-sm font-medium">
    <svg viewBox="0 0 24 24" aria-hidden="true" class="w-4 h-4 fill-current"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>
    <span>Edit this page on GitHub</span>
  </a>
</div>
