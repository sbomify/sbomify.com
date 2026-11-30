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

On 25 November, the European Commission [proposed the Quantum Act](https://digital-strategy.ec.europa.eu/en/news/commission-proposes-quantum-act-and-new-sovereign-tech-equity-fund-strengthen-europes-industrial). Most of the coverage has gone where you would expect: research networks, quantum computers, grand challenges, and a new **Sovereign Tech Equity Fund**. Fair enough. That is most of the text.

But tucked into Chapters II and III of the [proposal](https://digital-strategy.ec.europa.eu/en/library/proposal-quantum-act), COM(2026) 965, are a handful of articles that matter far more to anyone who ships software into Europe than any quantum computer will for a while yet. They would require Member States to implement their roadmap commitments, allow binding transition milestones to be set by delegated act, and make "supports post-quantum cryptography and crypto-agility" a condition for selling to a large slice of the public sector.

Here is what the proposal actually says, what it does not say, and why the honest answer to "are we ready?" is a [CBOM](/faq/what-is-a-cbom/) sitting next to your [SBOM](/what-is-sbom/).

## What Was Proposed

The headline pieces, from the Commission's [press release](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2567) and [FAQ](https://digital-strategy.ec.europa.eu/en/faqs/quantum-act-explained):

- **Three pillars:** "research excellence, bringing quantum technology into use, and keeping systems and supplies secure", delivered through a new **Quantum Europe Framework Initiative** that lines up EU and national programmes.
- **Infrastructure and support:** a Quantum Excellence Network, quantum grand challenges, a European Quantum Service Platform for Science and Industry, and at least one quantum competence and acceleration centre per Member State.
- **Governance:** a Quantum Strategy Board of Member States chaired by the Commission, a European Quantum Alliance for industry, and the EuroHPC Joint Undertaking (or its successor) as the main implementing body.
- **Money:** "no fixed budget is allocated under the proposal". Instead, it empowers the Commission to set up the **Sovereign Tech Equity Fund (STEF)**, an equity vehicle with the Union, Member States and other investors as shareholders, aimed at being operational by the start of the next Multiannual Financial Framework.
- **Post-quantum cryptography:** a coordinated transition, "with preparedness monitoring and targeted procurement safeguards".

The Commission is clear that this is "an enabling framework: it does not regulate quantum". That is true of quantum hardware. It is less true of the cryptography that quantum hardware threatens.

## The Three Articles That Matter for Product Security

### Article 21: PQC becomes a procurement condition

Article 21(1) requires public administration entities in scope of [NIS2](/compliance/eu-nis2/) to ensure that, in procurement procedures started six months after the Regulation enters into force, contracts for in-scope "products or services with digital elements" are "awarded only for products and services that support post-quantum cryptography and crypto-agility."

The rest of the article fills in the shape:

| Paragraph | What it says                                                                                                                                                                                                                                                                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 21(2)     | The Commission sets the technical requirements by implementing act, taking into account ENISA's "Agreed Cryptographic Mechanisms" list                                                                                                                                                                                                                 |
| 21(3)     | Which products are covered depends on system criticality: data sensitivity, migration time and effort, and the societal and economic impact of a compromise                                                                                                                                                                                            |
| 21(4)     | Where suitable PQC solutions do not exist yet, contracts may be awarded only if the product supports crypto-agility **and includes a documented migration plan**                                                                                                                                                                                       |
| 21(5)     | Where crypto-agility is not technically feasible, a limited exception requires a documented technical and security-risk assessment showing no suitable secure alternative exists, compensating measures and, where relevant, time-bound upgrade or replacement milestones. It does not waive applicable PQC requirements; cost alone cannot justify it |
| 21(6)     | Member States must encourage other public administrations to do the same                                                                                                                                                                                                                                                                               |

Recital 28 goes further and says Member States should encourage entities in the NIS2 Annex I and Annex II sectors to apply the same procurement limits. These include energy, transport, banking, health, digital infrastructure and specified manufacturing subsectors, among others; the entity types are defined in the [NIS2 annexes](https://eur-lex.europa.eu/eli/dir/2022/2555/oj).

The proposal defines crypto-agility precisely, and it is worth reading slowly: "the ability to replace or adjust cryptographic algorithms across systems and components, including protocols, applications, software, hardware, firmware, and infrastructure, without compromising security and with no or minimal disruption to ongoing operations."

Notice that the definition is about _components_. You cannot claim to be able to replace an algorithm across your components if you cannot list which components use it.

### Article 24: the roadmap gets teeth

Article 24(1) says Member States "shall ensure the timely implementation of their commitments" under the EU's [Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography). They must report their preparedness to the Commission six months after entry into force and annually after that (24(3)).

And then 24(5): if the Commission concludes that binding requirements are necessary, "in particular in light of significant delays", it may adopt delegated acts "establishing specific milestones and timelines for that transition."

The roadmap dates, as recited in the proposal, are:

| By               | What should be done                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 31 December 2026 | First Steps done; initial national PQC transition roadmaps in place; planning and pilots for high- and medium-risk use cases started |
| 31 December 2030 | PQC transition for **high-risk** use cases completed; quantum-safe software and firmware upgrades enabled by default                 |
| 31 December 2035 | Transition for **medium-risk** use cases completed, and low-risk ones as far as feasible                                             |

The first of those is a month away.

### Article 25: critical sectors are pulled in

Article 25 has the Commission coordinate entities in the NIS2 high-criticality and other critical sectors "to meet the objectives and milestones set out in the coordinated implementation roadmap". Combined with recital 28, the direction is plain: the procurement condition starts with public administrations, and the expectation spreads from there to their suppliers.

## The CBOM Anchor

The proposed Regulation does not mandate a CBOM. Its accompanying Legislative Financial and Digital Statement explicitly says that the Act does not require transmission of detailed cryptographic inventories. The roadmap that Article 24 refers to does recommend CBOMs, among its First Steps.

Under **"Support mature cryptographic asset management"**, the roadmap calls it "a first essential step and 'no-regret' move for every entity" to "create and maintain current inventories of assets that perform cryptographic operations and of assets that have cryptographic operations performed on them". Then:

> Using a standardised format for a cryptographic inventory, like CBOM (Cryptographic Bill of Materials, an extension of the SBOM standard), is recommended.

That is an EU-level document from the NIS Cooperation Group, referenced by Article 24 of a proposed Regulation, recommending inventories for every entity and naming CBOM as one suitable standardised format. Article 24 would bind Member States to timely implementation of their commitments; it does not turn every roadmap recommendation into a direct obligation on every supplier. The explanatory memorandum to the Act describes the same lifecycle in its own words: the transition "involves identifying cryptographic dependencies and risks, developing and validating interoperable and crypto-agile solutions, integrating PQC requirements into procurement, and progressively migrating existing systems".

Step one is the inventory. Everything else in that sentence depends on it.

The EU is not alone. In the last fortnight we have covered the [Bank of England, PRA and FCA](/2026/11/20/this-week-in-sboms-2026-11-20/) describing "a 'cryptographic inventory'" for PQC planning, and [MAS in Singapore](/2026/11/27/this-week-in-sboms-2026-11-27/) proposing "a comprehensive inventory of cryptographic assets, covering at minimum the algorithms, key lengths and protocols in use". Different regulators, same first step.

## Why a CBOM Alone Is Not Enough

Here is the bit that tends to get lost. A CBOM answers _what cryptography_. It does not, on its own, answer _what to do about it_.

Say your CBOM for a product shows RSA-2048 key exchange and ECDSA P-256 signatures. Useful. Now try to act on it:

- **Which component brings that in?** Your own code, a TLS library, a vendored SDK, the firmware's bootloader? The thing you upgrade or replace is a component, and components live in your SBOM.
- **Which releases are affected?** A procurement officer asking "does version 4.2 support PQC?" is asking about a product version. So is a CRA vulnerability report. Your SBOM archive is per version; the answer has to be too.
- **Did the fix ship?** Migrating to ML-KEM usually means upgrading a crypto library. The proof that the upgrade reached customers is the SBOM of the release that went out, showing the new library version, and the CBOM of the same release showing the new algorithm.
- **Is the crypto library itself vulnerable?** Plenty of real-world cryptographic failures are bugs in implementations, not weaknesses in algorithms. That is ordinary SBOM vulnerability matching, and it does not stop mattering because the algorithm is post-quantum.

The two documents answer different questions about the same release:

|                      | SBOM                                                     | CBOM                                                             |
| -------------------- | -------------------------------------------------------- | ---------------------------------------------------------------- |
| Inventories          | Software components, versions, suppliers, dependencies   | Algorithms, key sizes, certificates, protocols, crypto libraries |
| Risk it surfaces     | Known vulnerabilities, licensing, end-of-life components | Quantum-vulnerable and deprecated cryptography                   |
| What you act on      | Upgrade, patch or replace a component                    | Migrate an algorithm or protocol                                 |
| Regulatory hook (EU) | [CRA](/compliance/eu-cra/) Annex I, Part II              | EU PQC roadmap, Quantum Act Art. 21 and 24                       |
| Proof of remediation | New component version in the shipped release             | New algorithm in the shipped release                             |

In CycloneDX they are not even separate formats. CBOM is part of the [CycloneDX specification](https://cyclonedx.org/capabilities/cbom/), cryptographic assets are components, and they can carry dependency relationships to the libraries that implement them. "An extension of the SBOM standard", as the roadmap puts it, is accurate.

Security posture is the join between them. A product with a clean SBOM and RSA everywhere is not ready for 2030. A product with ML-KEM in its CBOM, implemented by a library version with a known critical vulnerability, is not secure today.

One honest caveat, because a buyer's auditor will raise it if we do not. An inventory is evidence, not proof. A CBOM that lists ML-KEM says the capability is in the build; it does not say the deployed system negotiates it, that the server config did not quietly fall back to classical key exchange, or that the migration works under real traffic. Those answers still come from testing: handshake scans, configuration checks, interoperability runs. What the CBOM and SBOM give you is the list of what to test, and a record of what you claimed, release by release, to check the test results against.

## What the Proposal Does Not Do (Yet)

It would be easy to oversell this, so let us not.

- **It is a proposal.** Parliament and the Council will now negotiate it under the ordinary legislative procedure. The articles above can change, shrink or disappear. The six-month procurement clock only starts once a final Regulation is published and in force.
- **The procurement duty is narrow at first.** Article 21(1) binds public administration entities in scope of NIS2. Everyone else is "encouraged". If you do not sell to European governments, the direct obligation does not touch you.
- **"Supports PQC" is not defined yet.** That comes later in implementing acts, built on ENISA's Agreed Cryptographic Mechanisms. Nobody can tell you today what evidence a buyer will be required to collect.
- **There is no CBOM mandate.** Neither the Act nor the roadmap requires a CBOM. The roadmap recommends one. The proposal specifies no mandatory inventory format; any other applicable inventory obligations still need to be checked.
- **CBOM tooling is young.** Generators disagree on how to represent the same asset, and coverage of binaries and firmware is patchy. That is a real cost, and part of why it pays to start before a deadline makes it urgent.

All of which is a defensible reason to wait for the final text. We would still argue against it, for one reason: every useful answer to a future implementing act starts with knowing where your cryptography is, and the roadmap's own description of that step is "no-regret". If the Act passes as written, suppliers will be asked to show PQC support or a documented migration plan. If it is watered down, the roadmap milestones, the [CRA](/compliance/eu-cra/), and the UK and Singapore regulators are still pointing at the same inventory.

## What To Do Now

1. **Generate a CBOM for one product.** Pick the one most likely to end up in a public-sector tender. Tools like [cbomkit](https://github.com/PQCA/cbomkit) and [cdxgen](https://github.com/CycloneDX/cdxgen) can produce CycloneDX CBOMs from source. Check the output with our free [CBOM validator](/tools/cbom-checker/).
2. **Make it per release, not per quarter.** The inventory has to answer "which version", the same way your SBOMs do. Generate both in CI, for every release, and keep them together.
3. **Link crypto to components.** For each quantum-vulnerable algorithm, know which component and version provides it. That is your migration backlog, ranked by the products that live longest in the field.
4. **Write the migration plan now.** Article 21(4) asks for "a documented migration plan" where PQC is not yet available. The roadmap asks that products with an expected lifetime beyond 2030 be upgradable to PQC, with post-quantum signatures protecting the update mechanism. If you ship firmware, that last point is yours.
5. **Get ready to share it.** A buyer asking whether your product supports PQC will want something more than a sentence in a tender response. A CBOM and SBOM for the release they are buying is a better answer.

## How sbomify Helps

sbomify stores SBOMs and CBOMs side by side, per component and per release. Upload a CycloneDX CBOM, or let [sbomify-action](https://github.com/sbomify/sbomify-action) send one from CI, and it is auto-detected and turned into a crypto-asset inventory. Each asset is graded against NIST post-quantum guidance, and the workspace **Cryptography** page shows which components are at risk and which quantum-vulnerable algorithms to migrate first. Crypto assets embedded in ordinary SBOMs are picked up too.

Because the CBOM sits next to the SBOM for the same release, the questions above are lookups: which releases still use RSA key exchange, which component brings it in, whether that component has known vulnerabilities, and whether the release that was supposed to fix it actually shipped. When a customer or public buyer asks for evidence, your [Trust Center](/faq/what-is-a-trust-center/) can publish CBOMs alongside SBOMs and VEX with the same access controls, and expose them over the [Transparency Exchange API](/faq/how-do-i-enable-tea-in-sbomify/).

More background: [what a CBOM is and how sbomify supports it](/faq/what-is-a-cbom/), and [the release where sbomify went quantum-ready](/2026/07/07/announcing-sbomify-v26-7-0-the-one-that-gets-quantum-ready/).

## Official Sources

- [European Commission: Commission proposes Quantum Act and new Sovereign Tech Equity Fund](https://digital-strategy.ec.europa.eu/en/news/commission-proposes-quantum-act-and-new-sovereign-tech-equity-fund-strengthen-europes-industrial) (25 November 2026)
- [European Commission: Proposal for a Regulation (Quantum Act), COM(2026) 965](https://digital-strategy.ec.europa.eu/en/library/proposal-quantum-act)
- [European Commission: The Quantum Act explained (FAQ)](https://digital-strategy.ec.europa.eu/en/faqs/quantum-act-explained)
- [European Commission: The Quantum Act policy page](https://digital-strategy.ec.europa.eu/en/policies/quantum-act)
- [NIS Cooperation Group: A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography) (June 2025)
- [Commission Recommendation (EU) 2024/1101 on a Coordinated Implementation Roadmap for the transition to Post-Quantum Cryptography](https://digital-strategy.ec.europa.eu/en/library/recommendation-coordinated-implementation-roadmap-transition-post-quantum-cryptography) (11 April 2024)
- [CycloneDX: Cryptography Bill of Materials](https://cyclonedx.org/capabilities/cbom/)
