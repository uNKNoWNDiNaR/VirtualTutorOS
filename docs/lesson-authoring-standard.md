# Lesson Authoring Standard

## What A VisualTutorOS Lesson Is

A VisualTutorOS lesson is a short visual explanation of one exam-style Math or Computer Science problem. It should feel like a calm teacher building the solution on a whiteboard, not like a chatbot answer.

## Required Lesson Structure

Every lesson must include:

- A clear topic and problem.
- A difficulty and estimated time.
- At least one ordered step.
- A misconception-aware exam trick.
- One understanding check with answer-specific feedback.

Every step must include:

- A short title.
- A current-move cue that says what we are doing now.
- A teacher explanation.
- A visual type with complete visual content.
- A short key takeaway.

## Teacher Voice Rules

- Use short explanations.
- Explain why the step matters.
- Prefer direct teaching language.
- Use consistent terms across related lessons.
- Avoid long paragraphs, vague summaries, and overly academic wording.

Good current-move examples:

- We are identifying the recurrence pattern.
- We are computing the critical comparison term.
- We are comparing outside work against the critical term.
- We are deciding which case applies.

## Visual Whiteboard Rules

- The whiteboard should carry the main reasoning.
- Use labels such as Pattern, Parts, Critical term, Compare, Decision, and Final answer.
- Make the active idea visually obvious with highlights, marks, arrows, or grouped sections.
- Keep formulas readable and contained.
- Do not add decorative visuals that do not teach the problem.

## Exam Trick Rules

An exam trick should name the common mistake and the correction.

- Master Theorem tricks should contrast the relevant cases.
- Big-O tricks should emphasize long-run growth over small examples.
- Keep the trick short enough to remember during an exam.

## Understanding Check Rules

- Ask one focused question.
- Use stable choice IDs.
- Feedback must explain why the selected answer is right or wrong.
- Wrong feedback should teach the misconception.
- Correct feedback should restate the reasoning, not just say correct.

## Common Mistakes To Avoid

- Revealing the final answer too early.
- Writing generic chatbot explanations.
- Using different vocabulary for the same idea across lessons.
- Making the whiteboard a passive display instead of a reasoning surface.
- Giving feedback that only says correct or incorrect.
- Adding backend, AI calls, auth, payments, storage, gamification, avatar, or voice before the static lesson standard is stable.

## Acceptance Checklist

Before a lesson is accepted:

- The lesson passes `validateLessons`.
- Each step has a clear current-move cue.
- Each key takeaway is short and memorable.
- The board labels are consistent with existing lessons.
- The exam trick addresses a likely misconception.
- The understanding check is gated until the final step.
- Every choice has useful feedback.
- The lesson can be completed without UI overflow on desktop or mobile.
