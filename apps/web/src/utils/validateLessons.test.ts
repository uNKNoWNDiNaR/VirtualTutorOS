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
          tutorExplanation: "This step is intentionally invalid.",
          currentMove: "",
          visualType: "part_breakdown",
          visualContent: {
            parts: [],
            callout: "Missing parts."
          },
          keyTakeaway: ""
        }
      ]
    };

    const errors = validateLessons([invalidLesson]);

    expect(errors).toEqual(
      expect.arrayContaining([
        `Lesson "invalid-step-contract" step "broken-step" is missing a title.`,
        `Lesson "invalid-step-contract" step "broken-step" is missing a current move.`,
        `Lesson "invalid-step-contract" step "broken-step" is missing a key takeaway.`,
        `Lesson "invalid-step-contract" step "broken-step" must include part breakdown items.`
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
