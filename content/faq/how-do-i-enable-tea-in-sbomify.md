---
title: "How do I enable the Transparency Exchange API (TEA) in sbomify?"
description: "Step-by-step guide to enabling the Transparency Exchange API (TEA) in sbomify for automated SBOM discovery and distribution."
answer: "Turn on your Trust Center under Settings > Trust Center and add a custom domain. Once the domain is verified, switch on Transparency Exchange API (TEA) in the Sharing section. TEA requires a Business plan or higher."
tldr: "Turn on your Trust Center under Settings > Trust Center and add a custom domain. Once the domain is verified, switch on Transparency Exchange API (TEA) in the Sharing section. sbomify serves TEA 1.0.0, and product pages show each TEI as tei://<domain>/uuid/<uuid>. TEA requires a Business plan or higher."
plan: "Business+"
weight: 72
keywords: [TEA, Transparency Exchange API, SBOM distribution, SBOM discovery, sbomify TEA, enable TEA, .well-known/tea, TEA 1.0.0, TEI, libtea]
url: /faq/how-do-i-enable-tea-in-sbomify/
---

## Walkthrough

{{< video-embed-native video_url="https://marketing-assets.sbomify.com/screencasts/tea_enabling.webm" title="How to enable TEA in sbomify" description="Narrated screencast: switch on the Trust Center, verify a custom domain, turn on the Transparency Exchange API, and copy the discovery endpoint." upload_date="2026-10-28T00:00:00Z" >}}

## What is TEA?

The [Transparency Exchange API (TEA)](https://github.com/CycloneDX/transparency-exchange-api) is a standardized, format-agnostic API for automating software supply chain transparency. Developed within ECMA TC54, it provides a standard way for vendors and open-source projects to share transparency artifacts with downstream consumers.

TEA goes beyond just SBOMs. It supports sharing a range of artifact types:

- **SBOMs** - Software Bill of Materials
- **VEX/VDR** - Vulnerability exploitability and disclosure reports
- **CLE** - Common Lifecycle Enumeration (ECMA-428)
- **CDXA** - CycloneDX Attestations for standards compliance
- **HBOM, AI/ML-BOM, SaaSBOM, CBOM** - Hardware, AI/ML, SaaS, and Cryptography BOMs

Instead of manually exchanging files via email or portals, TEA lets consumers programmatically discover and retrieve artifacts for any product release using a standard API.

## Enabling TEA

TEA is available on the **Business** plan and above. It is delivered through your Trust Center, so the Trust Center must be enabled, and TEA discovery only answers on a validated custom domain (or, where your sbomify instance offers one, your Trust Center subdomain). The feature is currently in beta.

To enable it:

1. Open **Settings** and go to the **Trust Center** tab
2. Switch on **Enable Trust Center**
3. Under **Custom domain**, enter your domain (for example `trust.yourcompany.com`) and click **Save domain**
4. Add the CNAME records shown (one for the domain, one for automatic SSL certificates) with your DNS provider. sbomify verifies the domain automatically, and its status changes to **Verified**
5. In the **Sharing** section, switch on **Transparency Exchange API (TEA)**

After TEA is enabled, the **TEA discovery endpoint** appears under the toggle, ready to copy. It lives at `https://<your-custom-domain>/.well-known/tea`. Consumers can hit that endpoint to programmatically discover and pull your published SBOMs and other transparency artifacts. A TEA client follows it to your public products, and from there to each release and its artifacts. TEA support in sbomify is in beta.

## Which TEA version sbomify serves

sbomify serves TEA **1.0.0**, at `/tea/v1.0.0/` on your custom domain, and at `/public/<workspace_key>/tea/v1.0.0/` on the sbomify app host. `.well-known/tea` and `/discovery` list `1.0.0` as the only version.

TEA 0.4.0 is no longer served. Requests to `/tea/v0.4.0/...` get a 404. If you consume sbomify with [libtea](https://github.com/sbomify/py-libtea), the Python TEA client, versions 26.x find 1.0.0 on their own. Clients on libtea 0.5.x only speak 0.4.0 and stop working, so upgrade them.

## Sharing your product's TEI

Each public product page shows its Transparency Exchange Identifier (TEI), ready to copy, in the form `tei://<your-domain>/uuid/<uuid>`. That is the value to give consumers: a TEA client turns it into the discovery request for your domain.

A TEI in the older `urn:tei:...` form that you shared before still resolves through `/discovery`. TEA clients only route that form to 0.4.0, though, so share the `tei://` form from now on.

## Further reading

- [How do I set up a Trust Center?](/faq/how-do-i-set-up-a-trust-center/) - the Trust Center and custom domain TEA runs on
- [How do I create a software release?](/faq/how-do-i-create-a-software-release/) - the releases a TEA client walks through
- [What is a CBOM?](/faq/what-is-a-cbom/) - CBOMs are served over TEA too
