# AI Lesson Schema

This document defines the structured lesson contract that a future AI lesson planner must produce for VisualTutorOS. It is a renderer contract only. It does not add an API, backend, auth, storage, routing, or model call.

## Output Boundary

AI-generated content may only produce typed lesson data that matches the existing `Lesson` and `LessonStep` TypeScript model.

AI output must not include:

- HTML, CSS, JavaScript, React, or arbitrary markup.
- Routes, dashboards, auth, payments, storage, deployment config, avatar, voice, or gamification.
- New visual types unless the renderer and validator are updated first.

The UI renderer owns layout, styling, interaction, and safe display. The AI planner owns only lesson content.

## Lesson Shape

Every generated lesson must include:

- `id`: stable non-empty string.
- `topic`: non-empty display topic.
- `problem`: non-empty Math or Computer Science problem statement.
- `difficulty`: one of `intro`, `medium`, or `hard`.
- `estimatedTime`: non-empty short time label.
- `steps`: at least one ordered step.
- `examTrick`: non-empty `title` and `body`.
- `checkQuestion`: one final understanding check.

Every step must include:

- `id`: unique non-empty string within the lesson.
- `title`: short non-empty step title.
- `tutorExplanation`: non-empty teacher explanation.
- `currentMove`: non-empty cue for what the student is doing now.
- `keyTakeaway`: non-empty memorable idea.
- `visualType`: one of the approved visual types below.
- `visualContent`: complete content for that visual type.

## Approved Visual Types

`formula_focus`

- `focusLabel`
- `formula`
- `callout`

`part_breakdown`

- `parts`: at least one item with `label`, `value`, and `note`.
- `callout`

`exponent_calculation`

- `lines`: at least one item with `label` and `expression`.
- `result`
- `callout`

`growth_comparison`

- `left`: `label`, `expression`, and `note`.
- `right`: `label`, `expression`, `note`, and `highlightedFactor`.
- `callout`

`growth_ranking`

- `items`: at least one item with `label`, `expression`, and `note`.
- `emphasis`: optional, but if present it must be non-empty.
- `comparisonRows`: optional, but if present it must contain rows with `n`, `first`, `second`, and `third`.
- `callout`

`conclusion`

- `finalBound`
- `caseLabel`
- `reason`
- `callout`

## Understanding Check

The check question must include:

- `prompt`: non-empty question.
- `choices`: at least one answer choice.
- `correctChoiceId`: must match an existing choice ID.

Every choice must include:

- `id`: unique non-empty string within the check.
- `text`: non-empty answer label.
- `feedback`: non-empty teacher feedback that explains the misconception or confirms the reasoning.

## Acceptance

Generated lessons must pass `validateLessons` before rendering. Invalid generated lessons should be rejected or retried by the future AI integration layer rather than patched in the UI.
