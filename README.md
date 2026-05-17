# VisualTutorOS

VisualTutorOS is a personal AI teacher concept for university Math and Computer Science exam prep. It turns confusing problems into calm, visual, teacher-style lessons with whiteboard explanations, exam tricks, and understanding checks.

## First MVP Scope

This repository currently contains a static React + TypeScript + Vite prototype for one hardcoded lesson:

- Topic: Master Theorem
- Problem: `T(n) = 2T(n/2) + n log n`
- Experience: step-by-step visual whiteboard lesson with tutor explanations, Back/Next navigation, an exam trick, and a check question.

## Install

```bash
npm install
```

## Run The Web App

```bash
npm run dev
```

The Vite dev server will print a local URL, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

## Test

```bash
npm run test
```

## Intentionally Not Included Yet

- Backend services
- OpenAI API integration
- Authentication
- Payments
- Deployment configuration
- Avatar or voice interface
- Database storage
- Gamification, XP, streaks, leaderboards, or badges

The first prototype is only meant to prove the visual learning experience.
