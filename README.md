# @n8n-dev/n8n-nodes-signl4

![signl4 Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-signl4.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-signl4)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing signl4 API integrations by hand.**

Every time you connect n8n to signl4, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to signl4 took 5 minutes, not half a day?**

This node gives you **11+ resources** out of the box: **Alerts**, **Categories**, **Duties**, **Events**, **Prepaid**, and 6 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-signl4
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-signl4`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **signl4 API** → paste your API key
3. Drag the **signl4** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Alerts</b> (19 operations)</summary>

- Post Trigger Alert
- Post Confirms all visible alerts
- Post Acknowlegde multiple alerts
- Post Close all acknowledged alerts
- Post Close multiple alerts
- Post Gets alerts paged
- Get Alert Report
- Post Queue undo of multiple acknowledgments
- Post Withdraw closure of multiple alerts
- Get Alert
- Post Acknowledge an alert
- Post Annotate Alert
- Get annotations of an alert
- Get attachments of an alert
- Post Close an alert
- Get alert notifications
- Get an overview alert
- Post Undo the acknowledgement of an alert
- Post Undo the closure of an alert

</details>

<details>
<summary><b>Categories</b> (8 operations)</summary>

- Get s the names of all alert category images You can get the image by going to account signl4 com images alerts categoryImageName svg
- Get all categories
- Post Create a new category
- Get metrics for all categories
- Delete an existing category
- Put Update an existing category
- Get category subscriptions
- Post Set category subscriptions

</details>

<details>
<summary><b>Duties</b> (7 operations)</summary>

- Get Information about downloadable reports
- Get duty assistant info for a team
- Get Returns information about all duties that belong to the team
- Post Create Update given duty schedule
- Post Delete duty schedules in range
- Post Save multiple schedules It is possible to override existing schedules if you wish
- Delete a specific duty

</details>

<details>
<summary><b>Events</b> (3 operations)</summary>

- Post Get overview event paged
- Get overview event
- Get event parameters

</details>

<details>
<summary><b>Prepaid</b> (8 operations)</summary>

- Get your subscription s current prepaid balance
- Get your subscription s current prepaid settings
- Put Update your subscription s current prepaid settings
- Get your subscription s prepaid transactions
- Get a subscription s current prepaid balance
- Get a subscription s current prepaid settings
- Put Update a subscription s current prepaid settings
- Get a subscription s prepaid transactions

</details>

<details>
<summary><b>Scripts</b> (9 operations)</summary>

- Get Returns all script instances of the SIGNL4 team
- Post Creates a new script instance in the in the SIGNL4 team
- Delete s a script instance
- Put Updates a given script instance typically used for updating the configuration of a script
- Put Updates custom data of a given script instance which includes its display name
- Post Disables a given script instance
- Post Enables a script instance
- Get Returns all available inventory scripts which can be added to a SIGNL4 subscription
- Get Returns all inventory scripts

</details>

<details>
<summary><b>Subscriptions</b> (5 operations)</summary>

- Get infos of all available managed subscriptions
- Get Returns the subscription s channel price information
- Get Returns the features of a specified subscription
- Put Updates a subscriptions profile
- Get s a subscription s user licenses

</details>

<details>
<summary><b>Teams</b> (8 operations)</summary>

- Get infos for all teams of the subscription
- Get infos of all teams
- Get information about downloadable alert reports
- Get s alert settings of a specific team
- Post Sets alert settings of a specific team
- Get s event sources of a specific team
- Put Updates team profile of a team
- Get s setup progress of a specific team

</details>

<details>
<summary><b>Teams Memberships</b> (5 operations)</summary>

- Get all invites of a team
- Post Invite users to a team
- Post Sends invite email again if an invite exists
- Delete Removes a user or invitation from a team and may delete the user if he is not in any team
- Put Update user s team membership

</details>

<details>
<summary><b>Users</b> (11 operations)</summary>

- Get all Users
- Put Updates the password of a user
- Post Checks if a user has the provided permission
- Get duty status by user ID
- Get Users Image
- Post Uploaded a profile image for a specified user
- Put Updates user profile of an user
- Post Punch User in
- Post Punch User in as Manager
- Post Punch User out
- Get s setup progress of a specific user

</details>

<details>
<summary><b>Webhooks</b> (7 operations)</summary>

- Get Webhooks
- Post Create WEBHOOK
- Delete WEBHOOK by ID
- Get WEBHOOK by ID
- Put Update WEBHOOK by ID
- Post Ability to enable a WEBHOOK
- Post Ability to disable a WEBHOOK

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from signl4 docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official signl4 OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **signl4** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the signl4 API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
