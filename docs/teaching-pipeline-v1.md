# Teaching Pipeline v1

## Purpose

Teaching Pipeline v1 defines how VisualTutorOS turns a student problem into a guided blackboard session.

The pipeline should support one strong teaching experience before expanding into AI generation, lesson libraries, practice mode, or complex tooling.

## Core Objects

## TeachingSession

A `TeachingSession` is one complete explanation for one student problem.

It contains:

- The original student prompt.
- The normalized problem being taught.
- Ordered stages.
- Transcript lines produced during the session.
- A final understanding check.
- Optional follow-up context for later.

The session is the top-level teaching container. It is not a course, dashboard, or lesson library.

## Stage

A `Stage` is a major teaching move.

Example stages for the Master Theorem log-factor lesson:

1. Understand the recurrence.
2. Identify `a`, `b`, and `f(n)`.
3. Compute the critical term.
4. Compare `f(n)` with the critical term.
5. Choose the case and conclude.

Each stage contains beats. A stage should answer: "What part of the reasoning are we doing now?"

## Beat

A `Beat` is one small reveal inside a stage.

Each beat defines:

- What appears on the board.
- What is highlighted.
- What stays visible but quiet.
- What remains hidden.
- The tutor caption for this moment.
- The short key idea shown in the sidebar when useful.
- Any transcript line that should be recorded.

A beat should be small enough that the student knows exactly what changed and why.

## BoardAction

A `BoardAction` describes what happens visually on the blackboard.

Common board actions:

- Write an equation.
- Reveal a label.
- Highlight a term.
- Underline a factor.
- Draw an arrow.
- Group related expressions.
- Move a previous idea into a quieter state.
- Reveal the final answer.

Board actions should be explicit and ordered. The board should not jump from blank to finished solution.

## TutorLine

A `TutorLine` is the short spoken-style caption for the current beat.

It explains the current board action.

Good examples:

- "First, read the recurrence. Do not choose a case yet."
- "The 2 tells us there are two subproblems, so a = 2."
- "The only extra piece is log n."

Tutor lines belong near the board, not as separate sidebar cards.

## TranscriptLine

A `TranscriptLine` is a saved explanation entry.

It records what the tutor has explained so the student can review the session later.

Transcript lines should be concise but complete. They can be slightly more explicit than tutor captions because the transcript is for review, not live pacing.

## UnderstandingCheck

An `UnderstandingCheck` is the final confirmation step.

It contains:

- A focused prompt.
- A small set of answer choices.
- A correct choice.
- Feedback for every choice.

The check unlocks only after the final explanatory beat. It should test the lesson's central idea, not trivia.

## How A Lesson Unfolds

The default teaching flow is:

1. Show the problem.
2. Build intuition.
3. Introduce the formal pattern.
4. Identify one part at a time.
5. Compare the important quantities.
6. Decide the case or rule.
7. Write the final answer.
8. Ask an understanding check.

For Master Theorem, this means:

- Show `T(n) = 2T(n/2) + n log n`.
- Split recursive work from outside work.
- Show `T(n) = aT(n/b) + f(n)`.
- Reveal `a = 2`.
- Reveal `b = 2`.
- Reveal `f(n) = n log n`.
- Compute `n^log_b(a) = n`.
- Compare `n` with `n log n`.
- Conclude `Theta(n log^2 n)`.

## Progressive Board Reveal

The board follows this rule:

- Current idea is highlighted.
- Previous ideas stay visible but quiet.
- Future ideas stay hidden.

This is the key teaching choreography. It prevents the student from seeing the whole solution before they understand the next move.

## Transcript Behavior

The transcript records tutor explanation over time.

When a beat completes, the transcript can append the corresponding `TranscriptLine`.

The transcript should:

- Preserve the order of reasoning.
- Use clear teacher language.
- Avoid becoming a long essay.
- Reference board content without duplicating every visual detail.

## Follow-Up Questions Later

Follow-up input fits after the first blackboard session works.

Later, follow-ups should use the current `TeachingSession` as context. A follow-up may create a new mini-stage, clarify an existing beat, or generate a related example.

Examples:

- "Why is this not Case 3?"
- "Can you show the balanced case?"
- "What if the outside work was n?"

For now, follow-up is specified but not implemented.

## Version 1 Constraint

Pipeline v1 is allowed to be hardcoded for one lesson while the teaching experience is being perfected.

The goal is not maximum schema flexibility yet. The goal is a clean teaching model that can later guide AI lesson planning.
