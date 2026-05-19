# Core Product Model

## What VisualTutorOS Is

VisualTutorOS is a blackboard-first AI teaching workspace for Math and Computer Science exam prep.

It is not a generic chatbot. The product turns a student question into a guided visual teaching session where the board carries the reasoning, the tutor voice explains the current move, the transcript remembers the explanation, and the student can continue with follow-up questions.

The first product goal is to make a confusing problem feel teachable, visible, and step-by-step.

## Core User Loop

1. The student asks a Math or Computer Science question.
2. VisualTutorOS creates a structured teaching session.
3. The student enters the Workspace.
4. The blackboard reveals one idea at a time.
5. The tutor caption explains the current board action.
6. The transcript records the explanation in order.
7. The student moves through stages and beats.
8. The final understanding check confirms whether the key idea landed.
9. The student can ask a follow-up to continue from the current context.

The loop should feel like sitting with a calm expert tutor, not reading a generated answer.

## Ask Page

The Ask page is the entry point.

It should let the student submit one problem or concept they want explained. It may later collect topic, course level, exam style, or preferred explanation depth, but the first version should stay focused on one clean input.

The Ask page does not teach the lesson itself. Its job is to start a teaching session and move the student into the Workspace.

## Workspace

The Workspace is the main teaching surface.

It contains:

- A large blackboard.
- A compact transcript panel.
- A follow-up input.
- Stage and beat navigation.
- A final understanding check when unlocked.

The Workspace should not feel like a dashboard or lesson library. It should feel like the room where the explanation happens.

## Blackboard

The blackboard is the primary teaching surface.

It shows formulas, diagrams, labels, arrows, underlines, comparisons, and final conclusions. It should reveal ideas progressively rather than showing a completed solution all at once.

Rules:

- Current idea is visually focused.
- Previous ideas remain visible but quiet.
- Future ideas stay hidden.
- Equations should read like board writing, not cards.
- Board content should support the tutor caption, not duplicate long prose.

## Transcript

The transcript is the memory of the lesson.

It records what the tutor has already explained in a readable sequence. It should help the student review the reasoning without forcing the board to hold every sentence.

The transcript should not replace the blackboard. It is secondary support.

## Follow-Up Input

The follow-up input lets the student continue the session.

Later, it should support questions such as:

- "Why is this Case 2?"
- "Can you explain the log factor again?"
- "Show me a similar example."
- "What mistake should I avoid on an exam?"

For now, follow-up input is part of the product model, not an implementation requirement.

## Understanding Check

The understanding check confirms whether the student learned the main idea.

It should appear only after the final explanation is complete. It should not reveal the destination too early.

The check should:

- Ask one focused question.
- Use answer-specific feedback.
- Explain misconceptions calmly.
- Confirm reasoning, not just correctness.

It should not introduce scores, badges, streaks, pressure mechanics, or gamified rewards.

## Not Building Yet

The following are explicitly delayed:

- AI lesson generation.
- Backend services.
- Authentication.
- Payments.
- Database storage.
- Full lesson library.
- Drawing tools.
- Freehand pen, eraser, undo, or redo.
- Avatar.
- Voice.
- Practice mode.
- Scoring or progress visualization.
- Badges, streaks, XP, leaderboards, or pressure mechanics.
- Complex UI kit implementation.
- 12+ lesson expansion.

## What We Keep From The Visual North-Star

The uploaded `VirtualTutorOS_v2` HTML is a visual reference, not implementation scope.

We keep these concepts:

- Ask page.
- Workspace.
- Large blackboard.
- Transcript panel.
- Follow-up input.
- Stage and beat navigation.
- Board-first UX.
- Calm design-system direction.

We do not copy the full prototype into production yet.
