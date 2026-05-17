import type { Lesson } from "../types/lesson";

export const masterTheoremLesson: Lesson = {
  id: "master-theorem-log-factor",
  topic: "Master Theorem log-factor case",
  problem: "T(n) = 2T(n/2) + n log n",
  difficulty: "hard",
  estimatedTime: "6 min",
  steps: [
    {
      id: "original-recurrence",
      title: "Start with the recurrence",
      tutorExplanation:
        "We are solving a divide-and-conquer recurrence. Before choosing a Master Theorem case, keep the recurrence visible and match each part carefully.",
      currentMove: "We are identifying the Master Theorem pattern.",
      visualType: "formula_focus",
      visualContent: {
        focusLabel: "Given recurrence",
        formula: "T(n) = 2T(n/2) + n log n",
        callout: "Match it to T(n) = aT(n/b) + f(n)."
      },
      keyTakeaway: "Do not jump to the case first. Identify the pattern first."
    },
    {
      id: "identify-parts",
      title: "Identify a, b, and f(n)",
      tutorExplanation:
        "The recurrence makes two subproblems, each of size n/2. Everything outside the recursive calls is f(n).",
      currentMove: "We are labeling the pieces before choosing a case.",
      visualType: "part_breakdown",
      visualContent: {
        parts: [
          { label: "a", value: "2", note: "number of subproblems" },
          { label: "b", value: "2", note: "input shrinks by a factor of 2" },
          { label: "f(n)", value: "n log n", note: "work done outside recursion" }
        ],
        callout: "Now compare f(n) with n^log_b(a)."
      },
      keyTakeaway: "Here, a = 2, b = 2, and f(n) = n log n."
    },
    {
      id: "critical-exponent",
      title: "Compute the critical term",
      tutorExplanation:
        "The Master Theorem baseline is n raised to log base b of a. This tells us how much work the recursion tree contributes before considering f(n).",
      currentMove: "We are finding the critical comparison term.",
      visualType: "exponent_calculation",
      visualContent: {
        lines: [
          { label: "Master term", expression: "n^log_b(a)" },
          { label: "Substitute a and b", expression: "n^log_2(2)" },
          { label: "Simplify exponent", expression: "n^1" },
          { label: "Critical term", expression: "n" }
        ],
        result: "critical term: n",
        callout: "Because log base 2 of 2 equals 1."
      },
      keyTakeaway: "The baseline term is n."
    },
    {
      id: "growth-comparison",
      title: "Compare n with n log n",
      tutorExplanation:
        "The outside work f(n) is not polynomially bigger than n. It is n with one extra logarithmic factor.",
      currentMove: "We are comparing f(n) against n^log_b(a).",
      visualType: "growth_comparison",
      visualContent: {
        left: {
          label: "critical term",
          expression: "n",
          note: "baseline from n^log_b(a)"
        },
        right: {
          label: "outside work",
          expression: "n log n",
          note: "same n, with one extra log factor",
          highlightedFactor: "log n"
        },
        callout: "This is the special log-factor case, not Case 1 or Case 3."
      },
      keyTakeaway: "f(n) = n log n is n times one log factor."
    },
    {
      id: "log-factor-case",
      title: "Apply the log-factor case",
      tutorExplanation:
        "When f(n) matches n^log_b(a) times log^k(n), the answer gains one more log factor. Here k = 1, so the result uses log squared.",
      currentMove: "We are deciding which Master Theorem case applies.",
      visualType: "conclusion",
      visualContent: {
        finalBound: "T(n) = Θ(n log² n)",
        caseLabel: "Case 2, log-factor form",
        reason: "f(n) = n · log¹ n, so k = 1 and the answer gains one more log.",
        callout: "Master Theorem Case 2 with k = 1 gives Θ(n log^(k+1)n)."
      },
      keyTakeaway: "The final answer is Θ(n log² n)."
    }
  ],
  examTrick: {
    title: "Exam trick",
    body:
      "Do not ignore the log. This is not Case 1 because f(n) is not smaller than n, and not Case 3 because n log n is not polynomially larger than n. It is Case 2: the critical term times one extra log factor, so add one more log."
  },
  checkQuestion: {
    prompt: "For T(n) = 2T(n/2) + n log n, what is the final asymptotic bound?",
    choices: [
      {
        id: "linear",
        text: "Θ(n)",
        feedback:
          "Not quite. Θ(n) is only the critical comparison term n^log_b(a), before accounting for the n log n work at each level."
      },
      {
        id: "n-log-n",
        text: "Θ(n log n)",
        feedback:
          "Close, but this ignores the Case 2 rule. Since f(n) already has one log factor, the recurrence adds one more."
      },
      {
        id: "n-log-squared",
        text: "Θ(n log² n)",
        feedback:
          "Correct. The critical term is n, and f(n) = n log¹ n, so Case 2 adds one more log factor."
      },
      {
        id: "quadratic",
        text: "Θ(n²)",
        feedback:
          "Not quite. n log n is larger than n by a log factor, but it is not polynomially larger, so this is not Case 3."
      }
    ],
    correctChoiceId: "n-log-squared"
  }
};
