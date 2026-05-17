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
        "We are comparing how fast these functions grow as n gets large, not how they behave for one small input.",
      currentMove: "We are setting up a growth-rate comparison.",
      visualType: "growth_ranking",
      visualContent: {
        items: [
          {
            label: "Candidate A",
            expression: "n log n",
            note: "linear growth with a slowly growing log factor"
          },
          {
            label: "Candidate B",
            expression: "n²",
            note: "polynomial growth with two powers of n"
          },
          {
            label: "Candidate C",
            expression: "2ⁿ",
            note: "exponential growth that doubles each time n increases by 1"
          }
        ],
        callout: "Big-O comparisons care about what eventually dominates."
      },
      keyTakeaway: "Compare long-run growth, not just small examples."
    },
    {
      id: "log-versus-polynomial",
      title: "Separate n log n from n²",
      tutorExplanation:
        "Both n log n and n² include a factor of n. After canceling that shared n mentally, the comparison becomes log n versus n.",
      currentMove: "We are comparing the extra factor on top of n.",
      visualType: "growth_comparison",
      visualContent: {
        left: {
          label: "slower",
          expression: "n log n",
          note: "n times a logarithm"
        },
        right: {
          label: "faster",
          expression: "n²",
          note: "n times another full n",
          highlightedFactor: "n beats log n"
        },
        callout: "Because log n grows slower than n, n log n grows slower than n²."
      },
      keyTakeaway: "A full extra n factor eventually beats a log factor."
    },
    {
      id: "exponential-dominates",
      title: "See why 2ⁿ eventually wins",
      tutorExplanation:
        "The exponential function repeatedly doubles. Polynomial functions add powers of n, but they do not double at every step.",
      currentMove: "We are comparing polynomial growth against exponential growth.",
      visualType: "growth_ranking",
      visualContent: {
        items: [
          {
            label: "smallest here",
            expression: "n log n",
            note: "grows a little faster than linear"
          },
          {
            label: "middle",
            expression: "n²",
            note: "faster than n log n, still polynomial"
          },
          {
            label: "eventual winner",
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
      keyTakeaway: "2ⁿ grows fastest in the long run."
    },
    {
      id: "growth-order",
      title: "Rank the growth rates",
      tutorExplanation:
        "The final order is from slowest to fastest. This is the mental picture to keep when comparing algorithm costs.",
      currentMove: "We are writing the final slow-to-fast order.",
      visualType: "growth_ranking",
      visualContent: {
        items: [
          {
            label: "slowest",
            expression: "n log n",
            note: "near-linear"
          },
          {
            label: "then",
            expression: "n²",
            note: "polynomial"
          },
          {
            label: "fastest",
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
      "For common algorithm classes, remember this ladder: logarithms grow slowly, polynomials beat logs, and exponentials eventually beat fixed polynomials."
  },
  checkQuestion: {
    prompt: "Which order lists these from slowest growth to fastest growth?",
    choices: [
      {
        id: "correct-order",
        text: "n log n, n², 2ⁿ",
        feedback:
          "Correct. n log n is below n², and exponential growth eventually dominates both."
      },
      {
        id: "poly-first",
        text: "n², n log n, 2ⁿ",
        feedback:
          "Not quite. n² has a full extra n factor, which eventually beats the log factor in n log n."
      },
      {
        id: "exp-first",
        text: "2ⁿ, n², n log n",
        feedback:
          "Not quite. That reverses the long-run order; 2ⁿ is the fastest, not the slowest."
      },
      {
        id: "log-last",
        text: "n log n, 2ⁿ, n²",
        feedback:
          "Not quite. Exponential growth eventually dominates n², so 2ⁿ belongs last."
      }
    ],
    correctChoiceId: "correct-order"
  }
};
