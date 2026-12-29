---
title: "How do I track compliance controls in sbomify?"
description: "Activate a compliance framework such as SOC 2, ISO 27001 or NIST in sbomify, set control statuses for the workspace, override them per product, and show active frameworks on your Trust Center."
answer: "Open Settings, then the Controls tab, and activate a framework such as SOC 2 Type II. Its controls are grouped by category. Set a whole category at once, or a single control. Every product inherits these statuses as its defaults, and each product's Compliance tab lets you override a control where that product differs. Active frameworks also show on your Trust Center."
tldr: "Controls are set once for the workspace and inherited by every product, with per-product overrides where needed. Active frameworks appear on your Trust Center with how much of each is in place. A workspace on Vanta can connect its own Vanta application under Settings, Integrations and sync its frameworks in."
weight: 56
keywords: [compliance controls, SOC 2, ISO 27001, NIST, compliance frameworks, control status, product override, OSCAL catalog, Trust Center compliance, Vanta, Vanta integration, controls:manage]
url: /faq/how-do-i-track-compliance-controls/
---

## Walkthrough

{{< video-embed-native video_url="https://marketing-assets.sbomify.com/screencasts/compliance_controls.webm" title="How to track compliance controls in sbomify" description="Narrated screencast: activate SOC 2 Type II on the Controls tab, set statuses by category and by control, override a control on one product, and see the framework on the Trust Center." upload_date="2026-10-28T00:00:00Z" >}}

## Setting workspace defaults

1. Open **Settings** and go to the **Controls** tab. It lists the frameworks you can work to, such as SOC 2, ISO 27001, and NIST
2. Click **Activate** on the framework you want, for example **SOC 2 Type II**
3. Its controls are grouped by category. Open a category and use **Set this category to** to set every control in it at once
4. Or set a single control with its status menu: **Compliant**, **Partial**, **Not Implemented**, or **Not Applicable**

Every product inherits these statuses as its defaults.

If your framework is not listed, click **Import catalog** to add one in OSCAL JSON format, from a file or a public URL.

## Overriding a control for one product

Each product has a **Compliance** tab under **Product details**, with the same checklist, starting from the workspace defaults. Change a control where this product differs, and it is marked as a **Product override**.

## Changing controls through the API

Controls are workspace configuration, so only owners and admins can change them. An API token needs the `controls:manage` action, which only a **Full access** token has. A **Read-only**, **Publish only** or **AI agent** token gets a 403. See [How do I create an API token?](/faq/how-do-i-create-an-api-token/).

## Importing frameworks from Vanta

If you already track your compliance programme in Vanta, sbomify can read it instead of you retyping it. The connection is read-only: sbomify never writes back to Vanta.

Each workspace connects with its own Vanta application. A workspace admin sets it up:

1. In Vanta, open **Settings**, then **Developer Console** (this needs the Vanta Admin role), and click **Create**
2. Choose **Manage Vanta** as the application type, not **Build Integrations**
3. Under **Access level**, choose **Read**, then generate a client secret
4. In sbomify, open **Settings**, then **Integrations**, and enter the **Client ID** and **Client secret** in the Vanta section

The Integrations tab walks through the same steps. Use that Vanta application for sbomify only: Vanta keeps one active token per application, so sharing it with another tool disconnects one of them.

sbomify syncs every few hours, and you can start one with **Sync now**. Each Vanta framework arrives as its own framework, marked active, with the statuses Vanta reports. It is not shown on your Trust Center until you switch it on in the Vanta section of the Integrations tab.

When you already track the same framework by hand, such as SOC 2, the sync links each Vanta control to the matching control in your own framework instead of leaving two unrelated copies. Linking changes nothing in your own framework: every status you set stays as it is. The Integrations tab shows which framework each Vanta framework is linked to.

If you connected Vanta before sbomify 26.12.0, the connection needs your own Vanta application. Its next sync fails and asks an admin for a client ID and secret. Enter them in the same form, and the synced frameworks are kept.

## On your Trust Center

Active frameworks also show on your [Trust Center](/faq/how-do-i-set-up-a-trust-center/), with how much of each is in place. They are listed compactly: each framework opens on its own, and shows the controls that are complete inside it. Frameworks from Vanta are shown the same way as the ones you track by hand.

## Further reading

- [How do I use CRA compliance in sbomify?](/faq/how-do-i-use-cra-compliance/) - the CRA assessment, which works per product
- [How do I upload compliance documents?](/faq/how-do-i-upload-compliance-documents/) - attach the SOC 2 report or ISO certificate itself
- [How do I set up a Trust Center?](/faq/how-do-i-set-up-a-trust-center/) - where active frameworks are shown
- [How do I create an API token?](/faq/how-do-i-create-an-api-token/) - the scope a token needs to change controls
