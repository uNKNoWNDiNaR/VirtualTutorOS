import type { TeachingSession } from "../types/teachingSession";

export const SAMPLE_PROBLEM = "T(n) = 2T(n/2) + n log n";
export const CUSTOM_PROBLEM_PLACEHOLDER =
  "Custom problem planning is coming later. Try the sample Master Theorem problem for now.";

export const masterTheoremTeachingSession: TeachingSession = {
  id: "master-theorem-log-factor-session",
  title: "Master Theorem log-factor case",
  topic: "Master Theorem",
  problem: SAMPLE_PROBLEM,
  stages: [
    {
      id: "understand-recurrence",
      title: "Understand The Recurrence",
      keyIdea: "A recurrence has recursive work and outside work.",
      beats: [
        {
          id: "read-recurrence",
          boardActions: [
            { type: "write", id: "recurrence", content: SAMPLE_PROBLEM, role: "equation" },
            { type: "highlight", targetId: "recurrence" }
          ],
          tutorCaption: "First, read the recurrence. Do not choose a case yet.",
          transcriptLine: {
            id: "transcript-read-recurrence",
            text: "We start by reading the recurrence as written. Choosing a Master Theorem case comes later."
          },
          sidebarKeyIdea: "Read before choosing a case."
        },
        {
          id: "split-work",
          boardActions: [
            { type: "quiet", targetId: "recurrence" },
            { type: "write", id: "recursive-work", content: "2T(n/2)", role: "equation" },
            { type: "write", id: "outside-work", content: "n log n", role: "equation" },
            { type: "group", ids: ["recursive-work"], label: "recursive work" },
            { type: "group", ids: ["outside-work"], label: "outside work" },
            { type: "highlight", targetId: "recursive-work" },
            { type: "highlight", targetId: "outside-work" }
          ],
          tutorCaption: "Every Master Theorem problem has recursive work and outside work.",
          transcriptLine: {
            id: "transcript-split-work",
            text: "The recursive work is 2T(n/2). The outside work is n log n."
          },
          sidebarKeyIdea: "Separate recursive work from outside work."
        }
      ]
    },
    {
      id: "identify-parts",
      title: "Identify a, b, and f(n)",
      keyIdea: "Match the recurrence to the template before choosing a case.",
      beats: [
        {
          id: "introduce-template",
          boardActions: [
            { type: "quiet", targetId: "recursive-work" },
            { type: "quiet", targetId: "outside-work" },
            { type: "write", id: "template", content: "T(n) = aT(n/b) + f(n)", role: "equation" },
            { type: "highlight", targetId: "template" }
          ],
          tutorCaption: "Now we match the recurrence to the Master Theorem template.",
          transcriptLine: {
            id: "transcript-template",
            text: "The template is T(n) = aT(n/b) + f(n). We match the recurrence to this shape."
          },
          sidebarKeyIdea: "Template first, case second."
        },
        {
          id: "identify-a",
          boardActions: [
            { type: "quiet", targetId: "template" },
            { type: "highlight", targetId: "recursive-work" },
            { type: "write", id: "a-value", content: "a = 2", role: "result" },
            { type: "arrow", from: "recursive-work", to: "a-value", label: "two recursive calls" },
            { type: "highlight", targetId: "a-value" }
          ],
          tutorCaption: "a counts how many subproblems we create, so a = 2.",
          transcriptLine: {
            id: "transcript-a",
            text: "The coefficient before T is 2, which means there are two recursive subproblems."
          },
          sidebarKeyIdea: "a counts subproblems."
        },
        {
          id: "identify-b",
          boardActions: [
            { type: "quiet", targetId: "recursive-work" },
            { type: "quiet", targetId: "a-value" },
            { type: "write", id: "shrink-piece", content: "n/2", role: "equation" },
            { type: "group", ids: ["shrink-piece"], label: "input shrink" },
            { type: "highlight", targetId: "shrink-piece" },
            { type: "write", id: "b-value", content: "b = 2", role: "result" },
            { type: "arrow", from: "shrink-piece", to: "b-value", label: "divide input by 2" },
            { type: "highlight", targetId: "b-value" }
          ],
          tutorCaption: "b tells us how much the input size shrinks, so b = 2.",
          transcriptLine: {
            id: "transcript-b",
            text: "The recursive call uses n/2, so the input is divided by 2. That gives b = 2."
          },
          sidebarKeyIdea: "b is the shrink factor."
        },
        {
          id: "identify-f",
          boardActions: [
            { type: "quiet", targetId: "shrink-piece" },
            { type: "quiet", targetId: "b-value" },
            { type: "highlight", targetId: "outside-work" },
            { type: "write", id: "f-value", content: "f(n) = n log n", role: "result" },
            { type: "arrow", from: "outside-work", to: "f-value", label: "outside work becomes f(n)" },
            { type: "highlight", targetId: "f-value" }
          ],
          tutorCaption: "f(n) is the work outside the recursive call, so f(n) = n log n.",
          transcriptLine: {
            id: "transcript-f",
            text: "The non-recursive work is n log n, so f(n) = n log n."
          },
          sidebarKeyIdea: "f(n) is outside work."
        },
        {
          id: "summarize-parts",
          boardActions: [
            { type: "quiet", targetId: "recursive-work" },
            { type: "quiet", targetId: "outside-work" },
            {
              type: "write",
              id: "parts-summary",
              content: "a = 2, b = 2, f(n) = n log n",
              role: "result"
            },
            { type: "highlight", targetId: "parts-summary" }
          ],
          tutorCaption: "Now we have the pieces. Only now should we choose a case.",
          transcriptLine: {
            id: "transcript-parts-summary",
            text: "The recurrence maps to a = 2, b = 2, and f(n) = n log n."
          },
          sidebarKeyIdea: "Pattern first. Case second."
        }
      ]
    },
    {
      id: "compute-critical-term",
      title: "Compute The Critical Term",
      keyIdea: "Compute the term f(n) must be compared against.",
      beats: [
        {
          id: "critical-formula",
          boardActions: [
            { type: "hide", targetId: "recurrence" },
            { type: "hide", targetId: "recursive-work" },
            { type: "hide", targetId: "outside-work" },
            { type: "hide", targetId: "template" },
            { type: "hide", targetId: "a-value" },
            { type: "hide", targetId: "shrink-piece" },
            { type: "hide", targetId: "b-value" },
            { type: "hide", targetId: "f-value" },
            { type: "write", id: "critical-formula", content: "n^log_b(a)", role: "equation" },
            { type: "highlight", targetId: "critical-formula" }
          ],
          tutorCaption: "The Master Theorem comparison term is n^log_b(a).",
          transcriptLine: {
            id: "transcript-critical-formula",
            text: "To choose a case, we compare f(n) against n^log_b(a)."
          },
          sidebarKeyIdea: "This is the comparison term."
        },
        {
          id: "critical-substitution",
          boardActions: [
            { type: "quiet", targetId: "critical-formula" },
            { type: "write", id: "critical-substitution", content: "n^log_2(2)", role: "equation" },
            { type: "highlight", targetId: "critical-substitution" }
          ],
          tutorCaption: "Substitute a = 2 and b = 2.",
          transcriptLine: {
            id: "transcript-critical-substitution",
            text: "Using a = 2 and b = 2 gives n^log_2(2)."
          },
          sidebarKeyIdea: "Use the matched parts."
        },
        {
          id: "critical-result",
          boardActions: [
            { type: "quiet", targetId: "critical-substitution" },
            { type: "write", id: "critical-result", content: "n^log_2(2) = n", role: "result" },
            { type: "highlight", targetId: "critical-result" }
          ],
          tutorCaption: "log base 2 of 2 is 1, so the critical term is n.",
          transcriptLine: {
            id: "transcript-critical-result",
            text: "Since log_2(2) = 1, the critical term simplifies to n."
          },
          sidebarKeyIdea: "The critical term is n."
        }
      ]
    },
    {
      id: "compare-f",
      title: "Compare f(n) With The Critical Term",
      keyIdea: "The outside work is n with one extra log factor.",
      beats: [
        {
          id: "place-critical",
          boardActions: [
            { type: "hide", targetId: "parts-summary" },
            { type: "hide", targetId: "critical-formula" },
            { type: "hide", targetId: "critical-substitution" },
            { type: "hide", targetId: "critical-result" },
            { type: "write", id: "compare-critical", content: "critical term: n", role: "result" },
            { type: "highlight", targetId: "compare-critical" }
          ],
          tutorCaption: "Keep the critical term n on the board.",
          transcriptLine: {
            id: "transcript-place-critical",
            text: "The comparison baseline is n."
          },
          sidebarKeyIdea: "Baseline: n."
        },
        {
          id: "place-f",
          boardActions: [
            { type: "quiet", targetId: "compare-critical" },
            { type: "write", id: "compare-f", content: "f(n) = n log n", role: "equation" },
            { type: "highlight", targetId: "compare-f" }
          ],
          tutorCaption: "Now place f(n) = n log n next to it.",
          transcriptLine: {
            id: "transcript-place-f",
            text: "The outside work is n log n."
          },
          sidebarKeyIdea: "Outside work: n log n."
        },
        {
          id: "extra-log",
          boardActions: [
            { type: "quiet", targetId: "compare-f" },
            { type: "write", id: "extra-log", content: "n log n = n * log n", role: "equation" },
            { type: "highlight", targetId: "extra-log" }
          ],
          tutorCaption: "The n matches. The extra factor is log n.",
          transcriptLine: {
            id: "transcript-extra-log",
            text: "f(n) is the critical term n multiplied by one extra log factor."
          },
          sidebarKeyIdea: "Do not ignore the log."
        }
      ]
    },
    {
      id: "conclude",
      title: "Choose The Case And Conclude",
      keyIdea: "Case 2 adds one more log factor.",
      beats: [
        {
          id: "choose-case",
          boardActions: [
            { type: "hide", targetId: "compare-critical" },
            { type: "hide", targetId: "compare-f" },
            { type: "hide", targetId: "extra-log" },
            { type: "write", id: "case-choice", content: "Case 2: f(n) = n log^1 n", role: "result" },
            { type: "highlight", targetId: "case-choice" }
          ],
          tutorCaption: "This is Case 2 with one log factor already present.",
          transcriptLine: {
            id: "transcript-choose-case",
            text: "Because f(n) = n log^1 n, this is the log-factor version of Case 2."
          },
          sidebarKeyIdea: "This is Case 2 with k = 1."
        },
        {
          id: "apply-log-rule",
          boardActions: [
            { type: "quiet", targetId: "case-choice" },
            { type: "write", id: "log-rule", content: "log^1 n -> log^2 n", role: "equation" },
            { type: "highlight", targetId: "log-rule" }
          ],
          tutorCaption: "Case 2 adds one more log factor.",
          transcriptLine: {
            id: "transcript-log-rule",
            text: "Case 2 turns log^1 n into log^2 n in the final answer."
          },
          sidebarKeyIdea: "One log becomes two logs."
        },
        {
          id: "final-answer",
          boardActions: [
            { type: "quiet", targetId: "log-rule" },
            { type: "write", id: "final-answer", content: "T(n) = Θ(n log² n)", role: "result" },
            { type: "highlight", targetId: "final-answer" }
          ],
          tutorCaption: "The final bound is Θ(n log² n).",
          transcriptLine: {
            id: "transcript-final-answer",
            text: "The solution is T(n) = Θ(n log² n)."
          },
          sidebarKeyIdea: "Final answer: Θ(n log² n)."
        }
      ]
    }
  ],
  understandingCheck: {
    prompt: "For T(n) = 2T(n/2) + n log n, what is the final asymptotic bound?",
    choices: [
      {
        id: "A",
        text: "Θ(n)",
        feedback: "Θ(n) is only the critical term. The outside work has an extra log factor."
      },
      {
        id: "B",
        text: "Θ(n log n)",
        feedback:
          "Close, but this stops one log too early. Case 2 adds one more log to the log already in f(n)."
      },
      {
        id: "C",
        text: "Θ(n log² n)",
        feedback:
          "The critical term is n, and f(n) = n log¹ n. Case 2 adds one more log."
      },
      {
        id: "D",
        text: "Θ(n²)",
        feedback: "A log factor is not a polynomial jump, so this is not Θ(n²)."
      }
    ],
    correctChoiceId: "C"
  }
};
