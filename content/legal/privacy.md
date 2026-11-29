---
title: Privacy policy
version: 1.0
effectiveDate: "[PLACEHOLDER: confirm effective date]"
lastUpdated: "2026-11-29"
---

# Privacy policy

**Version 1.0, effective [PLACEHOLDER: confirm effective date]. Last updated 2026-11-29.**

> ## The short version
>
> - We collect account details, profile details, diagrams, project information, and basic technical data needed to run SRVJ.
> - Signed-in project diagrams go to the SRVJ API. Local canvases and preferences use browser storage.
> - We use Google sign-in, Google Fonts, and Vercel Web Analytics. Vercel says its analytics does not use cookies.
> - Project sharing and room access depend on backend rules that need confirmation.
> - We do not use project content for advertising. [PLACEHOLDER: operator to confirm this statement]
> - Some details, including retention, legal bases, and contact information, still need confirmation.

## Who runs SRVJ?

SRVJ is operated by [PLACEHOLDER: legal name or individual operator]. Contact the privacy team at [PLACEHOLDER: privacy contact email].

## What information do we collect?

### Information you give us

When you create an account, the sign-up form sends your name, email address, and password to our API. We use these details to create and secure your account. [PLACEHOLDER: confirm the lawful basis or consent for each purpose]

Your account profile can include your name, email address, username, and avatar. You can update your name and upload an avatar in account settings. We use these details to identify and manage your account. [PLACEHOLDER: confirm the lawful basis or consent]

If you sign in with Google, the app sends a Google credential to our API or sends you through a Google sign-in flow. [PLACEHOLDER: confirm which Google flow is active, which Google profile fields we receive, and the lawful basis or consent]

### Content you create

Projects can include a title, description, visibility setting, and a diagram. Diagrams can include shapes, text, edges, and metadata. If you use a signed-in project, the app sends its diagram to the SRVJ API to load and save it. [PLACEHOLDER: identify the storage provider, storage location, and lawful basis]

The editor can upload an avatar image. [PLACEHOLDER: confirm where avatar files are stored, who can access them, and the lawful basis]

### Information collected automatically

The app stores an access token, local diagrams, and display preferences in your browser's local storage. The table below lists the keys used by the app.

| Local-storage key | Purpose | How long it stays |
| --- | --- | --- |
| `srvj:auth-token` | Keeps your signed-in access token available to the app. | Until logout, an invalid session, app removal, or you clear browser storage. [PLACEHOLDER: confirm token lifetime and cookie relationship] |
| `srvj:diagram` | Saves the local editor diagram. | Until overwritten or you clear browser storage. |
| `srvj:demo` | Saves the pen-demo drawing. | Until overwritten or you clear browser storage. |
| `srvj:theme` | Remembers your light or dark theme choice. | Until changed or you clear browser storage. |
| `srvj:sketch` | Remembers your sketch-mode choice. | Until changed or you clear browser storage. |
| `srvj:analytics-consent` | Remembers whether you allowed or declined analytics. | Until you clear browser storage. |

If you allow analytics in the consent prompt, the app loads Vercel Web Analytics. If you decline, the app does not load it. Vercel says its analytics uses no cookies and uses a visitor hash that resets after one day. Its documentation says analytics may receive page URLs, referrers, approximate location, device type, operating system, and browser information. Your choice is stored in `srvj:analytics-consent` until you clear browser storage. [PLACEHOLDER: confirm production settings and lawful basis or consent]

Our API requests include browser credentials. The frontend code expects HTTP-only authentication cookies, but it does not define their names, attributes, or expiry.

| Cookie | Purpose | Duration |
| --- | --- | --- |
| [PLACEHOLDER: confirm cookie name] | [PLACEHOLDER: confirm whether this is the access or refresh cookie and its purpose] | [PLACEHOLDER: confirm expiry and cookie attributes] |

Vercel says its Web Analytics does not use cookies. [PLACEHOLDER: confirm whether Google sign-in or any backend service sets other cookies]

### Information from other services

Google provides sign-in credentials when you choose Google sign-in. Google Fonts serves the typefaces used by the site. [PLACEHOLDER: confirm the data each Google service receives, its role, its location, and the lawful basis or consent]

## Does the free whiteboard send your drawing to us?

The pen canvas at `/free` draws in the browser. Its page code does not send drawing strokes to our API. The site separately loads Vercel Analytics, which records page-view data as described above. The public marketing page at `/` is not the whiteboard.

## What can collaborators and link holders see?

The editor has two collaboration paths. Signed-in project diagrams load and save through the SRVJ API and use a Yjs document connection. A separate presence channel can send a participant name and cursor position for a room.

The Share button adds a room identifier to the current URL. The frontend does not set an expiry for this room identifier. The project editor route requires sign-in. The frontend shows `PRIVATE` as “Private” and both `PUBLIC` and `UNLISTED` as “Shared,” but the backend access rules are not in this codebase.

[PLACEHOLDER: explain exactly who can open a project, what Private, Public, and Unlisted mean, what room-link holders can see, how invite links work, and how to stop sharing]

## How do we use your information?

We use account details to create and manage accounts, project information and diagrams to provide editing and sync, and profile details to display your account. We also use email-triggering features for account recovery and project invitations, in-app notifications, and security and reliability work. [PLACEHOLDER: confirm each purpose and its lawful basis]

We do not use project content for advertising. [PLACEHOLDER: operator to confirm]

## Who receives information?

| Provider or service | Information and purpose | Role and location |
| --- | --- | --- |
| SRVJ API and collaboration services | Account requests, project and diagram data, uploads, authentication, collaboration documents, and presence data needed to run the app. | [PLACEHOLDER: identify legal operator, providers, roles, and processing locations] |
| Vercel Web Analytics | Page-view and device/browser information for site analytics, as described in Vercel's documentation. | [PLACEHOLDER: confirm production enablement, contract role, and processing location] |
| Google Identity Services | Sign-in credentials when you choose Google sign-in. | [PLACEHOLDER: confirm active flow, provider role, data, and processing location] |
| Google Fonts | Browser requests for the fonts used by the site. | [PLACEHOLDER: confirm provider role and processing location] |
| Email provider | Invitation and password-reset messages requested by the app. | [PLACEHOLDER: identify provider, data sent, role, and processing location] |

We do not sell personal data. [PLACEHOLDER: operator to confirm]

## Is information transferred outside Egypt?

The app loads Google services and Vercel Analytics, and it sends data to an API whose production location is not recorded in this repository. [PLACEHOLDER: list each transfer outside Egypt, the destination country, provider, safeguards or consent, and any required permits]

## How long do we keep information?

Browser storage remains until the app overwrites or removes it, or you clear it. Vercel says its analytics visitor hash resets after one day. [PLACEHOLDER: confirm the retention periods for account data, projects, diagrams, avatars, notifications, invitations, email records, logs, and backups]

You can request account deletion in account settings. The app calls an account-deletion endpoint and clears the local session, but this repository cannot confirm what the server deletes or when. [PLACEHOLDER: explain deletion timing and any backup or legal-record retention]

## How do we protect information?

The app sends bearer tokens with authenticated API requests and expects HTTP-only authentication cookies. The Vercel configuration sets `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` headers. These facts do not establish how the API or storage is secured.

[PLACEHOLDER: describe confirmed server, transport, access-control, and incident-response measures; do not add unverified certifications or encryption claims]

## What happens if there is a data breach?

We will notify affected people and the competent authority when applicable law requires it. [PLACEHOLDER: counsel to confirm the exact notification duties, recipients, and timelines]

## What rights do you have?

Depending on applicable law, you may ask to be informed, access or correct information, request erasure or restriction, withdraw consent, object to processing, or receive portable information where that right applies.

You can change your name or avatar, or request account deletion, in account settings. For other requests, contact [PLACEHOLDER: privacy contact email]. We will respond within [PLACEHOLDER: confirm response deadline with counsel]. [PLACEHOLDER: confirm the available in-app process, identity checks, and exceptions]

The editor can export a diagram as a JSON file. The app does not provide a full account-data export in this repository.

## How do we handle children’s information?

The sign-up form does not ask for age. The minimum age and guardian-consent rules need confirmation: [PLACEHOLDER: confirm required age and guardian-consent rules]. If we learn that a person below the permitted age created an account, we will take the steps required by law, including [PLACEHOLDER: confirm the account and data action].

## Which law applies?

This policy addresses Egypt’s Personal Data Protection Law No. 151 of 2020 and its Executive Regulations, Ministerial Decree No. 816 of 2025. This reference does not replace legal advice about which rules apply to a particular user or activity.

For complaints, contact [PLACEHOLDER: confirm the data protection authority’s name and contact details].

## How will we tell you about changes?

We will post the updated policy here and give at least [PLACEHOLDER: confirm notice period] days’ notice before material changes take effect. [PLACEHOLDER: confirm how notice will be sent]

## Contact

For privacy questions, contact [PLACEHOLDER: privacy contact email]. The operator is [PLACEHOLDER: legal name or individual operator].

## Changelog

| Version | Date | Summary |
| --- | --- | --- |
| 1.0 | 2026-11-29 | First draft for review. |
