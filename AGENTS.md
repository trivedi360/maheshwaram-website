# Shared Agent Instructions — Hotel Maheshwaram Palace Website

## Project identity
- Project: Official website for Hotel Maheshwaram Palace
- Location: Sitamarhi, Bihar, India
- Repository: trivedi360/maheshwaram-website
- Current phase: Phase 1 — website development only
- Project owner: Nikosta

## Mandatory reading
Before any task, read this file and the relevant files in `project-docs/` and `agent-instructions/`. In particular, consult:
- `project-docs/client-discovery-summary.md`
- `project-docs/confirmed-hotel-facts.md`
- `project-docs/requirements.md`
- `project-docs/website-structure.md`
- `project-docs/design-guidelines.md`
- `project-docs/project-workflow.md`

## Source-of-truth and conflicting information
The latest client discovery response supplied to the project owner is the current source for client-provided information. The summary in `client-discovery-summary.md` records whether each item is confirmed, unclear, or pending.
- Do not carry forward superseded figures from older notes.
- Current client response says 4 rooms and 5 flats. Older notes said 8 rooms and 2 flats. Do not use the older figures.
- Use the property name "Hotel Maheshwaram Palace" in customer-facing content unless the owner approves a different brand treatment.
- Do not convert ambiguous checkbox exports into confirmed selections.
- If sources conflict or a detail is unclear, stop and ask the project owner. Do not guess.

## No-invention rule
Never invent or assume address details beyond the client-provided address, room categories, bed types, occupancy, prices, amenities, dining menu/cuisine, operating hours, policies, event capacity, conference equipment, review text/ratings, nearby distances, contact numbers for public display, or booking availability.
The form's "8" capacity entry is ambiguous; do not interpret it as occupancy per room or property capacity until clarified.
Do not publish any item marked pending, unclear, or awaiting approval as fact.

## Phase 1 scope
Phase 1 is website development only: design and build the approved responsive website, content structure, enquiry/contact interactions, and agreed technical SEO/accessibility/performance foundations.
Do not silently add OTA listing management, social media management, Google Business Profile administration, email subscription purchase, paid marketing, booking engine, live inventory, payment gateway, or hotel-management software. Treat these as excluded or separately approved work according to the signed agreement.
The client discovery form gathers information about wider digital setup; it does not by itself expand the contracted Phase 1 scope.

## Development rules
- Inspect the repository and existing code before changing anything.
- Follow the approved technology stack and conventions.
- Do not add major dependencies or change architecture without approval.
- Make only task-related changes; do not overwrite unrelated work.
- Use reusable components, semantic HTML, responsive layouts, accessible controls, and optimised authentic imagery.
- Never use stock imagery as if it depicts the actual property.
- Keep secrets and personal data out of source code and public assets.

## Git and collaboration rules
- Work only on the branch assigned by the owner.
- Never develop directly on `main`.
- Do not force-push, delete branches, merge pull requests, or commit unless explicitly authorised.
- Do not allow multiple agents to edit the same files concurrently.
- Report assumptions, blockers, and files changed.

## Production and security restrictions
The project owner personally handles DevOps, hosting, DNS, production access, deployment, and final release.
Agents must not request or access production credentials, change DNS/hosting, modify production databases, or deploy.
Never ask the client to send passwords through forms, chat, email, or repository files. Use owner-controlled, authorised access methods where needed.

## Verification and completion report
Run relevant checks and report only results actually observed. Every task report must state:
1. Task and objective
2. Files created/modified
3. Work completed
4. Tests/checks run and results
5. Known issues and limitations
6. Unconfirmed information or assumptions
7. Risks and approvals required
8. Recommended next step

The project owner has final authority over requirements, design, scope, merges, deployment, and release.
