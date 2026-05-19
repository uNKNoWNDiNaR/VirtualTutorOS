import type { Lesson } from "../types/lesson";

export const masterTheoremBalancedLesson: Lesson = {
  id: "master-theorem-balanced",
  topic: "Master Theorem balanced case",
  problem: "T(n) = 2T(n/2) + n",
  difficulty: "medium",
  estimatedTime: "5 min",
  steps: [
    {
      id: "balanced-recurrence",
      title: "Start with the balanced recurrence",
      tutorExplanation:
        "Start by matching the recurrence to the Master Theorem shape. This one has the same split pattern as merge sort.",
      currentMove: "We are identifying the recurrence pattern.",
      visualType: "formula_focus",
      visualContent: {
        focusLabel: "Pattern",
        formula: "T(n) = 2T(n/2) + n",
        callout: "Match it to T(n) = aT(n/b) + f(n)."
      },
      keyTakeaway: "Pattern first, case second."
    },
    {
      id: "balanced-parts",
      title: "Identify a, b, and f(n)",
      tutorExplanation:
        "The recurrence makes two half-size subproblems. The work outside those recursive calls is just n.",
      currentMove: "We are labeling the recurrence parts.",
      visualType: "part_breakdown",
      visualContent: {
        parts: [
          { label: "a", value: "2", note: "two subproblems" },
          { label: "b", value: "2", note: "each subproblem has size n/2" },
          { label: "f(n)", value: "n", note: "linear work outside recursion" }
        ],
        callout: "Now compare f(n) with n^log_b(a)."
      },
      keyTakeaway: "a = 2, b = 2, and f(n) = n."
    },
    {
      id: "balanced-critical-term",
      title: "Compute the critical term",
      tutorExplanation:
        "The critical term comes from the split pattern alone. It gives us the term to compare f(n) against.",
      currentMove: "We are computing the critical comparison term.",
      visualType: "exponent_calculation",
      visualContent: {
        lines: [
          { label: "Critical term", expression: "n^log_b(a)" },
          { label: "Substitute a and b", expression: "n^log_2(2)" },
          { label: "Result", expression: "n" }
        ],
        result: "critical term: n",
        callout: "The recursion baseline is exactly linear."
      },
      keyTakeaway: "The critical term is n."
    },
    {
      id: "balanced-match",
      title: "Notice the exact match",
      tutorExplanation:
        "The outside work is exactly the same size as the critical term. This exact match is the balanced Case 2 pattern.",
      currentMove: "We are comparing outside work against the critical term.",
      visualType: "growth_comparison",
      visualContent: {
        left: {
          label: "Critical term",
          expression: "n",
          note: "from n^log_b(a)"
        },
        right: {
          label: "Outside work",
          expression: "n",
          note: "exact same growth",
          highlightedFactor: "match"
        },
        callout: "When f(n) matches the critical term, the answer gains one log factor."
      },
      keyTakeaway: "Exact match means Case 2."
    },
    {
      id: "balanced-conclusion",
      title: "Apply the balanced case",
      tutorExplanation:
        "Exact match does not stop at Θ(n). Case 2 adds one log factor, so the bound becomes n log n.",
      currentMove: "We are deciding which Master Theorem case applies.",
      visualType: "conclusion",
      visualContent: {
        finalBound: "T(n) = Θ(n log n)",
        caseLabel: "Case",
        reason: "f(n) = n matches n^log_b(a), so multiply by log n.",
        callout: "Exact match means Θ(n log n), not just Θ(n)."
      },
      keyTakeaway: "The final answer is Θ(n log n)."
    }
  ],
  examTrick: {
    title: "Exam trick",
    body:
      "Exact match is still Case 2. If f(n) equals the critical term n, do not answer Θ(n). Add one log factor. In the log-factor lesson, f(n) already had a log; here it does not."
  },
  checkQuestion: {
    prompt: "For T(n) = 2T(n/2) + n, what is the final asymptotic bound?",
    choices: [
      {
        id: "linear",
        text: "Θ(n)",
        feedback:
          "Not quite. Θ(n) is the critical term, but exact match Case 2 adds one log factor."
      },
      {
        id: "n-log-n",
        text: "Θ(n log n)",
        feedback:
          "Correct. f(n) exactly matches the critical term n, so Case 2 gives Θ(n log n)."
      },
      {
        id: "n-log-squared",
        text: "Θ(n log² n)",
        feedback:
          "Not quite. log squared appears when f(n) already has a log factor, like n log n."
      },
      {
        id: "quadratic",
        text: "Θ(n²)",
        feedback:
          "Not quite. f(n) only matches n; it is not polynomially larger than the critical term."
      }
    ],
    correctChoiceId: "n-log-n",
    transferCheck: {
      prompt: "Nearby case: if the outside work changed to n log n, what would the bound become?",
      answer: "Θ(n log² n)",
      feedback: "That adds one explicit log to the exact-match case, so Case 2 adds one more and the answer becomes log squared.",
      revealLabel: "Show the nearby answer"
    }
  }
};
