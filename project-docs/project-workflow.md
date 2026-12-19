
# Hotel Maheshwaram Palace — Project Workflow

## 1. Project Ownership

Nikosta approves requirements, design, technology decisions, tasks, branches, code reviews, and pull requests. Nikosta alone merges changes and runs production operations, including hosting, DNS, production configuration, deployment, and final release.

## 2. Agent Workflow

1. Nikosta defines the requirement. Use the Prompt Planner to split work and prepare a specialist brief when the task warrants it.
2. Nikosta approves and assigns the task, including the branch and permitted changes where relevant.
3. The assigned agent inspects the relevant documentation and implementation, completes the task, runs applicable checks, and submits the completion report.
4. QA or another specialist reviews when the task requires it. Reviewers send findings to Nikosta, who assigns any follow-up implementation.
5. Nikosta reviews the work. When repository changes are submitted as a pull request, Nikosta approves and merges it. A read-only task closes through review of its report.

## 3. Branch Strategy

- main: stable approved project branch
- feature/project-setup: project documentation and agent setup
- feature/homepage: homepage development
- feature/website-v1: current Phase 1 documentation and implementation baseline
- feature/<task-name>: other approved feature work

Use descriptive branch names.

Use only the branch assigned by Nikosta. Before the first build task, confirm that the selected branch contains the approved documentation baseline and that the README points to the approved stack and source location. A branch name alone does not establish that baseline. Never develop directly on `main`.

## 4. Pull Request Rules

Every pull request should include:
- Task description
- Summary of changes
- Files changed
- Screenshots when UI is modified
- Tests executed
- Known limitations
- Remaining tasks

Nikosta reviews, approves, and merges pull requests.

## 5. Agent Collaboration

- One assigned agent owns implementation for a task.
- Specialist agents review specific areas and recommend changes. Nikosta alone approves and assigns implementation and fixes.
- Do not assign overlapping file edits to multiple agents.
- Share the applicable [handoff record](agent-handoffs.md) with Nikosta and the receiving agent.
- Do not assume that one agent has read another agent's report.

## 6. Quality Gates

Select the checks relevant to the task:
- Functional correctness
- Responsive behaviour
- Accessibility
- Performance
- SEO
- Security
- Content accuracy

Record the environment and applicable browser, device, and language coverage. For client-facing work, verify content and contact permissions against the facts register, including in metadata and structured data. Record checks that failed, were blocked, or did not apply and include any limitations in the report.

## 7. Deployment Restrictions

Nikosta alone operates production and handles deployment and release. Agents may validate assigned work in approved non-production environments. Production access, account administration, credential use, and configuration remain with Nikosta.

## 8. Task Tracking

Maintain:
- tasks/backlog.md
- tasks/completed.md

Create these files when task tracking is introduced.

## 9. Completion

A task is complete only when:
- Acceptance criteria are met.
- Relevant checks are executed, or blockers and limitations are documented for Nikosta's decision.
- The agent submits the shared `AGENTS.md` completion report and any applicable handoff.
- Owner review is completed.
- Required approval is received.

## 10. Implementation sequence

This plan uses the existing `website-code/` app on `feature/website-v1`. Start Stage 1 after Nikosta approves the documentation and assigns the work. Use the [seven-page sitemap](website-structure.md), the [scope and frontend architecture](requirements.md), and the [approved design system](design-guidelines.md) as the baseline.

### Stage 1 — Foundation and design system

- Verify the starter and its existing local scripts. Keep the Next.js App Router, TypeScript, ESLint, and Tailwind setup as the baseline.
- Set up the approved colour tokens, typography, global styles, responsive containers and spacing, and reusable button, link, and focus styles. Use the [design guidelines](design-guidelines.md) for the current palette and typefaces.
- Build the shared header, English navigation, mobile menu, footer, and WhatsApp enquiry action. Derive navigation from the approved routes and their publication status. Prepare approved MP HOTEL logo variants for the shared shell.
- Set the document language to `en` and keep English copy and hotel facts separate from the reusable UI for future Hindi support. Review the shared shell at mobile, tablet, and desktop sizes before building out pages.

### Stage 2 — Homepage

- Build the hero, verified property facts, and About introduction using the approved design system. Add approved property photography when available.
- Present the accommodation overview, confirmed facilities, and meeting space preview. Link each to its relevant page and keep the accommodation action enquiry-based.
- Add the Gallery and genuine Guest Reviews previews once their content is approved. Add a Location preview with the confirmed city and directions, plus the primary enquiry action.
- Review the homepage hierarchy, English copy, and contact actions against the facts register before extending the design to the inner pages.

### Stage 3 — Inner pages

- Build Stay for the confirmed rooms and flats, including the per-flat occupancy limit and check-in and check-out times. Build Facilities for the approved amenities and meeting space.
- Build Gallery for approved web-ready property photography and Guest Reviews for genuine reviews with publication permission. Keep those routes and links unpublished until the inputs are approved.
- Build Location around the owner-confirmed map pin and verified destination information. Build Contact for the approved WhatsApp and email actions, with space for the enquiry form after delivery approval.
- Confirm the seven approved routes and their page-level metadata. Keep the FAQ deferred.

### Stage 4 — Functionality

- Wire the desktop and mobile navigation and footer to published routes. Verify WhatsApp opens the confirmed contact and Google Maps directions resolve to the owner-confirmed pin. Check any included map embed against it.
- Add gallery interactions where needed. Verify keyboard operation and focus handling.
- Enable the enquiry form only after Nikosta approves the delivery method, recipient, and non-production test destination. Check required fields, accessible errors, spam controls, routing, and truthful delivery feedback with synthetic data. Use the approved contact actions while delivery is pending.

### Stage 5 — Quality assurance

- Verify responsive layout and navigation across representative devices and supported browsers. Check keyboard navigation, visible focus, colour contrast, headings, form labels, image alt text, and reduced-motion preferences.
- Check English page content, metadata, and structured data against the facts register. Confirm there are no broken links, unapproved contact details, placeholder reviews, or unsupported claims.
- Review image sizing and compression, font loading, and page performance. Use only approved web-ready assets and record any limitations.
- From `website-code/`, run `npm run lint`, the documented TypeScript check, and `npm run build` locally. Record results and blocked checks. Run applicable form checks only against the approved test destination.

### Stage 6 — Handover preparation

- Update local setup and verification documentation and the asset inventory. Supply an environment-variable example with placeholder values only if an approved integration needs it.
- Prepare the client review and release checklist. Record route readiness, content and asset approvals, enquiry routing, test evidence, and any remaining dependencies. Obtain Nikosta's decision before changing the approved seven-page release scope.
- Hand over the reviewed release materials to Nikosta. Hosting, production credentials, deployment, and final release are Nikosta's responsibility.
