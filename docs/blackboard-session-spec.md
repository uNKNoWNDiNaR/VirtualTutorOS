# Blackboard Session Spec

## Purpose

The blackboard session is the core VisualTutorOS experience.

The board should feel like a tutor building the explanation in front of the student. It should not feel like a static finished solution or a decorated chatbot answer.

## Product Rules

- Board teaches.
- Tutor voice explains.
- Transcript remembers.
- Input lets the student continue.
- Check confirms understanding.

## Blackboard-First Rules

The blackboard owns the reasoning.

It should show:

- Equations.
- Labels.
- Arrows.
- Underlines.
- Comparisons.
- Grouped expressions.
- Final answers.

It should not carry long paragraphs. Prose belongs in the tutor caption or transcript.

## How Board Content Appears

Board content appears through ordered beats.

Each beat may:

- Write a new equation.
- Reveal a new label.
- Highlight one term.
- Quiet a previous item.
- Hide future material.
- Add a short teacher mark.

The student should be able to press through beats and understand exactly what changed.

## One Idea Focused At A Time

At any moment, only one idea should be visually dominant.

Examples:

- When identifying `a`, highlight only the `2` in `2T(n/2)` and the revealed `a = 2`.
- When identifying `b`, highlight only `n/2` and `b = 2`.
- When identifying `f(n)`, highlight only `n log n` and `f(n) = n log n`.
- When comparing growth, highlight the extra `log n`.

Do not highlight every important thing at once.

## Previous Ideas Become Quiet

Previous ideas remain visible when they are still useful, but they should become quieter.

Quiet means:

- Lower contrast.
- Lighter emphasis.
- No active highlight.
- No competing border or callout.

This lets the student keep context without losing the current focus.

## Future Ideas Stay Hidden

Future ideas should not appear early.

Do not show:

- Final answer before the conclusion beat.
- Teacher mark before the reasoning has been shown.
- Case decision before comparison.
- Understanding check before the final explanation.

This is necessary for worked-example teaching. The student should experience the reasoning sequence, not inspect the completed board.

## Captions And Board Actions

Each beat has a tutor caption.

The caption explains the current board action in one short sentence.

Example:

- Board action: highlight `n/2`, reveal `b = 2`.
- Caption: "b tells us how much the input size shrinks."

The caption should sit near the board. It should not become a separate sidebar card.

## Transcript Relationship

The transcript records the lesson after each beat.

The transcript can be more complete than the caption, but it should still be concise.

Example:

- Caption: "The only extra piece is log n."
- Transcript: "The critical term is n, while f(n) is n log n. That means f(n) is the critical term times one log factor."

The transcript supports review. It does not replace the board.

## Follow-Up Input Relationship

The follow-up input lets the student continue after or during the session.

It should use the current session context later, but it should not interrupt the first teaching flow.

The first implementation should treat follow-up input as a future product capability, not a required feature.

## Final Check Unlocking

The understanding check unlocks only after the final explanatory beat.

Before that point, the check should not expose:

- Answer choices.
- Correct answer.
- Final destination.
- Feedback.

The check should confirm whether the student understood the main reasoning path.

## Delayed Blackboard Features

These are intentionally not part of the current blackboard scope:

- Freehand pen.
- Eraser.
- Undo and redo.
- Drawing toolbar.
- Full lesson library.
- Practice mode.
- Scoring.
- Progress visualization.
- Badges or gamification.
- Avatar or voice.
- Complex UI kit implementation.

## Acceptance Standard

A blackboard session is acceptable when:

- The board reveals ideas progressively.
- The current idea is visually obvious.
- Previous ideas remain useful but quiet.
- Future ideas are hidden.
- Captions explain the current action.
- Transcript content can be derived from the beat sequence.
- The final check unlocks only after the explanation is complete.
