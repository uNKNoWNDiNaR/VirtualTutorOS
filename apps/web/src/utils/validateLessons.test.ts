import { describe, expect, it } from "vitest";
import { lessons } from "../data/lessons";
import type { Lesson } from "../types/lesson";
import { validateLessons } from "./validateLessons";

const validLesson = lessons[0];

describe("validateLessons", () => {
  it("accepts the current authored lessons", () => {
    expect(validateLessons(lessons)).toEqual([]);
  });

  it("catches duplicate lesson ids", () => {
    expect(validateLessons([validLesson, validLesson])).toContain(
      `Lesson id "${validLesson.id}" is duplicated.`
    );
  });

  it("catches a lesson with no steps from malformed external data", () => {
    const invalidLesson: Lesson = {
      ...validLesson,
      id: "empty-steps",
      steps: [] as unknown as Lesson["steps"]
    };

    expect(validateLessons([invalidLesson])).toContain(`Lesson "empty-steps" must have at least one step.`);
  });

  it("catches invalid step metadata and nested visual arrays", () => {
    const invalidLesson: Lesson = {
      ...validLesson,
      id: "invalid-step-contract",
      steps: [
        {
          id: "broken-step",
          title: "",
          tutorExplanation: "",
          currentMove: "",
          visualType: "part_breakdown",
          visualContent: {
            parts: [{ label: "", value: "", note: "" }],
            callout: ""
          },
          keyTakeaway: ""
        }
      ]
    };

    const errors = validateLessons([invalidLesson]);

    expect(errors).toEqual(
      expect.arrayContaining([
        `Lesson "invalid-step-contract" step "broken-step" is missing a title.`,
        `Lesson "invalid-step-contract" step "broken-step" is missing a tutor explanation.`,
        `Lesson "invalid-step-contract" step "broken-step" is missing a current move.`,
        `Lesson "invalid-step-contract" step "broken-step" is missing a key takeaway.`,
        `Lesson "invalid-step-contract" step "broken-step" is missing a board callout.`,
        `Lesson "invalid-step-contract" step "broken-step" part 1 is missing a label.`,
        `Lesson "invalid-step-contract" step "broken-step" part 1 is missing a value.`,
        `Lesson "invalid-step-contract" step "broken-step" part 1 is missing a note.`
      ])
    );
  });

  it("catches missing top-level AI lesson contract fields", () => {
    const invalidLesson = {
      ...validLesson,
      id: "invalid-ai-contract",
      topic: "",
      problem: "",
      difficulty: "expert",
      estimatedTime: ""
    } as unknown as Lesson;

    expect(validateLessons([invalidLesson])).toEqual(
      expect.arrayContaining([
        `Lesson "invalid-ai-contract" is missing a topic.`,
        `Lesson "invalid-ai-contract" is missing a problem.`,
        `Lesson "invalid-ai-contract" is missing an estimated time.`,
        `Lesson "invalid-ai-contract" has invalid difficulty "expert".`
      ])
    );
  });

  it("catches incomplete formula focus visual content", () => {
    const invalidLesson: Lesson = {
      ...validLesson,
      id: "invalid-formula-focus",
      steps: [
        {
          id: "formula-step",
          title: "Formula step",
          tutorExplanation: "Explain the formula.",
          currentMove: "We are matching the formula.",
          visualType: "formula_focus",
          visualContent: {
            focusLabel: "",
            formula: "",
            callout: ""
          },
          keyTakeaway: "Match the pattern."
        }
      ]
    };

    expect(validateLessons([invalidLesson])).toEqual(
      expect.arrayContaining([
        `Lesson "invalid-formula-focus" step "formula-step" is missing a formula focus label.`,
        `Lesson "invalid-formula-focus" step "formula-step" is missing a formula.`,
        `Lesson "invalid-formula-focus" step "formula-step" is missing a board callout.`
      ])
    );
  });

  it("catches incomplete calculation, comparison, ranking, and conclusion visual content", () => {
    const invalidLesson: Lesson = {
      ...validLesson,
      id: "invalid-visual-contracts",
      steps: [
        {
          id: "calc-step",
          title: "Calculation",
          tutorExplanation: "Explain the calculation.",
          currentMove: "We are calculating.",
          visualType: "exponent_calculation",
          visualContent: {
            lines: [{ label: "", expression: "" }],
            result: "",
            callout: ""
          },
          keyTakeaway: "Calculate carefully."
        },
        {
          id: "compare-step",
          title: "Compare",
          tutorExplanation: "Explain the comparison.",
          currentMove: "We are comparing.",
          visualType: "growth_comparison",
          visualContent: {
            left: { label: "", expression: "", note: "" },
            right: { label: "", expression: "", note: "", highlightedFactor: "" },
            callout: ""
          },
          keyTakeaway: "Compare growth."
        },
        {
          id: "ranking-step",
          title: "Ranking",
          tutorExplanation: "Explain the ranking.",
          currentMove: "We are ranking.",
          visualType: "growth_ranking",
          visualContent: {
            items: [{ label: "", expression: "", note: "", emphasis: "" }],
            comparisonRows: [{ n: "", first: "", second: "", third: "" }],
            callout: ""
          },
          keyTakeaway: "Rank slow to fast."
        },
        {
          id: "conclusion-step",
          title: "Conclusion",
          tutorExplanation: "Explain the conclusion.",
          currentMove: "We are concluding.",
          visualType: "conclusion",
          visualContent: {
            finalBound: "",
            caseLabel: "",
            reason: "",
            callout: ""
          },
          keyTakeaway: "Use the final rule."
        }
      ]
    };

    const errors = validateLessons([invalidLesson]);

    expect(errors).toEqual(
      expect.arrayContaining([
        `Lesson "invalid-visual-contracts" step "calc-step" is missing a calculation result.`,
        `Lesson "invalid-visual-contracts" step "calc-step" calculation line 1 is missing a label.`,
        `Lesson "invalid-visual-contracts" step "compare-step" left comparison is missing an expression.`,
        `Lesson "invalid-visual-contracts" step "compare-step" right comparison is missing a highlighted factor.`,
        `Lesson "invalid-visual-contracts" step "ranking-step" growth ranking item 1 is missing an expression.`,
        `Lesson "invalid-visual-contracts" step "ranking-step" growth ranking item 1 has an empty emphasis.`,
        `Lesson "invalid-visual-contracts" step "ranking-step" comparison row 1 is missing the third value.`,
        `Lesson "invalid-visual-contracts" step "conclusion-step" is missing a final bound.`,
        `Lesson "invalid-visual-contracts" step "conclusion-step" is missing a conclusion reason.`
      ])
    );
  });

  it("catches invalid understanding check choices", () => {
    const invalidLesson: Lesson = {
      ...validLesson,
      id: "invalid-check-contract",
      checkQuestion: {
        prompt: "",
        choices: [
          { id: "duplicate", text: "First", feedback: "" },
          { id: "duplicate", text: "Second", feedback: "Feedback exists." }
        ],
        correctChoiceId: "missing"
      }
    };

    const errors = validateLessons([invalidLesson]);

    expect(errors).toEqual(
      expect.arrayContaining([
        `Lesson "invalid-check-contract" must include an understanding check.`,
        `Lesson "invalid-check-contract" has duplicate check choice id "duplicate".`,
        `Lesson "invalid-check-contract" choice "duplicate" is missing feedback.`,
        `Lesson "invalid-check-contract" correctChoiceId "missing" does not match a choice.`
      ])
    );
  });
});
