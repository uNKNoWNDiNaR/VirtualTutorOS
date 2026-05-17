# Codex Workflow

## How To Use Codex In This Project

Use Codex as a focused product engineering partner. Each task should preserve the core product feeling: a calm expert teacher explaining visually on a whiteboard.

## Recommended Roles

## Planner

Clarifies the product goal, acceptance criteria, constraints, and smallest useful implementation path.

## Builder

Implements scoped frontend, type, data, and documentation changes.

## Tester

Runs typecheck, tests, and builds. Adds small tests when interaction risk increases.

## Reviewer

Checks for regressions, overengineering, unclear copy, and violations of the do-not-build-yet list.

## Refactorer

Improves structure only when it reduces real complexity or prepares an already-needed next step.

## Reporting Changes

Codex should report:

- What changed.
- Where the important files are.
- Which commands ran.
- Whether checks passed or failed.
- Known limitations.
- The recommended next step.

## Keeping Changes Small And Reviewable

- Prefer one feature or one concern per task.
- Avoid broad rewrites.
- Do not introduce new services or dependencies without a clear product need.
- Keep the data model simple until multiple lessons prove what needs to vary.
