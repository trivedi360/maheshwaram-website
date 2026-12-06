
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
