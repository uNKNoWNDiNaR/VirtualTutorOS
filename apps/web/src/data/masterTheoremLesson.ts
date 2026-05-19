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
      title: "Understand the recurrence",
      tutorExplanation:
        "Start by reading the recurrence as two kinds of work: the recursive part and the outside part.",
      currentMove: "We are understanding what the recurrence is made of.",
      visualType: "formula_focus",
      visualContent: {
        focusLabel: "Problem",
        formula: "T(n) = 2T(n/2) + n log n",
        callout: "Read the recurrence before trying to name a case."
      },
      beats: [
        {
          id: "read-recurrence",
          currentMove: "We are reading the recurrence before doing anything else.",
          teacherVoice: "Start with the given recurrence. Do not choose a theorem case yet.",
          keyIdea: "Read the problem before solving it.",
          visibleTargets: ["given"],
          activeTarget: "given"
        },
        {
          id: "mark-recursive-work",
          currentMove: "We are marking the recursive work.",
          teacherVoice: "First underline the recursive part: 2T(n/2).",
          keyIdea: "The recursive work is the part with T.",
          visibleTargets: ["given", "intuition-recursive"],
          activeTarget: "intuition-recursive"
        },
        {
          id: "mark-outside-work",
          currentMove: "We are marking the outside work.",
          teacherVoice: "Now underline the outside work: n log n.",
          keyIdea: "The outside work is the non-recursive part.",
          visibleTargets: ["given", "intuition-recursive", "intuition-outside"],
          activeTarget: "intuition-outside"
        }
      ],
      keyTakeaway: "A recurrence has recursive work and outside work."
    },
    {
      id: "identify-parts",
      title: "Identify a, b, and f(n)",
      tutorExplanation:
        "The 2 before T tells us how many subproblems there are. The n/2 tells us how much the input shrinks. The leftover work is f(n).",
      currentMove: "We are labeling the recurrence parts.",
      beats: [
        {
          id: "introduce-template",
          currentMove: "We are matching the recurrence to the theorem shape.",
          teacherVoice: "Now we match the recurrence to the template.",
          keyIdea: "Match the recurrence before labeling parts.",
          visibleTargets: ["given", "pattern"],
          activeTarget: "pattern"
        },
        {
          id: "identify-a",
          currentMove: "We are identifying a.",
          teacherVoice: "The 2 tells us there are two subproblems, so a = 2.",
          keyIdea: "a is the number of subproblems.",
          visibleTargets: ["given", "pattern", "a"],
          activeTarget: "a"
        },
        {
          id: "identify-b",
          currentMove: "We are identifying b.",
          teacherVoice: "The input is cut in half, so b = 2.",
          keyIdea: "b is the shrink factor.",
          visibleTargets: ["given", "pattern", "a", "b"],
          activeTarget: "b"
        },
        {
          id: "identify-f",
          currentMove: "We are identifying f(n).",
          teacherVoice: "The outside work is n log n, so f(n) = n log n.",
          keyIdea: "f(n) is the outside work.",
          visibleTargets: ["given", "pattern", "a", "b", "f"],
          activeTarget: "f"
        },
        {
          id: "summary-map",
          currentMove: "We are summarizing the mapped parts.",
          teacherVoice: "Now we know the pieces. Only now should we choose a case.",
          keyIdea: "Pattern first. Case second.",
          visibleTargets: ["given", "pattern", "a", "b", "f", "summary"],
          activeTarget: "summary",
          teacherMark: "Pattern first. Case second."
        }
      ],
      visualType: "part_breakdown",
      visualContent: {
        parts: [
          { label: "a", value: "2", note: "number of subproblems" },
          { label: "b", value: "2", note: "input shrinks by a factor of 2" },
          { label: "f(n)", value: "n log n", note: "work done outside recursion" }
        ],
        callout: "Now compare f(n) with n^log_b(a)."
      },
      keyTakeaway: "a = 2, b = 2, and f(n) = n log n."
    },
    {
      id: "critical-exponent",
      title: "Compute the critical term",
      tutorExplanation:
        "The critical term is the baseline created by the recursive split. It is the term we compare f(n) against.",
      currentMove: "We are computing the critical comparison term.",
      visualType: "exponent_calculation",
      visualContent: {
        lines: [
          { label: "Critical term", expression: "n^log_b(a)" },
          { label: "Substitute a and b", expression: "n^log_2(2)" },
          { label: "Simplify exponent", expression: "n^1" },
          { label: "Result", expression: "n" }
        ],
        result: "critical term: n",
        callout: "Because log base 2 of 2 equals 1."
      },
      beats: [
        {
          id: "critical-template",
          currentMove: "We are writing the critical comparison term.",
          teacherVoice: "The Master Theorem comparison term is n^log_b(a).",
          keyIdea: "This is the baseline for the case decision.",
          predictionPrompt: "What expression does Master Theorem always compare f(n) against?",
          visibleTargets: ["critical-template"],
          activeTarget: "critical-template"
        },
        {
          id: "critical-substitute",
          currentMove: "We are substituting a = 2 and b = 2.",
          teacherVoice: "Replace a and b with the values we just identified.",
          keyIdea: "Substitution must use the labeled parts.",
          predictionPrompt: "Use your labels. What does n^log_b(a) become here?",
          visibleTargets: ["critical-template", "critical-substitute"],
          activeTarget: "critical-substitute"
        },
        {
          id: "critical-simplify",
          currentMove: "We are simplifying the exponent.",
          teacherVoice: "log base 2 of 2 is 1, so this becomes n^1.",
          keyIdea: "The exponent simplifies to 1.",
          visibleTargets: ["critical-template", "critical-substitute", "critical-simplify"],
          activeTarget: "critical-simplify"
        },
        {
          id: "critical-result",
          currentMove: "We are naming the critical term.",
          teacherVoice: "So the critical comparison term is n.",
          keyIdea: "Compare f(n) against n.",
          recap: "The recursion baseline simplifies to n.",
          visibleTargets: ["critical-template", "critical-substitute", "critical-simplify", "critical-result"],
          activeTarget: "critical-result",
          teacherMark: "Critical term: n"
        }
      ],
      keyTakeaway: "The critical term is n."
    },
    {
      id: "growth-comparison",
      title: "Compare f(n) with the critical term",
      tutorExplanation:
        "Now compare f(n) with the critical term. The outside work is the same n, but with one extra log factor attached.",
      currentMove: "We are comparing outside work against the critical term.",
      visualType: "growth_comparison",
      visualContent: {
        left: {
          label: "Critical term",
          expression: "n",
          note: "baseline from n^log_b(a)"
        },
        right: {
          label: "Outside work",
          expression: "n log n",
          note: "same n, with one extra log factor",
          highlightedFactor: "log n"
        },
        callout: "This is the special log-factor case, not Case 1 or Case 3."
      },
      beats: [
        {
          id: "show-critical",
          currentMove: "We are putting the critical term on the board.",
          teacherVoice: "Keep the critical term n on the left.",
          keyIdea: "The baseline is n.",
          predictionPrompt: "Keep the baseline visible. What extra factor might f(n) add?",
          visibleTargets: ["left"],
          activeTarget: "left"
        },
        {
          id: "show-outside-work",
          currentMove: "We are placing the outside work next to it.",
          teacherVoice: "Now place f(n) = n log n beside it.",
          keyIdea: "The outside work is larger by a log factor.",
          visibleTargets: ["left", "right"],
          activeTarget: "right"
        },
        {
          id: "highlight-extra-log",
          currentMove: "We are isolating the extra log factor.",
          teacherVoice: "The n matches. The only extra piece is log n.",
          keyIdea: "Do not ignore the extra log.",
          recap: "The outside work is not polynomially larger. It is one log factor larger.",
          visibleTargets: ["left", "right", "highlight"],
          activeTarget: "highlight",
          teacherMark: "Same n. One extra log."
        }
      ],
      keyTakeaway: "n log n is n with one extra log."
    },
    {
      id: "log-factor-case",
      title: "Choose the case and conclude",
      tutorExplanation:
        "This is Case 2 with one log already present. Case 2 adds one more log, so log becomes log squared.",
      currentMove: "We are deciding which Master Theorem case applies.",
      visualType: "conclusion",
      visualContent: {
        finalBound: "T(n) = Θ(n log² n)",
        caseLabel: "Case",
        reason: "f(n) = n · log¹ n, so k = 1 and the answer gains one more log.",
        callout: "Master Theorem Case 2 with k = 1 gives Θ(n log^(k+1)n)."
      },
      beats: [
        {
          id: "case-two",
          currentMove: "We are choosing the Master Theorem case.",
          teacherVoice: "Because f(n) is n times a log, this is Case 2 with k = 1.",
          keyIdea: "This is the log-factor version of Case 2.",
          predictionPrompt: "If the baseline is n and f(n) is n log n, which case family should this suggest?",
          visibleTargets: ["critical", "outside", "case"],
          activeTarget: "case"
        },
        {
          id: "add-log",
          currentMove: "We are applying the Case 2 log rule.",
          teacherVoice: "Case 2 adds one more log factor to the answer.",
          keyIdea: "log¹ becomes log².",
          visibleTargets: ["critical", "outside", "case", "comparison"],
          activeTarget: "comparison"
        },
        {
          id: "final-answer",
          currentMove: "We are writing the final asymptotic bound.",
          teacherVoice: "The final bound is Θ(n log² n).",
          keyIdea: "The answer is Θ(n log² n).",
          recap: "Case 2 adds one more log, so log¹ becomes log².",
          visibleTargets: ["critical", "outside", "case", "comparison", "final"],
          activeTarget: "final",
          teacherMark: "Final answer"
        }
      ],
      keyTakeaway: "The final answer is Θ(n log² n)."
    }
  ],
  examTrick: {
    title: "Exam trick",
    body:
      "Do not drop the extra log. This is not Case 1 because f(n) is not smaller than n, and not Case 3 because n log n is not polynomially larger than n. It is Case 2: n times one log, so the answer is Θ(n log² n)."
  },
  followUps: [
    {
      id: "why-compare-to-n",
      question: "Why compare to n?",
      answer:
        "Because n is the critical term n^log_b(a). It tells us the total work coming from the recursive branching before we account for the outside work.",
      boardHint: "Critical term: n^log_2(2) = n"
    },
    {
      id: "what-is-f",
      question: "What does f(n) mean?",
      answer:
        "f(n) is the work done outside the recursive calls. In this problem, after the two subproblems are handed off, the extra work is n log n.",
      boardHint: "Outside work: f(n) = n log n"
    },
    {
      id: "why-not-case-3",
      question: "Why is this not Case 3?",
      answer:
        "Case 3 needs f(n) to be polynomially larger than the critical term. n log n is larger than n, but only by a log factor, not by n^epsilon.",
      boardHint: "Log larger is not polynomially larger"
    }
  ],
  checkQuestion: {
    prompt: "For T(n) = 2T(n/2) + n log n, what is the final asymptotic bound?",
    choices: [
      {
        id: "linear",
        text: "Θ(n)",
        feedback:
          "Not quite. Θ(n) is only the critical term. The outside work has an extra log factor."
      },
      {
        id: "n-log-n",
        text: "Θ(n log n)",
        feedback:
          "Close, but this stops one log too early. Case 2 adds one more log to the log already in f(n)."
      },
      {
        id: "n-log-squared",
        text: "Θ(n log² n)",
        feedback:
          "Correct. The critical term is n, and f(n) = n log¹ n. Case 2 adds one more log."
      },
      {
        id: "quadratic",
        text: "Θ(n²)",
        feedback:
          "Not quite. A log factor is not a polynomial jump. This is not Case 3."
      }
    ],
    correctChoiceId: "n-log-squared",
    transferCheck: {
      prompt: "Nearby case: for T(n) = 2T(n/2) + n, what should the final bound be?",
      answer: "Θ(n log n)",
      feedback: "This time f(n) exactly matches the critical term n, so Case 2 adds one log factor, not two.",
      revealLabel: "Show the nearby answer"
    }
  }
};
