---
title: Privacy policy
version: 1.0
effectiveDate: "2026-11-29"
lastUpdated: "2026-11-29"
---

# Privacy policy

**Version 1.0, effective 2026-11-29. Last updated 2026-11-29.**

> ## The short version
>
> - The frontend sends account details, profile details, and project diagrams to SRVJ API features. Server-side collection is not described in this repository.
> - Signed-in project diagrams go to the SRVJ API. Local canvases and preferences use browser storage.
> - We use Google sign-in, Google Fonts, and Vercel Web Analytics. Vercel says its analytics does not use cookies.
> - Project sharing and room access depend on backend rules that need confirmation.
> - This notice describes behavior verified in the SRVJ frontend. It does not establish what separate backend services do.
> - Some details, including retention, legal bases, and contact information, still need confirmation.

## Who runs SRVJ?

SRVJ is operated by [PLACEHOLDER: legal name or individual operator]. Contact the privacy team at [PLACEHOLDER: privacy contact email].

## What information do we collect?

### Information you give us

When you create an account, the sign-up form sends your name, email address, and password to the SRVJ API. The frontend uses these details for account creation and sign-in. The legal basis for this processing is not documented in this repository.

Your account profile can include your name, email address, username, and avatar. You can update your name and upload an avatar in account settings. The frontend uses these details to display and manage your account. The legal basis for this processing is not documented in this repository.

If you choose Google sign-in, the frontend either sends a Google Identity Services credential to the API or redirects you to a backend sign-in flow. Which flow is active depends on deployment configuration. The Google profile fields received and the legal basis are not documented in this repository.

### Content you create

Projects can include a title, description, visibility setting, and a diagram. Diagrams can include shapes, text, edges, and metadata. Signed-in project diagrams are loaded from and saved to the SRVJ API. The API's storage provider, location, and legal basis are not documented in this repository.

Account settings can upload an avatar image to the SRVJ API. Its storage location, server-side access rules, and legal basis are not documented in this repository.

### Information collected automatically

The app stores an access token, local diagrams, and display preferences in your browser's local storage. The table below lists the keys used by the app.

| Local-storage key | Purpose | How long it stays |
| --- | --- | --- |
| `srvj:auth-token` | Keeps your signed-in access token available to the app. | Until app code removes or replaces it, or you clear browser storage. The API may also set an HTTP-only `access_token` cookie and an HTTP-only refresh cookie; their lifetimes are not defined in this frontend. |
| `srvj:diagram` | Saves the local editor diagram. | Until overwritten or you clear browser storage. |
| `srvj:demo` | Saves the pen-demo drawing. | Until overwritten or you clear browser storage. |
| `srvj:theme` | Remembers your light or dark theme choice. | Until changed or you clear browser storage. |
| `srvj:sketch` | Remembers your sketch-mode choice. | Until changed or you clear browser storage. |
| `srvj:analytics-consent` | Remembers whether you allowed or declined analytics. | Until you clear browser storage. |

If you allow analytics in the consent prompt, the frontend loads Vercel Web Analytics. If you decline, the frontend does not load it. Vercel says its analytics uses no cookies and uses a visitor hash that resets after one day. Its documentation says analytics may receive page URLs, referrers, approximate location, device type, operating system, and browser information. Your choice is stored in `srvj:analytics-consent` until you clear browser storage. Whether analytics is enabled in production and its legal basis are not documented in this repository.

Our API requests include browser credentials. The frontend code expects HTTP-only authentication cookies, but it does not define their names, attributes, or expiry.

| Cookie | Purpose | Duration |
| --- | --- | --- |
| `access_token` | HTTP-only access cookie, according to a frontend code comment. | Set by the API; attributes and expiry are not defined in this frontend. |
| HTTP-only refresh cookie (name not exposed to frontend) | Refreshes authentication, according to frontend code comments. | Attributes and expiry are not defined in this frontend. |

Vercel says its Web Analytics does not use cookies. The frontend cannot determine whether Google sign-in or backend services set other cookies.

### Information from other services

Google Identity Services provides a credential when you choose Google sign-in. Google Fonts serves the typefaces used by the site. The providers' processing roles, locations, and applicable legal bases are not documented in this repository.

## Does the free whiteboard send your drawing to us?

The pen canvas at `/free` draws in the browser. Its page code does not send drawing strokes to our API. The site separately loads Vercel Analytics, which records page-view data as described above. The public marketing page at `/` is not the whiteboard.

## What can collaborators and link holders see?

The editor has two collaboration paths. Signed-in project diagrams load and save through the SRVJ API and use a Yjs document connection. A separate presence channel can send a participant name and cursor position for a room.

The Share button adds a room identifier to the current URL. The frontend does not set an expiry for this room identifier. The project editor route requires sign-in. The frontend shows `PRIVATE` as “Private” and both `PUBLIC` and `UNLISTED` as “Shared,” but the backend access rules are not in this codebase.

The frontend requires sign-in to open the project editor. It supports `PRIVATE`, `PUBLIC`, and `UNLISTED` visibility values, but backend rules defining access are not available in this repository. Project invitations use signed links that the frontend treats as expiring after six hours. The Share button creates a room identifier in the URL; the frontend does not set its expiry or establish whether it grants access to diagram content. Server-side access and revocation behavior are not documented here.

## How do we use your information?

The frontend uses account details for account creation and sign-in, project information and diagrams for editing and sync, and profile details to display your account. It also calls endpoints for account recovery, project invitations, and in-app notifications. The legal bases and backend use of this information are not documented in this repository.

## Who receives information?

| Provider or service | Information and purpose | Role and location |
| --- | --- | --- |
| SRVJ API and collaboration services | Account requests, project and diagram data, uploads, authentication, collaboration documents, and presence data used by frontend features. | Provider, legal role, and processing locations are not documented in this repository. |
| Vercel Web Analytics | Page-view and device/browser information for site analytics, as described in Vercel's documentation. | Loaded by the frontend only after analytics consent. Production configuration, legal role, and processing location are not documented here. |
| Google Identity Services | Sign-in credentials when you choose Google sign-in. | Provider role and processing location are not documented in this repository. |
| Google Fonts | Browser requests for the fonts used by the site. | Provider role and processing location are not documented in this repository. |
| Email service | Invitation and password-reset messages requested by the app. | The frontend calls email-triggering API endpoints; provider, data, and processing location are not documented here. |

This frontend repository does not document whether the wider service sells or shares personal data.

## Is information transferred outside Egypt?

The frontend loads Google services and can load Vercel Analytics after consent. It sends data to an API whose production location is not recorded in this repository. This repository does not establish destination countries, transfer safeguards, or permits for these services.

## How long do we keep information?

Browser storage remains until the app overwrites or removes it, or you clear it. Vercel says its analytics visitor hash resets after one day. Retention periods for server-side accounts, projects, diagrams, avatars, notifications, invitations, email records, logs, and backups are not documented in this repository.

You can request account deletion in account settings. The frontend calls `DELETE /user/delete` and clears the local session. What the server deletes, when deletion completes, and how backups or legal records are handled are not documented in this repository.

## How do we protect information?

The app sends bearer tokens with authenticated API requests and expects HTTP-only authentication cookies. The Vercel configuration sets `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` headers. These facts do not establish how the API or storage is secured.

The frontend repository does not document the API's transport configuration, server security, storage access controls, or incident-response process. Website security headers do not establish how backend systems are secured.

## What happens if there is a data breach?

This repository does not document an incident-response process or establish the notification duties, recipients, or timelines that apply to SRVJ. Those details require review by the service operator and qualified counsel.

## What rights do you have?

Depending on applicable law, you may ask to be informed, access or correct information, request erasure or restriction, withdraw consent, object to processing, or receive portable information where that right applies.

You can change your name or avatar, or request account deletion, in account settings. The frontend does not provide a separate privacy-request form or document an identity-check process or response deadline. The operator's privacy contact must be published before this notice is used to receive rights requests.

The editor can export a diagram as a JSON file. The app does not provide a full account-data export in this repository.

## How do we handle children’s information?

The sign-up form does not ask for age. This frontend does not state or enforce a minimum age or guardian-consent rule, and does not document what the operator does if a child creates an account.

## Which law applies?

This policy addresses Egypt’s Personal Data Protection Law No. 151 of 2020 and its Executive Regulations, Ministerial Decree No. 816 of 2025. This reference does not replace legal advice about which rules apply to a particular user or activity.

The Egyptian Personal Data Protection Center (PDPC) publishes information and guidance at [pdpc.gov.eg](https://pdpc.gov.eg/). Confirm the applicable complaint route and contact details with counsel before publication.

## How will we tell you about changes?

The policy can be updated on this page. This repository does not define a notice period or a method for notifying users about material changes.

## Contact

The legal operator and a privacy contact address are not identified in this repository. Publish both before using this notice as the service's privacy contact channel.

## Changelog

| Version | Date | Summary |
| --- | --- | --- |
| 1.0 | 2026-11-29 | First draft for review. |
