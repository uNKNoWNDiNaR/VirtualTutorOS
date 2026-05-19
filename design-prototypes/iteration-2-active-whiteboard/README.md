# VisualTutorOS Design Iteration 2: Active Whiteboard

This folder contains a local static HTML/CSS design prototype for the second design pass of the VisualTutorOS learning workspace. It is a design artifact only. It does not modify the real React app, `apps/web`, production components, production lesson data, or production styles.

## What Changed From Figma Iteration 1

- The whiteboard is no longer empty or decorative. It carries the lesson reasoning directly.
- The workspace feels more like an expert-guided lesson surface than a dashboard or generic chatbot.
- The teacher console is one connected support rail instead of disconnected cards.
- The final Master Theorem answer is presented as a visible decision chain ending in a satisfying conclusion.
- Mobile states are explicit prototype sections, with the board appearing early and the check reachable after the explanation.

## How The Whiteboard Actively Teaches

- The Master Theorem part-identification board maps `T(n) = 2T(n/2) + n log n` onto `T(n) = aT(n/b) + f(n)`.
- Highlighted terms and arrows connect `2` to `a = 2`, `n/2` to `b = 2`, and `n log n` to `f(n)`.
- Teacher marks and compact callouts reinforce the sequencing: identify the structure before choosing a case.
- The final Master Theorem board shows the full reasoning chain: critical term `n`, outside work `n log n`, comparison `n log n = n · log n`, decision `Case 2 with k = 1`, and answer `Θ(n log² n)`.
- The Big-O board uses a rail, dominance ladder, CSS-only curve metaphor, and sample values table so the student sees eventual dominance rather than reading three isolated cards.

## How The Teacher Console Supports The Board

The console stays visually connected to the active board state. Each console includes:

- Current move
- Active explanation
- Key idea
- Common mistake
- Exam memory hook
- Locked or visible understanding check

The console explains what to notice, while the whiteboard shows the actual reasoning.

## What Should Be Implemented Later In React

After design approval, the React app should adopt the successful parts of this prototype:

- Richer whiteboard renderers for Master Theorem part mapping, final decision chains, and Big-O dominance visuals.
- A single connected `TeacherConsole` treatment with consistent sections.
- A final-step layout where the understanding check remains clearly visible.
- Mobile layouts that place the current move and board before the stacked console.
- Lesson data fields only if needed to support richer board annotations without hardcoding them inside components.

## Local Review

Open `index.html` in a browser:

```sh
open design-prototypes/iteration-2-active-whiteboard/index.html
```

No build step is required because this is static HTML/CSS.
