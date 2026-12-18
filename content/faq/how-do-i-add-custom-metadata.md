---
title: "How do I add custom metadata to products and components in sbomify?"
description: "Attach your own key/value pairs, such as an owner, cost centre or tier, to sbomify products and components, in the app or through the API. Only members of your workspace can see them."
answer: "On a product, open the Metadata tab under Product details and click Add fields. On a component, open the Component actions menu, choose Metadata and edit the Custom Metadata section. Each entry is a key and a plain text value, up to 50 per item. You can also set them through the API by updating the item's custom_metadata field. Custom metadata is internal: only members of the workspace that owns the item can see it, never Trust Center visitors."
tldr: "Custom metadata is a set of your own key/value pairs on a product or component, such as an owner, cost centre or deployment tier. Add it in the app or through the API. It stays inside your workspace and never shows on your Trust Center."
weight: 75
keywords: [custom metadata, key value metadata, product metadata, component metadata, custom fields, tags, owner, cost centre, sbomify API, custom_metadata]
url: /faq/how-do-i-add-custom-metadata/
---

## What it is for

Your workspace often needs to keep its own facts next to a product or component: the team that owns it, a cost centre, a ticket queue or a deployment tier. None of these belong in an SBOM. Custom metadata gives each product and component a set of key/value pairs for them.

The values are plain text. There are no types and no nesting.

## On a product

1. Open the product and, under **Product details**, open the **Metadata** tab
2. Click **Add fields**, or **Edit** if the product already has some
3. Enter a key and a value on each row, and add rows as you need them
4. Save

## On a component

1. Open the component, open the **Component actions** menu and choose **Metadata**
2. Edit the metadata and add your pairs under **Custom Metadata**
3. Save

## The rules

- Up to 50 pairs per product or component
- Keys are up to 128 characters and must be unique. Spaces at the start or end of a key or value are trimmed, so a key typed with a trailing space is the same key as one without
- Values are up to 1,024 characters. An empty value is allowed
- Rows you leave completely blank are dropped
- Pairs are listed in alphabetical order of their keys

## Through the API

Products and components have a `custom_metadata` field in the API: an object of string keys to string values. Send it when you update a product or component (`PUT` or `PATCH`) to set the pairs. It replaces the whole set, so send every pair you want to keep. Reading the product or component returns it:

```json
{
  "custom_metadata": {
    "cost-centre": "CC-1042",
    "owner": "platform-team",
    "tier": "1"
  }
}
```

The same rules apply, and a payload that breaks one is refused with the reason.

## Who can see it

Custom metadata is internal to your workspace. Members who can read the product or component see it in the app and in the API. Trust Center visitors, guests, anonymous API callers and members of other workspaces never see it, even on a public product: the API returns an empty object to them.

## Further reading

- [How do products work in sbomify?](/faq/how-do-products-work-in-sbomify/) - products, components and how they fit together
- [How do I create an API token?](/faq/how-do-i-create-an-api-token/) - to set custom metadata from a script
- [How do I set up a Trust Center?](/faq/how-do-i-set-up-a-trust-center/) - what visitors do see
