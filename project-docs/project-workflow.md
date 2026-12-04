
# Maheshwaram — Project Workflow

## 1. Project Ownership

The project owner controls:
- Requirements
- Task approval
- Design approval
- Technology decisions
- Branch management
- Code review
- Pull request approval
- Merge decisions
- DevOps
- Hosting
- Deployment
- Final release

## 2. Agent Workflow

Every task follows this process:

1. Owner describes the requirement.
2. Prompt Planner analyses the requirement.
3. Planner identifies the appropriate specialist.
4. Planner creates a detailed task prompt.
5. Owner reviews and approves the prompt.
6. Owner assigns the task to the relevant agent.
7. Agent inspects the code and documentation.
8. Agent performs only the assigned work.
9. Agent runs relevant checks.
10. Agent submits a completion report.
11. Owner reviews the work.
12. QA or another specialist reviews when required.
13. Owner approves the pull request.
14. Owner merges the changes.

## 3. Branch Strategy

- main: stable approved project branch
- feature/project-setup: project documentation and agent setup
- feature/homepage: homepage development
- feature/<task-name>: other approved feature work

Use descriptive branch names.

Never develop directly on main.

## 4. Pull Request Rules

Every pull request should include:
- Task description
- Summary of changes
- Files changed
- Screenshots when UI is modified
- Tests executed
- Known limitations
- Remaining tasks

The owner reviews and merges pull requests.

## 5. Agent Collaboration

- One primary development agent owns implementation for a task.
- Specialist agents review specific areas.
- Do not assign overlapping file edits to multiple agents.
- Share handoff reports between agents.
- Do not assume that one agent has read another agent's report.

## 6. Quality Gates

Before approval, consider:
- Functional correctness
- Responsive behaviour
- Accessibility
- Performance
- SEO
- Security
- Content accuracy

## 7. Deployment Restrictions

The owner handles deployment and production release.

No agent may access production credentials or deploy independently.

## 8. Task Tracking

Maintain:
- tasks/backlog.md
- tasks/completed.md

Create these files when task tracking is introduced.

## 9. Completion

A task is complete only when:
- Acceptance criteria are met.
- Relevant checks are executed.
- The agent reports limitations.
- Owner review is completed.
- Required approval is received.
