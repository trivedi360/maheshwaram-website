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
- `project-assets/asset-register.md` when preparing or using assets
- `project-docs/project-workflow.md`
- `project-docs/agent-handoffs.md` when taking over or handing off work

## Source-of-truth and conflicting information
Use `project-docs/confirmed-hotel-facts.md` as the current register for website content. The latest direct owner confirmations take precedence over older notes and form entries. `project-docs/client-discovery-summary.md` preserves form evidence and records its current status.
- Use **Hotel Maheshwaram Palace** in customer-facing content.
- Use explicit, unambiguous client evidence for details that the owner has not superseded. Checkbox option labels alone do not establish selections.
- Mark unresolved details **Pending Client Confirmation**. Ask Nikosta if a conflict remains after applying the source hierarchy or if a decision blocks the assigned task.

## No-invention rule
Never invent or assume address details beyond the client-provided address, room categories, bed types, occupancy, prices, amenities, dining menu/cuisine, operating hours, policies, event capacity, conference equipment, review text/ratings, nearby distances, contact numbers for public display, or booking availability.
The confirmed maximum of eight guests applies to each flat. Omit pending facts from public pages, metadata, structured data and components.
Use `7779957588` only for WhatsApp. The official hotel email is `maheshwaram2026@gmail.com`. Never publish the form email `itzone.stm@gmail.com` as hotel contact information.

## Phase 1 scope
Phase 1 is an enquiry-based website with the seven primary pages in `project-docs/website-structure.md`. Launch in English only. Keep content reusable for future Hindi support. Hindi translations and a language selector are outside this phase.
The scope includes the responsive design, approved hotel content, enquiry and contact interactions, and technical SEO, accessibility, and performance foundations. Phase 1 excludes live inventory, a booking engine, a payment gateway, hotel-management software, a separate backend or database, and unapproved third-party integrations.
Treat OTA listing management, social media management, Google Business Profile administration, email subscription purchase, and paid marketing as separate work under the signed agreement.
The client discovery form gathers information about wider digital setup; it does not by itself expand the contracted Phase 1 scope.

## Development rules
- Inspect the repository and existing code before changing anything.
- Follow the technology stack and conventions approved by Nikosta. For the first implementation task, use the source location and branch baseline Nikosta assigns.
- Follow the Contemporary Premium design tokens and typography in `project-docs/design-guidelines.md`.
- Do not add major dependencies or change architecture without approval.
- Make only task-related changes; do not overwrite unrelated work.
- Use reusable components, semantic HTML, responsive layouts, accessible controls, and optimised authentic imagery.
- Never use stock imagery as if it depicts the actual property.
- Keep original client assets outside Git. Use only approved web-ready copies in `website-code/public/assets/`.
- Keep secrets and personal data out of source code and public assets.

## Git and collaboration rules
- Work only on the branch assigned by the owner.
- Never develop directly on `main`.
- Nikosta alone approves and performs merges. Agents may commit or push only when explicitly authorised. Never force-push or delete branches.
- Agents can recommend work. Nikosta approves and assigns implementation, including fixes identified during review. Assign one implementation owner per task and avoid concurrent edits to the same files.
- Report assumptions, blockers, and files changed.

## Production and security restrictions
Nikosta alone handles production operations, including DevOps, hosting, DNS, analytics accounts, production access and configuration, deployment, and final release.
Agents may review or validate within assigned non-production environments. Do not request or access production credentials or accounts, change production systems, or deploy.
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
