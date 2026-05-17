# Product Blueprint

## Product Vision

VisualTutorOS is a personal AI teacher for university exam prep. It converts confusing Math and Computer Science problems into visual lessons that unfold step by step, like a calm instructor working through a whiteboard.

## Target User

The first target user is a university student preparing for Math and Computer Science exams who understands some theory but gets stuck applying it under exam pressure.

## First Wedge

Master Theorem and recurrence solving are a strong first wedge because students often know the formula but struggle to identify the case quickly.

## First Magic Moment

The first magic moment is seeing `T(n) = 2T(n/2) + n log n` turn from an intimidating recurrence into a clear comparison:

`n^log_b(a) = n`, while `f(n) = n log n`, so the extra log factor triggers the log-factor case.

## Long-Term Product Direction

- Structured visual lessons for common exam problem types.
- AI-generated lesson planning once the static renderer is proven.
- Adaptive understanding checks based on student responses.
- Course-aware study paths for Math and Computer Science.
- Practice sessions that teach exam recognition patterns.

## Different From A Normal Chatbot

VisualTutorOS should not primarily be a chat box. It should organize thinking spatially: formulas, comparisons, key ideas, and checks appear as a guided lesson. The product should feel like watching a strong tutor explain the problem clearly, not like reading a long answer in a message thread.
