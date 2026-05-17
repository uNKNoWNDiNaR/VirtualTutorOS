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
        "This recurrence has the same split as merge sort. The important move is to compare the outside work with the recursion tree baseline.",
      currentMove: "We are matching the recurrence before choosing a case.",
      visualType: "formula_focus",
      visualContent: {
        focusLabel: "Given recurrence",
        formula: "T(n) = 2T(n/2) + n",
        callout: "Match it to T(n) = aT(n/b) + f(n)."
      },
      keyTakeaway: "Identify the pieces first; the case comes after the comparison."
    },
    {
      id: "balanced-parts",
      title: "Identify a, b, and f(n)",
      tutorExplanation:
        "There are two recursive calls, each on half of the input. The linear work outside those calls is f(n).",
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
      keyTakeaway: "Here, a = 2, b = 2, and f(n) = n."
    },
    {
      id: "balanced-critical-term",
      title: "Compute the critical term",
      tutorExplanation:
        "The critical term is the amount of work suggested by the branching pattern alone.",
      currentMove: "We are computing n raised to log base b of a.",
      visualType: "exponent_calculation",
      visualContent: {
        lines: [
          { label: "Master term", expression: "n^log_b(a)" },
          { label: "Substitute a and b", expression: "n^log_2(2)" },
          { label: "Simplify", expression: "n" }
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
        "The outside work f(n) is exactly the same size as the critical term. That is the balanced Master Theorem case.",
      currentMove: "We are checking whether f(n) matches the critical term.",
      visualType: "growth_comparison",
      visualContent: {
        left: {
          label: "critical term",
          expression: "n",
          note: "from n^log_b(a)"
        },
        right: {
          label: "outside work",
          expression: "n",
          note: "exact same growth",
          highlightedFactor: "match"
        },
        callout: "When f(n) matches the critical term, the answer gains one log factor."
      },
      keyTakeaway: "This is Case 2 with no extra log already attached."
    },
    {
      id: "balanced-conclusion",
      title: "Apply the balanced case",
      tutorExplanation:
        "Each level contributes linear work, and there are logarithmically many levels. That gives n times log n.",
      currentMove: "We are turning the exact match into the final bound.",
      visualType: "conclusion",
      visualContent: {
        finalBound: "T(n) = Θ(n log n)",
        caseLabel: "Case 2, exact match",
        reason: "f(n) = n matches n^log_b(a), so multiply by log n.",
        callout: "Exact match means Θ(n log n), not just Θ(n)."
      },
      keyTakeaway: "The final answer is Θ(n log n)."
    }
  ],
  examTrick: {
    title: "Exam trick",
    body:
      "If f(n) exactly matches the critical term, do not stop at that term. Case 2 adds one log factor."
  },
  checkQuestion: {
    prompt: "For T(n) = 2T(n/2) + n, what is the final asymptotic bound?",
    choices: [
      {
        id: "linear",
        text: "Θ(n)",
        feedback:
          "Not quite. Θ(n) is the critical term, but the exact match case adds a logarithmic factor."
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
          "Not quite. That would require f(n) to already include one log factor, such as n log n."
      },
      {
        id: "quadratic",
        text: "Θ(n²)",
        feedback:
          "Not quite. Linear outside work is not polynomially larger than the critical term."
      }
    ],
    correctChoiceId: "n-log-n"
  }
};
