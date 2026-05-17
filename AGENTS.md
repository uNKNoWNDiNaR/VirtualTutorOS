# VisualTutorOS Agent Guide

## Product Goal

Build a calm expert-teacher product that explains hard Math and Computer Science problems visually. The first product surface should feel like a guided whiteboard lesson, not a generic chatbot.

## Engineering Rules

- Keep changes small, typed, and easy to review.
- Prefer static data and simple React state until there is a proven need for more architecture.
- Keep lesson data separate from rendering components.
- Use reusable components only where they clarify the learning surface.
- Avoid adding infrastructure before the product interaction is proven.

## MVP Constraints

- React + TypeScript + Vite frontend only.
- One hardcoded Master Theorem lesson is enough for Sprint 1.
- Whiteboard is the primary surface.
- Tutor explanation, exam trick, and understanding check must stay visible.

## Do Not Build Yet

- Backend
- OpenAI API calls
- Authentication
- Payments
- Deployment configuration
- Avatar
- Voice
- Database storage
- Gamification mechanics such as XP, streaks, leaderboards, badges, or pressure loops

## Testing And Build Expectations

- Run `npm run typecheck` after TypeScript changes.
- Run `npm run test` after interaction changes.
- Run `npm run build` before reporting completion.
- Report failures exactly; do not mark unrun checks as passing.

## Done Definition For Future Codex Tasks

- The requested behavior is implemented.
- The UI still supports the teacher-style whiteboard experience.
- Lesson data remains separated from components.
- Types are updated when data shape changes.
- Build/typecheck/test commands have been run or skipped with a clear reason.
- Final report includes changed files, verification commands, and known limitations.
