---

title: "The EU Quantum Act Would Give the PQC Roadmap Legal Teeth. Your CBOM Is the Starting Line."
seo_title: "EU Quantum Act: PQC Procurement, CBOMs and SBOMs"
description: "The Commission's Quantum Act proposal (COM(2026) 965) makes post-quantum cryptography a procurement condition for NIS2 public administrations and gives the EU PQC roadmap legal teeth. What it requires, what it does not, and why a CBOM next to your SBOM is how you prove you are ready."
keywords: "EU Quantum Act, Quantum Act post-quantum cryptography, COM(2026) 965, PQC procurement, crypto-agility, CBOM, cryptography bill of materials, cryptographic inventory, SBOM, EU PQC roadmap, NIS2 post-quantum, Sovereign Tech Equity Fund, quantum-safe migration"
categories:
  - compliance
tags: [cbom, sbom, pqc, post-quantum, quantum-act, eu, nis2, cra, compliance, cryptography]
tldr: "On 25 November 2026 the European Commission proposed the Quantum Act, a Regulation that is mostly about research, infrastructure and a new Sovereign Tech Equity Fund, but also contains three things product security teams should read. Article 21 would require NIS2 public administration entities to buy only products and services that support post-quantum cryptography and crypto-agility, starting six months after entry into force. Article 24 obliges Member States to deliver on the EU PQC roadmap (national plans by end of 2026, high-risk systems migrated by end of 2030, medium-risk by end of 2035) and lets the Commission make those milestones binding. And the roadmap it builds on names a CBOM as the recommended format for the cryptographic inventory every entity is supposed to start with. A CBOM tells you which algorithms you depend on; your SBOM tells you which component and version brought them in and where that ships. You need both to plan the migration and to prove it happened."
author:
  display_name: Cowboy Neil
  login: Cowboy Neil
  url: https://sbomify.com
faq:
  - question: "What is the EU Quantum Act?"
    answer: "The Quantum Act is a proposed EU Regulation (COM(2026) 965) published by the European Commission on 25 November 2026. It sets up the Quantum Europe Framework Initiative to coordinate EU and national quantum programmes around three pillars: research excellence, bringing quantum technology into use, and keeping systems and supplies secure. It also contains measures on the transition to post-quantum cryptography and enables the creation of a Sovereign Tech Equity Fund. It is a proposal: the European Parliament and the Council still have to agree on it under the ordinary legislative procedure."
  - question: "Does the Quantum Act require post-quantum cryptography?"
    answer: "For some buyers, yes. Article 21 of the proposal requires public administration entities in scope of NIS2 to award contracts only for products and services with digital elements that support post-quantum cryptography and crypto-agility, for procurement procedures started six months or more after the Regulation enters into force. Which products are covered depends on system criticality, migration effort and the impact of a compromise, and the technical requirements will be set by Commission implementing acts. Where no suitable PQC solution exists, the product must be crypto-agile and come with a documented migration plan."
  - question: "What are the EU post-quantum cryptography migration deadlines?"
    answer: "The Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography (June 2025) recommends that Member States have initial national PQC transition roadmaps by 31 December 2026, complete the transition for high-risk use cases by 31 December 2030, and complete it for medium-risk use cases, and as far as feasible for low-risk ones, by 31 December 2035. The Quantum Act would require Member States to implement their roadmap commitments and allow the Commission to adopt binding milestones and timelines through delegated acts."
  - question: "What does a CBOM have to do with the Quantum Act?"
    answer: "The Quantum Act does not mention CBOMs, but the EU PQC roadmap it builds on does. Its first recommended step for every entity is to create and maintain cryptographic inventories, and it states that using a standardised format for a cryptographic inventory, like CBOM, is recommended. A CBOM is the machine-readable form of that inventory, and the natural evidence a supplier can hand a public buyer asking whether a product supports post-quantum cryptography."
  - question: "Why do I need both a CBOM and an SBOM?"
    answer: "A CBOM lists the cryptographic assets a product uses: algorithms, key sizes, certificates and protocols. An SBOM lists the software components and versions it is built from. The algorithm is the risk, but the component is what you patch, upgrade or replace, and the product version is what you report and ship. Linking the two tells you which library brings in RSA-2048, which releases contain it, and whether the release that was meant to fix it actually shipped the new library."
  - question: "What is crypto-agility under the Quantum Act?"
    answer: "The proposal defines crypto-agility as the ability to replace or adjust cryptographic algorithms across systems and components, including protocols, applications, software, hardware, firmware and infrastructure, without compromising security and with no or minimal disruption to ongoing operations."
date: 2026-11-30
slug: eu-quantum-act-cbom-sbom-post-quantum
---

On 25 November the European Commission [proposed the Quantum Act](https://digital-strategy.ec.europa.eu/en/news/commission-proposes-quantum-act-and-new-sovereign-tech-equity-fund-strengthen-europes-industrial). The majority of reports have followed predictable paths: research networks, quantum computing, grand challenges, and a newly established **Sovereign Tech Equity Fund**. That covers most of the document.

However, buried within Chapters II and III of the [proposal](https://digital-strategy.ec.europa.eu/en/library/proposal-quantum-act), COM(2026) 965, lie several articles that matter far more to developers shipping software into Europe than any quantum computer will for some time yet. These provisions would oblige Member States to enact their roadmap pledges, permit delegated acts to establish binding transition deadlines, and make "supports post-quantum cryptography and crypto-agility" a prerequisite for selling to a substantial portion of the public sector.

Below is the actual content of the proposal, its omissions, and why the truthful response to "are we ready?" involves a [CBOM](/faq/what-is-a-cbom/) positioned beside your [SBOM](/what-is-sbom/).

## What Was Proposed

Key elements from the Commission's [press release](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2567) and [FAQ](https://digital-strategy.ec.europa.eu/en/faqs/quantum-act-explained):

- **Three pillars:** "research excellence, bringing quantum technology into use, and keeping systems and supplies secure", executed via a new **Quantum Europe Framework Initiative** that aligns EU and national programmes.
- **Infrastructure and support:** a Quantum Excellence Network, quantum grand challenges, a European Quantum Service Platform for Science and Industry, and at least one quantum competence and acceleration centre per Member State.
- **Governance:** a Quantum Strategy Board of Member States led by the Commission, a European Quantum Alliance for industry, and the EuroHPC Joint Undertaking (or its successor) as the primary implementing entity.
- **Money:** "no fixed budget is allocated under the proposal". Instead, it authorizes the Commission to establish the **Sovereign Tech Equity Fund (STEF)**, an equity instrument with the Union, Member States, and other investors as shareholders, intended to be operational by the beginning of the next Multiannual Financial Framework.
- **Post-quantum cryptography:** a synchronized transition, "with preparedness monitoring and targeted procurement safeguards".

The Commission states clearly that this is "an enabling framework: it does not regulate quantum". This holds for quantum hardware. It applies less to the cryptography that quantum hardware endangers.

## The Three Articles That Matter for Product Security

### Article 21: PQC becomes a procurement condition

Article 21(1) mandates that public administration entities covered by [NIS2](/compliance/eu-nis2/) ensure that, in procurement procedures initiated six months after the Regulation enters into force, contracts for in-scope "products or services with digital elements" are "awarded only for products and services that support post-quantum cryptography and crypto-agility."

The remainder of the article defines the specifics:

| Paragraph | What it says                                                                                                                                                                                                                                                                                                                                                                 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 21(2)     | The Commission establishes technical specifications via implementing acts, taking into account ENISA's "Agreed Cryptographic Mechanisms" list                                                                                                                                                                                                                                |
| 21(3)     | Product coverage hinges on system criticality: data sensitivity, migration time and effort, and the societal/economic consequences of a breach                                                                                                                                                                                                                               |
| 21(4)     | In the absence of viable PQC options, contracts are permissible only if the solution supports crypto-agility **and includes a documented migration plan**                                                                                                                                                                                                                    |
| 21(5)     | When technical feasibility precludes crypto-agility, a narrow exception mandates a documented technical and security-risk evaluation proving no suitable secure alternative exists, outlining compensating controls and, as applicable, time-limited replacement or upgrade targets. This does not exempt applicable PQC rules; financial cost is insufficient justification |
| 21(6)     | Member States must encourage other public bodies to follow suit                                                                                                                                                                                                                                                                                                              |

Recital 28 goes further, saying Member States should encourage entities within NIS2 Annex I and Annex II sectors to apply similar procurement restrictions. These cover energy, transport, finance, healthcare, digital infrastructure, and specific manufacturing industries, plus others; the relevant entity classifications are detailed in the [NIS2 annexes](https://eur-lex.europa.eu/eli/dir/2022/2555/oj).

The proposal spells out crypto-agility with precision, best read carefully: "the ability to replace or adjust cryptographic algorithms across systems and components, including protocols, applications, software, hardware, firmware, and infrastructure, without compromising security and with no or minimal disruption to ongoing operations."

Observe that the definition targets _components_. You cannot assert the ability to swap an algorithm across your components unless you can identify which ones utilize it.

### Article 24: the roadmap gets teeth

Article 24(1) states that Member States "shall ensure the timely implementation of their commitments" under the EU's [Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography). They are required to submit readiness reports to the Commission six months post-entry into force, followed by annual submissions thereafter (24(3)).

Furthermore, regarding 24(5): should the Commission determine that binding rules are needed, "in particular in light of significant delays", it can enact delegated acts "establishing specific milestones and timelines for that transition."

The timeline outlined in the proposal is as follows:

| By               | What should be done                                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 31 December 2026 | Initial national PQC transition roadmaps established; first steps taken; pilots and planning for high- and medium-risk scenarios launched |
| 31 December 2030 | Completion of the PQC shift for **high-risk** applications; default activation of quantum-safe software and firmware upgrades             |
| 31 December 2035 | Finalization of the transition for **medium-risk** applications, alongside low-risk ones to the extent possible                           |

The initial deadline is just one month away.

### Article 25: critical sectors are pulled in

Article 25 directs the Commission to coordinate entities within NIS2 high-criticality domains and other vital sectors "to meet the objectives and milestones set out in the coordinated implementation roadmap". When paired with recital 28, the mandate is clear: procurement requirements begin with public bodies, with that expectation extending outward to their vendors.

## The CBOM Anchor

The draft Regulation does not impose a CBOM. Its accompanying Legislative Financial and Digital Statement explicitly notes that the Act does not demand the submission of detailed cryptographic inventories. The roadmap referenced by Article 24 does recommend CBOMs, among its First Steps, but it does not make them mandatory.

Under **"Support mature cryptographic asset management"**, the roadmap calls it "a first essential step and 'no-regret' move for every entity" to "create and maintain current inventories of assets that perform cryptographic operations and of assets that have cryptographic operations performed on them". It continues:

> Using a standardised format for a cryptographic inventory, like CBOM (Cryptographic Bill of Materials, an extension of the SBOM standard), is recommended.

This guidance comes from an EU-level document by the NIS Cooperation Group, cited in Article 24 of the proposed Regulation. It advises all entities to maintain inventories and identifies CBOM as a fitting standardised format. Although Article 24 would require Member States to implement their pledges promptly, it does not convert every roadmap suggestion into a binding duty for each supplier. The explanatory memorandum for the Act outlines this same lifecycle using its own phrasing: the transition "involves identifying cryptographic dependencies and risks, developing and validating interoperable and crypto-agile solutions, integrating PQC requirements into procurement, and progressively migrating existing systems".

The initial phase is compiling the inventory. All subsequent actions in that statement rely on it.

The EU is not alone. Over the past two weeks we reported on the [Bank of England, PRA and FCA](/2026/11/20/this-week-in-sboms-2026-11-20/) outlining "a 'cryptographic inventory'" for PQC preparation, and [MAS in Singapore](/2026/11/27/this-week-in-sboms-2026-11-27/) suggesting "a comprehensive inventory of cryptographic assets, covering at minimum the algorithms, key lengths and protocols in use". Various regulators, yet the same starting point.

## Why a CBOM Alone Is Not Enough

This is often the part overlooked. A CBOM addresses _what cryptography_ exists. By itself, it does not clarify _how to handle it_.

Imagine your product's CBOM lists RSA-2048 key exchange and ECDSA P-256 signatures. That is helpful. Now attempt to act on that information:

- **Which component brings it in?** Is it your custom code, a TLS library, a bundled SDK, or the bootloader in the firmware? Whatever you upgrade or swap out counts as a component, and all components reside within your SBOM.
- **Which versions are impacted?** When a procurement specialist asks "does version 4.2 support PQC?", they are asking about a product release; so does a CRA vulnerability report. Your SBOM archive tracks by version, meaning the answer must also be version-specific.
- **Has the patch been deployed?** Moving to ML-KEM typically requires updating a cryptographic library. Evidence that this upgrade reached users is found in the released version's SBOM, which lists the new library, and its CBOM, which shows the new algorithm.
- **Is the crypto library itself flawed?** Many real-world cryptographic breakdowns stem from implementation bugs rather than flaws in the algorithms themselves. This falls under standard SBOM vulnerability matching, and it remains relevant even if the algorithm is post-quantum.

These two documents address distinct questions regarding the same release:

|                      | SBOM                                                     | CBOM                                                             |
| -------------------- | -------------------------------------------------------- | ---------------------------------------------------------------- |
| Inventories          | Software components, versions, suppliers, dependencies   | Algorithms, key sizes, certificates, protocols, crypto libraries |
| Risk it surfaces     | Known vulnerabilities, licensing, end-of-life components | Quantum-vulnerable and deprecated cryptography                   |
| What you act on      | Upgrade, patch or replace a component                    | Migrate an algorithm or protocol                                 |
| Regulatory hook (EU) | [CRA](/compliance/eu-cra/) Annex I, Part II              | EU PQC roadmap, Quantum Act Art. 21 and 24                       |
| Proof of remediation | New component version in the shipped release             | New algorithm in the shipped release                             |

In CycloneDX, these are not even distinct formats. The CBOM is included in the [CycloneDX specification](https://cyclonedx.org/capabilities/cbom/); cryptographic assets function as components and can maintain dependency links to the libraries that execute them. Describing it as "an extension of the SBOM standard", per the roadmap, is correct.

Security posture acts as the bridge between them. A product boasting a clean SBOM but relying entirely on RSA is not prepared for 2030. Conversely, a product featuring ML-KEM in its CBOM, yet built with a library version harboring a known critical flaw, is not secure right now.

One honest reservation, because a buyer's auditor will raise it if we do not. An inventory serves as evidence, not absolute proof. A CBOM listing ML-KEM indicates the capability exists in the build; it does not confirm that the live system negotiates it, that the server configuration did not silently revert to classical key exchange, or that the migration functions under actual traffic. Those answers still require testing: handshake scans, configuration audits, and interoperability runs. The CBOM and SBOM provide the checklist of what to test and a record of your claims, release by release, allowing you to verify results against those assertions.

## What the Proposal Does Not Do (Yet)

It would be simple to overhype this, so let us avoid that.

- **This is merely a proposal.** The Council and Parliament must now negotiate it via the ordinary legislative procedure. The articles listed above may shrink, vanish, or be altered entirely. The six-month procurement timer does not begin until a final Regulation is officially published and in force.
- **The obligation to procure is initially limited.** Article 21(1) restricts binding duties to public administration bodies falling under NIS2; all others are merely "encouraged." If you do not sell to European state entities, the direct mandate does not apply to you.
- **"Supports PQC" remains undefined.** This definition will appear later in implementing acts, relying on ENISA's Agreed Cryptographic Mechanisms. No one can specify today what proof a purchaser will need to gather.
- **No CBOM requirement exists.** Neither the Act nor the roadmap mandates a CBOM; the roadmap only suggests one. The proposal outlines no compulsory inventory format; any other applicable duties regarding inventories must still be verified.
- **CBOM software is immature.** Generators disagree on how to depict the same asset, and coverage of binaries and firmware remains inconsistent. This represents a genuine cost, and part of why it pays to start before a deadline makes it urgent.

All of this provides a defensible rationale for waiting until the final text arrives. We would still oppose that delay, however, because every useful response to a future implementing act begins with understanding your cryptography landscape, and the roadmap describes this step as "no-regret." If the Act passes unchanged, suppliers will be required to demonstrate PQC support or present a documented migration strategy. If it is weakened, the roadmap milestones, the [CRA](/compliance/eu-cra/), and regulators in the UK and Singapore still point toward the same inventory.

## What To Do Now

1. **Create a CBOM for a single product.** Select the item most likely to appear in a public-sector tender. Tools such as [cbomkit](https://github.com/PQCA/cbomkit) and [cdxgen](https://github.com/CycloneDX/cdxgen) can generate CycloneDX CBOMs from source code. Validate the results using our free [CBOM validator](/tools/cbom-checker/).
2. **Produce it per release, not quarterly.** The inventory must specify "which version," just as your SBOMs do. Generate both in CI for every release and store them together.
3. **Associate cryptography with components.** For each quantum-vulnerable algorithm, identify the specific component and version delivering it. This forms your migration backlog, prioritized by products remaining longest in the field.
4. **Draft the migration plan immediately.** Article 21(4) requests "a documented migration plan" where PQC is unavailable. The roadmap asks that products expected to last beyond 2030 be upgradable to PQC, utilizing post-quantum signatures to protect the update mechanism. If you distribute firmware, this final point applies to you.
5. **Prepare to share it.** A purchaser asking about PQC support will want more than a single sentence in a tender response. Providing a CBOM and SBOM for the specific release they are acquiring offers a superior answer.

## How sbomify Helps

sbomify keeps SBOMs and CBOMs together side-by-side, organized by component and release. Upload a CycloneDX CBOM, or let [sbomify-action](https://github.com/sbomify/sbomify-action) transmit one from CI, and it will be automatically detected and converted into a crypto-asset inventory. Each asset is evaluated against NIST post-quantum guidance, and the workspace **Cryptography** page displays which components face risk and which quantum-vulnerable algorithms to migrate first. Even crypto assets embedded within standard SBOMs are captured.

Since the CBOM resides next to the SBOM for the same release, the questions above become simple lookups: which releases still utilize RSA key exchange, which component introduces it, whether that component has known flaws, and whether the release intended to fix the issue actually shipped. When a client or public buyer requests proof, your [Trust Center](/faq/what-is-a-trust-center/) can publish CBOMs alongside SBOMs and VEX using identical access controls, exposing them via the [Transparency Exchange API](/faq/how-do-i-enable-tea-in-sbomify/).

More background: [what a CBOM is and how sbomify supports it](/faq/what-is-a-cbom/), and [the release where sbomify went quantum-ready](/2026/07/07/announcing-sbomify-v26-7-0-the-one-that-gets-quantum-ready/).

## Official Sources

- [European Commission: Commission proposes Quantum Act and new Sovereign Tech Equity Fund](https://digital-strategy.ec.europa.eu/en/news/commission-proposes-quantum-act-and-new-sovereign-tech-equity-fund-strengthen-europes-industrial) (25 November 2026)
- [European Commission: Proposal for a Regulation (Quantum Act), COM(2026) 965](https://digital-strategy.ec.europa.eu/en/library/proposal-quantum-act)
- [European Commission: The Quantum Act explained (FAQ)](https://digital-strategy.ec.europa.eu/en/faqs/quantum-act-explained)
- [European Commission: The Quantum Act policy page](https://digital-strategy.ec.europa.eu/en/policies/quantum-act)
- [NIS Cooperation Group: A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography) (June 2025)
- [Commission Recommendation (EU) 2024/1101 on a Coordinated Implementation Roadmap for the transition to Post-Quantum Cryptography](https://digital-strategy.ec.europa.eu/en/library/recommendation-coordinated-implementation-roadmap-transition-post-quantum-cryptography) (11 April 2024)
- [CycloneDX: Cryptography Bill of Materials](https://cyclonedx.org/capabilities/cbom/)
