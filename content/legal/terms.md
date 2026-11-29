---
title: Terms of service
version: 1.0
effectiveDate: "2026-11-29"
lastUpdated: "2026-11-29"
---

# Terms of service

**Version 1.0, effective 2026-11-29. Last updated 2026-11-29.**

> ## The short version
>
> - SRVJ is a browser-based diagram editor and whiteboard. It is under active development.
> - You keep ownership of the work you create and give us only the limited rights needed to run SRVJ.
> - You are responsible for your account and the content you create or share.
> - Project sharing and room-link access depend on rules that need confirmation against the backend.
> - Export diagrams you cannot afford to lose; the service is provided “as is” and “as available.”
> - Some legal terms and operator details still need confirmation before publication.

## Who may use SRVJ?

You may use SRVJ if you can form a binding agreement. The frontend does not state or enforce a minimum age or guardian-consent rule. If you accept these terms for an organisation, you confirm that you have authority to bind it.

## What is the service?

SRVJ is a browser-based diagram editor and whiteboard. It is under active development, so features may change or be removed. We make no promise of uninterrupted access or support.

The app presents SRVJ as free. The checked-in frontend has no billing or payment flow. These terms do not describe any plan or payment service offered elsewhere.

## What must you do with your account?

Give accurate information and keep your sign-in details safe. You are responsible for activity under your account. The repository does not identify an account-support contact. Use account settings to sign out and change available profile details.

You may stop using SRVJ at any time. You can request account deletion in account settings. The frontend calls `DELETE /user/delete` and clears the local session; server-side deletion scope, timing, and retention are not documented in this repository.

## Who owns your content?

You keep ownership of the diagrams, text, images, and other content you create or upload, subject to rights held by others.

To use frontend features, your content is sent to the SRVJ API for project loading, saving, and collaboration. The legal operator and scope and duration of any licence for this processing are not identified in this repository. Server backup and deletion periods are also not documented. Confirm these terms with the operator before publication.

## What happens when you share or collaborate?

You control whom you invite or share a link with, and you are responsible for the content you share. The app can add a room identifier to an editor URL, and project invitations use signed links. The project editor requires sign-in. The backend rules for project visibility and link access are not available in this repository.

The project editor requires sign-in. The frontend supports `PRIVATE`, `PUBLIC`, and `UNLISTED` visibility values but does not contain the backend rules that define access for each. A room identifier can be added to the URL; the frontend does not set its expiry or establish whether it grants access to diagram content. Project invitations use signed links that the frontend treats as expiring after six hours. Confirm server-side access and revocation behavior before relying on these controls.

The frontend supports project invitations, but backend permissions for invited collaborators are not documented in this repository. Share content only with people you intend to access it.

## What may you not do?

Do not use SRVJ to:

- Break the law or violate another person’s rights.
- Upload malware or try to bypass security or access controls.
- Scrape, overload, disrupt, or interfere with the service.
- Harass, threaten, deceive, or impersonate another person.
- Use automated methods to copy SRVJ or build a competing service.

## How do you report content?

The repository does not identify a content-reporting contact or process. It does not document review times or outcomes. Publish a reporting route before inviting users to submit reports.

## Who owns SRVJ?

The repository includes an MIT License for source code. Its copyright notice names SRVJ; third-party components are governed by their own licences. This does not establish ownership of the service name, logo, or design. Review the repository's `LICENSE` and third-party notices for applicable terms.

## How does the Privacy Policy apply?

Our [Privacy Policy](/privacy) explains how the app handles information.

## When can access end?

You may stop using SRVJ at any time. We may suspend or end access for a breach of these terms, abuse, or legal reasons. Where practical, we will explain why.

The editor provides JSON export for an individual diagram. The frontend does not document a post-termination export window or server backup and records-retention periods.

## What promises do we make about the service?

SRVJ is provided “as is” and “as available,” to the extent the law allows. Do not rely on SRVJ as the only copy of important work. Export diagrams you cannot afford to lose.

## What liability applies?

These terms do not define liability caps, exclusions, or indemnities. The operator must obtain qualified legal review before adding those provisions or relying on these terms.

## How can these terms change?

Updated terms can be posted on this page. This repository does not define a notice period or method for notifying users about material changes. Continued-use acceptance may depend on applicable law.

## Which law and courts apply?

These terms do not select governing law, courts, or arbitration. The operator must obtain qualified legal review before adding a venue or dispute-resolution clause.

## Other terms

These terms and the [Privacy Policy](/privacy) describe use of SRVJ, but the legal operator is not identified in this repository. Identify the contracting party before relying on this agreement. If a court finds one part invalid, the remaining parts continue to apply. If we do not enforce a term once, that does not waive our right to enforce it later.

## Contact

The repository does not identify a support or legal contact address or the service's legal operator. Publish both before using these terms as a user agreement.

## Changelog

| Version | Date | Summary |
| --- | --- | --- |
| 1.0 | 2026-11-29 | First draft for review. |
