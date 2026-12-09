# Hotel Maheshwaram Palace Website

Official website project for **Hotel Maheshwaram Palace**, Sitamarhi, Bihar, India. Project delivery is managed by Nikosta.

## Current phase
**Phase 1 is an English-only, enquiry-based hotel website.** The [approved sitemap](project-docs/website-structure.md) has seven primary pages. Hindi is a future phase. The [requirements](project-docs/requirements.md) define the scope and release conditions.

## Start here
1. Read [AGENTS.md](AGENTS.md) for shared rules and restrictions.
2. Use the [facts register](project-docs/confirmed-hotel-facts.md) for current hotel information and the [discovery summary](project-docs/client-discovery-summary.md) for form evidence and follow-ups.
3. Read the [requirements](project-docs/requirements.md) and [website structure](project-docs/website-structure.md) for scope and pages.
4. Read the [Contemporary Premium design guidelines](project-docs/design-guidelines.md) and [asset register](project-assets/asset-register.md) before UI and imagery work.
5. Consult the [project workflow](project-docs/project-workflow.md), [handoff register](project-docs/agent-handoffs.md), and relevant file under `agent-instructions/` before an assigned task.

## Important accuracy note
Direct owner confirmations supersede older notes and ambiguous form entries. The facts register records the four rooms, five fully furnished 2 BHK flats, limit of eight guests per flat, confirmed facilities, and approved contact channels. Keep items marked **Pending Client Confirmation** out of public content.

## Repository structure
- `AGENTS.md` — shared instructions for all coding agents.
- `project-docs/` — requirements, client facts, design, workflow and handoffs.
- `agent-instructions/` — specialist role instructions.
- `project-assets/` — asset register and local client originals or working copies excluded from Git.
- `website-code/` — existing Next.js 16 App Router starter with React, TypeScript, Tailwind CSS, ESLint, and Node.js. Routes live under `src/app/`.

## Implementation setup
Use the existing starter on `feature/website-v1`. The starter is present locally and still untracked as of documentation alignment. See the [app setup and commands](website-code/README.md) and [six-stage implementation plan](project-docs/project-workflow.md#10-implementation-sequence). Nikosta approves the plan and assigns Stage 1 before development begins.

## Agent roles
Prompt Planner, Development, Performance, Testing/QA, SEO, Analytics/Measurement, and Security/Maintenance.

Specialists can recommend changes. Nikosta approves and assigns implementation work and alone handles merges, DevOps, hosting, deployment, and release.

## Security
Keep this repository private. Never commit passwords, OTPs, recovery codes, API keys, identity/KYC documents, bank details, guest personal data or production credentials. Do not publish client contact details without permission.
