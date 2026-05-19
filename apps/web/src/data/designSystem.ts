export const designPrinciples = [
  "The board is the primary surface; every support panel exists to clarify the current teaching step.",
  "Voice, transcript, exam trick, and check stay visible so the learner never loses the teacher thread.",
  "Math and CS lessons use chalk-like writing for reasoning, with restrained product UI around it.",
  "Clickable states should feel like a teacher advancing the lesson, not like a generic chat response."
] as const;

export const tutorWorkspaceFlow = [
  {
    title: "Paste problem",
    detail: "Sprint 1 accepts the sample recurrence and routes to the hardcoded Master Theorem lesson."
  },
  {
    title: "Listen and watch",
    detail: "Voice leads; the blackboard reveals one reasoning beat at a time."
  },
  {
    title: "Review transcript",
    detail: "Transcript anchors the spoken explanation without replacing the visual lesson."
  },
  {
    title: "Check understanding",
    detail: "The final prompt tests transfer instead of rewarding passive completion."
  }
] as const;

export const prototypeProblem = {
  label: "Try the Sprint 1 prompt",
  value: "T(n) = 2T(n/2) + n log n",
  helper: "Prototype route: this opens the hardcoded Master Theorem lesson."
} as const;

export const designTokens = {
  colors: [
    { name: "Chalkboard", value: "#101817", usage: "Primary teaching surface" },
    { name: "Canvas", value: "#f7f4ed", usage: "Workspace background" },
    { name: "Ink", value: "#17212b", usage: "Product UI text" },
    { name: "Teacher Green", value: "#2f7d67", usage: "Primary action and guidance" },
    { name: "Chalk Gold", value: "#d99a3d", usage: "Exam trick and emphasis" },
    { name: "Proof Blue", value: "#4657a9", usage: "Focus rings and secondary states" }
  ],
  typography: [
    { name: "Product UI", value: "Inter / system sans", usage: "Navigation, controls, labels" },
    { name: "Board writing", value: "Kalam", usage: "Teacher marks and board narration" },
    { name: "Math notation", value: "STIX-style math stack", usage: "Expressions and formulas" }
  ],
  components: [
    "Lesson selector",
    "Blackboard canvas",
    "Beat controls",
    "Voice status",
    "Transcript rail",
    "Exam memory hook",
    "Understanding check"
  ]
} as const;
