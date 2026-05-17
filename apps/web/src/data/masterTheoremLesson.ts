import type { Lesson } from "../types/lesson";

export const masterTheoremLesson: Lesson = {
  id: "master-theorem-log-factor",
  topic: "Master Theorem",
  problem: "T(n) = 2T(n/2) + n log n",
  difficulty: "hard",
  estimatedTime: "6 min",
  steps: [
    {
      id: "original-recurrence",
      title: "Start with the recurrence",
      tutorExplanation:
        "We are solving a divide-and-conquer recurrence. Before choosing a Master Theorem case, keep the recurrence visible and match each part carefully.",
      visualType: "formula_focus",
      visualContent: {
        formula: "T(n) = 2T(n/2) + n log n",
        annotation: "Match it to T(n) = aT(n/b) + f(n)."
      },
      keyTakeaway: "Do not jump to the case first. Identify the pattern first."
    },
    {
      id: "identify-parts",
      title: "Identify a, b, and f(n)",
      tutorExplanation:
        "The recurrence makes two subproblems, each of size n/2. Everything outside the recursive calls is f(n).",
      visualType: "part_breakdown",
      visualContent: {
        parts: [
          { label: "a", value: "2", note: "number of subproblems" },
          { label: "b", value: "2", note: "input shrinks by a factor of 2" },
          { label: "f(n)", value: "n log n", note: "work done outside recursion" }
        ],
        annotation: "Now compare f(n) with n^log_b(a)."
      },
      keyTakeaway: "Here, a = 2, b = 2, and f(n) = n log n."
    },
    {
      id: "critical-exponent",
      title: "Compute the critical term",
      tutorExplanation:
        "The Master Theorem baseline is n raised to log base b of a. This tells us how much work the recursion tree contributes before considering f(n).",
      visualType: "exponent_calculation",
      visualContent: {
        formula: "n^log_b(a) = n^log_2(2) = n^1 = n",
        result: "critical term: n",
        annotation: "Because log base 2 of 2 equals 1."
      },
      keyTakeaway: "The baseline term is n."
    },
    {
      id: "growth-comparison",
      title: "Compare n with n log n",
      tutorExplanation:
        "The outside work f(n) is not polynomially bigger than n. It is n with one extra logarithmic factor.",
      visualType: "growth_comparison",
      visualContent: {
        comparison: [
          { label: "critical term", expression: "n", emphasis: "baseline" },
          { label: "outside work", expression: "n log n", emphasis: "one extra log factor" }
        ],
        annotation: "This is the special log-factor case, not Case 1 or Case 3."
      },
      keyTakeaway: "f(n) = n log n is n times one log factor."
    },
    {
      id: "log-factor-case",
      title: "Apply the log-factor case",
      tutorExplanation:
        "When f(n) matches n^log_b(a) times log^k(n), the answer gains one more log factor. Here k = 1, so the result uses log squared.",
      visualType: "conclusion",
      visualContent: {
        formula: "T(n) = Θ(n log² n)",
        result: "because f(n) = n · log¹ n",
        annotation: "Master Theorem Case 2 with k = 1 gives Θ(n log^(k+1)n)."
      },
      keyTakeaway: "The final answer is Θ(n log² n)."
    }
  ],
  examTrick: {
    title: "Exam trick",
    body:
      "If f(n) is exactly the critical term with a few log factors attached, stay in Case 2 and add one more log factor to the answer."
  },
  checkQuestion: {
    prompt: "For T(n) = 2T(n/2) + n log n, what is the final asymptotic bound?",
    choices: ["Θ(n)", "Θ(n log n)", "Θ(n log² n)", "Θ(n²)"],
    answer: "Θ(n log² n)",
    explanation:
      "The critical term is n, and f(n) = n log n = n log¹ n. Case 2 adds one more log factor."
  }
};
