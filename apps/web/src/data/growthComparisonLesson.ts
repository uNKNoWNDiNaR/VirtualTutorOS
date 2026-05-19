import type { Lesson } from "../types/lesson";

export const growthComparisonLesson: Lesson = {
  id: "growth-comparison",
  topic: "Big-O growth comparison",
  problem: "n log n vs n² vs 2ⁿ",
  difficulty: "intro",
  estimatedTime: "6 min",
  steps: [
    {
      id: "growth-question",
      title: "Put the functions on the board",
      tutorExplanation:
        "List the functions first. Big-O asks what happens as n grows large, not what wins at one small value.",
      currentMove: "We are setting up the growth comparison.",
      visualType: "growth_ranking",
      visualContent: {
        items: [
          {
            label: "Candidate A",
            expression: "n log n",
            note: "near-linear with a slow log factor"
          },
          {
            label: "Candidate B",
            expression: "n²",
            note: "polynomial with two powers of n"
          },
          {
            label: "Candidate C",
            expression: "2ⁿ",
            note: "exponential growth that keeps doubling"
          }
        ],
        callout: "Big-O comparisons care about what eventually dominates."
      },
      keyTakeaway: "Compare eventual growth, not one input."
    },
    {
      id: "log-versus-polynomial",
      title: "Separate n log n from n²",
      tutorExplanation:
        "Both expressions contain one n. The deciding part is the extra factor: log n versus another full n.",
      currentMove: "We are comparing the extra growth factor.",
      visualType: "growth_comparison",
      visualContent: {
        left: {
          label: "Compare",
          expression: "n log n",
          note: "n times a logarithm"
        },
        right: {
          label: "Compare",
          expression: "n²",
          note: "n times another full n",
          highlightedFactor: "n beats log n"
        },
        callout: "Because log n grows slower than n, n log n grows slower than n²."
      },
      keyTakeaway: "A full n factor beats a log factor."
    },
    {
      id: "exponential-dominates",
      title: "See why 2ⁿ eventually wins",
      tutorExplanation:
        "Exponential growth keeps doubling. A fixed polynomial can grow fast, but it cannot keep up forever.",
      currentMove: "We are comparing polynomial growth against exponential growth.",
      visualType: "growth_ranking",
      visualContent: {
        items: [
          {
            label: "Compare",
            expression: "n log n",
            note: "grows a little faster than linear"
          },
          {
            label: "Compare",
            expression: "n²",
            note: "faster than n log n, still polynomial"
          },
          {
            label: "Result",
            expression: "2ⁿ",
            note: "eventually overtakes every fixed polynomial",
            emphasis: "dominates"
          }
        ],
        comparisonRows: [
          { n: "n = 4", first: "8", second: "16", third: "16" },
          { n: "n = 10", first: "~33", second: "100", third: "1,024" },
          { n: "n = 20", first: "~86", second: "400", third: "1,048,576" }
        ],
        callout: "Exponential growth eventually dominates both n log n and n²."
      },
      keyTakeaway: "2ⁿ eventually dominates both."
    },
    {
      id: "growth-order",
      title: "Rank the growth rates",
      tutorExplanation:
        "Now write the final order from slowest to fastest. This is the comparison to remember for exams.",
      currentMove: "We are deciding the final slow-to-fast order.",
      visualType: "growth_ranking",
      visualContent: {
        items: [
          {
            label: "Final answer",
            expression: "n log n",
            note: "near-linear"
          },
          {
            label: "Final answer",
            expression: "n²",
            note: "polynomial"
          },
          {
            label: "Final answer",
            expression: "2ⁿ",
            note: "exponential",
            emphasis: "avoid when n grows"
          }
        ],
        callout: "Slow to fast: n log n, then n², then 2ⁿ."
      },
      keyTakeaway: "n log n grows slower than n², and 2ⁿ eventually dominates both."
    }
  ],
  examTrick: {
    title: "Exam trick",
    body:
      "Do not judge by small numbers. Think long run: logs grow slowly, polynomials beat logs, and exponentials eventually beat every fixed polynomial."
  },
  checkQuestion: {
    prompt: "Which order lists these from slowest growth to fastest growth?",
    choices: [
      {
        id: "correct-order",
        text: "n log n, n², 2ⁿ",
        feedback:
          "Correct. The log factor is smaller than a full n factor, and 2ⁿ eventually dominates both."
      },
      {
        id: "poly-first",
        text: "n², n log n, 2ⁿ",
        feedback:
          "Not quite. n² has a full extra n factor, so it grows faster than n log n."
      },
      {
        id: "exp-first",
        text: "2ⁿ, n², n log n",
        feedback:
          "Not quite. That reverses the order. 2ⁿ is fastest in the long run, not slowest."
      },
      {
        id: "log-last",
        text: "n log n, 2ⁿ, n²",
        feedback:
          "Not quite. 2ⁿ eventually dominates n², so it belongs at the fast end."
      }
    ],
    correctChoiceId: "correct-order",
    transferCheck: {
      prompt: "Nearby case: between n³ and 2ⁿ, which one eventually grows faster?",
      answer: "2ⁿ",
      feedback: "A fixed polynomial can beat an exponential for small inputs, but exponentials eventually dominate every fixed polynomial.",
      revealLabel: "Show the nearby answer"
    }
  }
};
