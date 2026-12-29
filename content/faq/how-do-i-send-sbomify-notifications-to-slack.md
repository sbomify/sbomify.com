---
title: "How do I send sbomify notifications to Slack?"
description: "Connect Slack to your sbomify workspace and post the VEX approval queue, new vulnerabilities and a daily vulnerability digest to the channels you choose."
answer: "Open Settings, then the Integrations tab, and click Connect Slack. Approve the sbomify app in Slack, then choose a channel for each message: the VEX approval queue, new vulnerabilities and the daily vulnerability digest. Each can go to its own channel or be turned off. Disconnecting stops every message and revokes sbomify's token in Slack."
tldr: "Slack gets three kinds of message from sbomify: VEX rulings waiting for approval, new vulnerabilities at the severity you pick, and a daily digest. Owners and admins connect it under Settings, Integrations, and choose a channel for each."
weight: 66
keywords: [Slack, Slack notifications, sbomify Slack, Slack integration, vulnerability alerts, VEX approval, daily digest, new vulnerabilities, notifications]
url: /faq/how-do-i-send-sbomify-notifications-to-slack/
---

## What sbomify posts

Slack is a one-way connection: sbomify posts to it and reads nothing back except your channel list. There are three kinds of message:

| Message                    | When it is posted                                                                                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| VEX approval queue         | Each time a VEX ruling is sent for approval, for example by an AI agent                                                                                                                  |
| New vulnerabilities        | When a scan finds a vulnerability a component did not have before, at or above the severity you choose (High and above by default). One already covered by a published VEX is not posted |
| Daily vulnerability digest | Once a day: open vulnerabilities by severity, known exploited ones, what opened and closed in the last 24 hours, rulings waiting for review, and the top priorities                      |

A rescan, a second scanner or a new SBOM of the same component that reports the same vulnerability again does not count as new, so it is not posted twice.

## Connecting Slack

Owners and admins can connect Slack:

1. Open **Settings** and go to the **Integrations** tab
2. In the Slack section, click **Connect Slack**
3. Slack asks you to approve the sbomify app for your Slack workspace. Approve it, and you are sent back to sbomify
4. Choose a channel for each message. Pick **Off** for the ones you do not want. For **New vulnerabilities**, also choose which severities to post
5. Click **Send test** next to a message to check that it reaches the channel

sbomify can post to any public channel. A private channel only appears in the list after you invite the sbomify app to it in Slack.

If a channel is archived or the app is removed from it, that one message shows the error on the Integrations tab, and the other messages keep working.

## Disconnecting

Click **Disconnect** in the Slack section. sbomify stops posting to every channel and asks Slack to revoke its token, so the app no longer works in your Slack workspace. If Slack cannot be reached at that moment, sbomify tells you to remove the app in Slack yourself.

Disconnecting also clears your channel choices. If sbomify asks you to reconnect Slack, reconnecting to the same Slack workspace keeps them, and connecting a different Slack workspace clears them.

## Self-hosting

On a self-hosted install, an operator first creates a Slack app and gives sbomify its client ID and secret. The [self-hosting guide](/self-hosting/#slack) covers the setup. Until then, Slack shows as not available.

## Further reading

- [How do I triage vulnerabilities?](/faq/how-do-i-triage-vulnerabilities/) - the Review tab the VEX approval queue points to
- [How do AI agents work in sbomify?](/faq/how-do-ai-agents-work-in-sbomify/) - where most rulings waiting for approval come from
- [How do I enable vulnerability scanning?](/faq/how-do-i-enable-vulnerability-scanning/) - the scans that find new vulnerabilities
- [How does sbomify count vulnerabilities?](/faq/how-does-sbomify-count-vulnerabilities/) - what the digest's totals mean
