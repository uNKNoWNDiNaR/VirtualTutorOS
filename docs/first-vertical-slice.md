# First Vertical Slice

## Purpose

This document defines the exact first implementation slice for VisualTutorOS after the product reset.

The goal is to implement one clean blackboard-first teaching session before adding AI generation, a lesson library, drawing tools, practice mode, or platform features.

## Slice Summary

The first slice is:

Ask page
-> student submits the sample problem
-> Workspace opens
-> one hardcoded `TeachingSession` runs
-> blackboard teaches through stages and beats
-> tutor caption updates near the board
-> transcript appears progressively after beats
-> final understanding check unlocks only after the final explanatory beat

Official first sample problem:

`T(n) = 2T(n/2) + n log n`

Official first session:

Master Theorem log-factor case.

## Ask Page

The next implementation includes a simple Ask page.

It should include:

- A problem input.
- The default sample problem: `T(n) = 2T(n/2) + n log n`.
- A `Start Lesson` button.

The Ask page should not teach. It only starts the hardcoded sample session.

For unknown or custom inputs, show this calm placeholder:

`Custom problem planning is coming later. Try the sample Master Theorem problem for now.`

Custom input should not call AI, generate a new lesson, or open a custom workspace session in this slice.

## Workspace

The Workspace is the teaching surface for the hardcoded session.

It includes:

- A large blackboard.
- A tutor caption near or under the board.
- A transcript panel.
- Stage and beat navigation.
- A final understanding check.

The Workspace should remain focused on the current teaching session. It should not become a dashboard, course page, lesson library, or practice hub.

## Follow-Up Input

Follow-up input is not active in this slice.

It may be:

- Visible as a disabled or passive placeholder.
- Omitted entirely until real follow-up behavior exists.

It must not trigger real follow-up behavior, AI calls, new lessons, or branching explanations in this slice.

## Transcript Behavior

Transcript lines appear progressively.

When a beat is reached, its transcript line becomes visible in order. The transcript should reflect the explanation the student has already seen.

Rules:

- Transcript is read-only.
- Transcript lines do not jump to board beats when clicked.
- Transcript does not expose future reasoning early.
- Transcript should not duplicate every board mark.
- Transcript should preserve the order of the teaching session.

## Navigation

Both stage navigation and beat navigation are allowed.

Minimum required:

- The learner can move forward and backward through beats.
- The learner can move between major stages.
- The current stage is visible.
- The current beat is visible.
- Moving to a new stage starts at that stage's first beat.
- The final check remains locked until the final beat of Stage 5.

## Minimal TypeScript Model

The implementation should use a small static model. Do not overbuild for future AI yet.

Example shape:

```ts
interface TeachingSession {
  id: string;
  title: string;
  topic: string;
  problem: string;
  stages: Stage[];
  understandingCheck: UnderstandingCheck;
}

interface Stage {
  id: string;
  title: string;
  keyIdea?: string;
  beats: Beat[];
}

interface Beat {
  id: string;
  boardActions: BoardAction[];
  tutorCaption: string;
  transcriptLine: TranscriptLine;
  sidebarKeyIdea?: string;
}

interface TranscriptLine {
  id: string;
  text: string;
}

interface UnderstandingCheck {
  prompt: string;
  choices: Array<{
    id: "A" | "B" | "C" | "D";
    text: string;
    feedback: string;
  }>;
  correctChoiceId: "A" | "B" | "C" | "D";
}
```

## Minimal BoardAction Schema

Use a concrete minimal `BoardAction` union.

```ts
type BoardAction =
  | {
      type: "write";
      id: string;
      content: string;
      role?: "equation" | "label" | "result";
    }
  | {
      type: "highlight";
      targetId: string;
    }
  | {
      type: "quiet";
      targetId: string;
    }
  | {
      type: "hide";
      targetId: string;
    }
  | {
      type: "arrow";
      from: string;
      to: string;
      label?: string;
    }
  | {
      type: "group";
      ids: string[];
      label: string;
    };
```

Rules:

- `write` creates visible board content.
- `highlight` marks the current idea.
- `quiet` keeps prior content visible but de-emphasized.
- `hide` prevents future content from appearing.
- `arrow` shows relationships between board items.
- `group` labels related board items.

For the first implementation, the renderer can interpret these actions simply. It does not need a general drawing engine.

## Exact First TeachingSession Content

### Stage 1: Understand The Recurrence

Stage key idea:

`A recurrence has recursive work and outside work.`

#### Beat 1.1: Read the recurrence

Board actions:

```ts
[
  { type: "write", id: "recurrence", content: "T(n) = 2T(n/2) + n log n", role: "equation" },
  { type: "highlight", targetId: "recurrence" }
]
```

Tutor caption:

`First, read the recurrence. Do not choose a case yet.`

Transcript line:

`We start by reading the recurrence as written. Choosing a Master Theorem case comes later.`

Sidebar key idea:

`Read before choosing a case.`

#### Beat 1.2: Split the recurrence into two jobs

Board actions:

```ts
[
  { type: "quiet", targetId: "recurrence" },
  { type: "write", id: "recursive-work", content: "2T(n/2)", role: "equation" },
  { type: "write", id: "outside-work", content: "n log n", role: "equation" },
  { type: "group", ids: ["recursive-work"], label: "recursive work" },
  { type: "group", ids: ["outside-work"], label: "outside work" },
  { type: "highlight", targetId: "recursive-work" },
  { type: "highlight", targetId: "outside-work" }
]
```

Tutor caption:

`Every Master Theorem problem has recursive work and outside work.`

Transcript line:

`The recursive work is 2T(n/2). The outside work is n log n.`

Sidebar key idea:

`Separate recursive work from outside work.`

### Stage 2: Identify a, b, and f(n)

Stage key idea:

`Match the recurrence to the template before choosing a case.`

#### Beat 2.1: Introduce the template

Board actions:

```ts
[
  { type: "quiet", targetId: "recursive-work" },
  { type: "quiet", targetId: "outside-work" },
  { type: "write", id: "template", content: "T(n) = aT(n/b) + f(n)", role: "equation" },
  { type: "highlight", targetId: "template" }
]
```

Tutor caption:

`Now we match the recurrence to the Master Theorem template.`

Transcript line:

`The template is T(n) = aT(n/b) + f(n). We match the recurrence to this shape.`

Sidebar key idea:

`Template first, case second.`

#### Beat 2.2: Identify a

Board actions:

```ts
[
  { type: "quiet", targetId: "template" },
  { type: "highlight", targetId: "recursive-work" },
  { type: "write", id: "a-value", content: "a = 2", role: "result" },
  { type: "highlight", targetId: "a-value" }
]
```

Tutor caption:

`a counts how many subproblems we create, so a = 2.`

Transcript line:

`The coefficient before T is 2, which means there are two recursive subproblems.`

Sidebar key idea:

`a counts subproblems.`

#### Beat 2.3: Identify b

Board actions:

```ts
[
  { type: "quiet", targetId: "a-value" },
  { type: "highlight", targetId: "recursive-work" },
  { type: "write", id: "b-value", content: "b = 2", role: "result" },
  { type: "highlight", targetId: "b-value" }
]
```

Tutor caption:

`b tells us how much the input size shrinks, so b = 2.`

Transcript line:

`The recursive call uses n/2, so the input is divided by 2. That gives b = 2.`

Sidebar key idea:

`b is the shrink factor.`

#### Beat 2.4: Identify f(n)

Board actions:

```ts
[
  { type: "quiet", targetId: "b-value" },
  { type: "highlight", targetId: "outside-work" },
  { type: "write", id: "f-value", content: "f(n) = n log n", role: "result" },
  { type: "highlight", targetId: "f-value" }
]
```

Tutor caption:

`f(n) is the work outside the recursive call, so f(n) = n log n.`

Transcript line:

`The non-recursive work is n log n, so f(n) = n log n.`

Sidebar key idea:

`f(n) is outside work.`

#### Beat 2.5: Summarize the matched parts

Board actions:

```ts
[
  { type: "quiet", targetId: "recursive-work" },
  { type: "quiet", targetId: "outside-work" },
  { type: "write", id: "parts-summary", content: "a = 2, b = 2, f(n) = n log n", role: "result" },
  { type: "highlight", targetId: "parts-summary" }
]
```

Tutor caption:

`Now we have the pieces. Only now should we choose a case.`

Transcript line:

`The recurrence maps to a = 2, b = 2, and f(n) = n log n.`

Sidebar key idea:

`Pattern first. Case second.`

### Stage 3: Compute The Critical Term

Stage key idea:

`Compute the term f(n) must be compared against.`

#### Beat 3.1: Write the critical term formula

Board actions:

```ts
[
  { type: "write", id: "critical-formula", content: "n^log_b(a)", role: "equation" },
  { type: "highlight", targetId: "critical-formula" }
]
```

Tutor caption:

`The Master Theorem comparison term is n^log_b(a).`

Transcript line:

`To choose a case, we compare f(n) against n^log_b(a).`

Sidebar key idea:

`This is the comparison term.`

#### Beat 3.2: Substitute a and b

Board actions:

```ts
[
  { type: "quiet", targetId: "critical-formula" },
  { type: "write", id: "critical-substitution", content: "n^log_2(2)", role: "equation" },
  { type: "highlight", targetId: "critical-substitution" }
]
```

Tutor caption:

`Substitute a = 2 and b = 2.`

Transcript line:

`Using a = 2 and b = 2 gives n^log_2(2).`

Sidebar key idea:

`Use the matched parts.`

#### Beat 3.3: Simplify to n

Board actions:

```ts
[
  { type: "quiet", targetId: "critical-substitution" },
  { type: "write", id: "critical-result", content: "n^log_2(2) = n", role: "result" },
  { type: "highlight", targetId: "critical-result" }
]
```

Tutor caption:

`log base 2 of 2 is 1, so the critical term is n.`

Transcript line:

`Since log_2(2) = 1, the critical term simplifies to n.`

Sidebar key idea:

`The critical term is n.`

### Stage 4: Compare f(n) With The Critical Term

Stage key idea:

`The outside work is n with one extra log factor.`

#### Beat 4.1: Place the critical term

Board actions:

```ts
[
  { type: "write", id: "compare-critical", content: "critical term: n", role: "result" },
  { type: "highlight", targetId: "compare-critical" }
]
```

Tutor caption:

`Keep the critical term n on the board.`

Transcript line:

`The comparison baseline is n.`

Sidebar key idea:

`Baseline: n.`

#### Beat 4.2: Place f(n)

Board actions:

```ts
[
  { type: "quiet", targetId: "compare-critical" },
  { type: "write", id: "compare-f", content: "f(n) = n log n", role: "equation" },
  { type: "highlight", targetId: "compare-f" }
]
```

Tutor caption:

`Now place f(n) = n log n next to it.`

Transcript line:

`The outside work is n log n.`

Sidebar key idea:

`Outside work: n log n.`

#### Beat 4.3: Highlight the extra log

Board actions:

```ts
[
  { type: "quiet", targetId: "compare-f" },
  { type: "write", id: "extra-log", content: "n log n = n * log n", role: "equation" },
  { type: "highlight", targetId: "extra-log" }
]
```

Tutor caption:

`The n matches. The extra factor is log n.`

Transcript line:

`f(n) is the critical term n multiplied by one extra log factor.`

Sidebar key idea:

`Do not ignore the log.`

### Stage 5: Choose The Case And Conclude

Stage key idea:

`Case 2 adds one more log factor.`

#### Beat 5.1: Choose the case

Board actions:

```ts
[
  { type: "write", id: "case-choice", content: "Case 2: f(n) = n log^1 n", role: "result" },
  { type: "highlight", targetId: "case-choice" }
]
```

Tutor caption:

`This is Case 2 with one log factor already present.`

Transcript line:

`Because f(n) = n log^1 n, this is the log-factor version of Case 2.`

Sidebar key idea:

`This is Case 2 with k = 1.`

#### Beat 5.2: Apply the log rule

Board actions:

```ts
[
  { type: "quiet", targetId: "case-choice" },
  { type: "write", id: "log-rule", content: "log^1 n -> log^2 n", role: "equation" },
  { type: "highlight", targetId: "log-rule" }
]
```

Tutor caption:

`Case 2 adds one more log factor.`

Transcript line:

`Case 2 turns log^1 n into log^2 n in the final answer.`

Sidebar key idea:

`One log becomes two logs.`

#### Beat 5.3: Write the final answer

Board actions:

```ts
[
  { type: "quiet", targetId: "log-rule" },
  { type: "write", id: "final-answer", content: "T(n) = Theta(n log^2 n)", role: "result" },
  { type: "highlight", targetId: "final-answer" }
]
```

Tutor caption:

`The final bound is Theta(n log^2 n).`

Transcript line:

`The solution is T(n) = Theta(n log^2 n).`

Sidebar key idea:

`Final answer: Theta(n log^2 n).`

After this beat, the final understanding check unlocks.

## Final Understanding Check

The check unlocks only after Stage 5, Beat 5.3.

Prompt:

`For T(n) = 2T(n/2) + n log n, what is the final asymptotic bound?`

Choices:

- A. `Theta(n)`
- B. `Theta(n log n)`
- C. `Theta(n log^2 n)`
- D. `Theta(n^2)`

Correct choice:

`C. Theta(n log^2 n)`

Feedback:

- A: `Not quite. Theta(n) is only the critical term. The outside work has an extra log factor.`
- B: `Close, but this stops one log too early. Case 2 adds one more log to the log already in f(n).`
- C: `Correct. The critical term is n, and f(n) = n log^1 n. Case 2 adds one more log.`
- D: `Not quite. A log factor is not a polynomial jump, so this is not Theta(n^2).`

## Scope Boundaries

Do not build in this slice:

- AI generation.
- Backend.
- Authentication.
- Payments.
- Database.
- Avatar.
- Real voice.
- Full lesson library.
- Drawing tools.
- Freehand pen, eraser, undo, or redo.
- Practice mode.
- Scoring.
- Progress visualization.
- Badges or gamification.
- Complex UI kit implementation.

## Acceptance Criteria

The first vertical slice is accepted when:

- The Ask page starts the sample Master Theorem session.
- Unknown/custom input shows the placeholder message.
- The Workspace opens for the hardcoded session.
- The blackboard reveals stage and beat content progressively.
- Tutor captions update near or under the board.
- Transcript lines appear progressively in order.
- Transcript is read-only.
- The learner can move forward and backward through beats.
- The learner can move between stages.
- The current stage and current beat are visible.
- Follow-up input is omitted or passive only.
- The understanding check unlocks only after Stage 5, Beat 5.3.
- No delayed-scope feature is introduced.
