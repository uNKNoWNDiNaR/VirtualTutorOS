import type { CheckQuestionChoice, Lesson, LessonStep } from "../types/lesson";

export function validateLessons(lessons: readonly Lesson[]): string[] {
  const errors: string[] = [];
  const lessonIds = new Set<string>();

  lessons.forEach((lesson, lessonIndex) => {
    const lessonLabel = lesson.id || `lesson at index ${lessonIndex}`;

    if (!lesson.id.trim()) {
      errors.push(`Lesson at index ${lessonIndex} is missing an id.`);
    } else if (lessonIds.has(lesson.id)) {
      errors.push(`Lesson id "${lesson.id}" is duplicated.`);
    }
    lessonIds.add(lesson.id);

    if (lesson.steps.length === 0) {
      errors.push(`Lesson "${lessonLabel}" must have at least one step.`);
    }

    validateSteps(lesson, errors);
    validateExamTrick(lesson, errors);
    validateCheckQuestion(lesson, errors);
  });

  return errors;
}

function validateSteps(lesson: Lesson, errors: string[]) {
  const stepIds = new Set<string>();

  lesson.steps.forEach((step, stepIndex) => {
    const stepLabel = step.id || `step ${stepIndex + 1}`;

    if (!step.id.trim()) {
      errors.push(`Lesson "${lesson.id}" has a step without an id.`);
    } else if (stepIds.has(step.id)) {
      errors.push(`Lesson "${lesson.id}" has duplicate step id "${step.id}".`);
    }
    stepIds.add(step.id);

    if (!step.title.trim()) {
      errors.push(`Lesson "${lesson.id}" step "${stepLabel}" is missing a title.`);
    }
    if (!step.currentMove.trim()) {
      errors.push(`Lesson "${lesson.id}" step "${stepLabel}" is missing a current move.`);
    }
    if (!step.keyTakeaway.trim()) {
      errors.push(`Lesson "${lesson.id}" step "${stepLabel}" is missing a key takeaway.`);
    }

    validateVisualContent(lesson.id, step, errors);
  });
}

function validateVisualContent(lessonId: string, step: LessonStep, errors: string[]) {
  switch (step.visualType) {
    case "formula_focus":
    case "growth_comparison":
    case "conclusion":
      return;
    case "part_breakdown":
      if (step.visualContent.parts.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" must include part breakdown items.`);
      }
      return;
    case "exponent_calculation":
      if (step.visualContent.lines.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" must include calculation lines.`);
      }
      return;
    case "growth_ranking":
      if (step.visualContent.items.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" must include growth ranking items.`);
      }
      if (step.visualContent.comparisonRows && step.visualContent.comparisonRows.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" has an empty comparison table.`);
      }
      return;
    default:
      return assertNever(step);
  }
}

function validateExamTrick(lesson: Lesson, errors: string[]) {
  if (!lesson.examTrick.title.trim() || !lesson.examTrick.body.trim()) {
    errors.push(`Lesson "${lesson.id}" must include an exam trick.`);
  }
}

function validateCheckQuestion(lesson: Lesson, errors: string[]) {
  const question = lesson.checkQuestion;

  if (!question.prompt.trim()) {
    errors.push(`Lesson "${lesson.id}" must include an understanding check.`);
  }
  if (question.choices.length === 0) {
    errors.push(`Lesson "${lesson.id}" understanding check must include choices.`);
  }

  validateChoices(lesson.id, question.choices, question.correctChoiceId, errors);
}

function validateChoices(
  lessonId: string,
  choices: CheckQuestionChoice[],
  correctChoiceId: string,
  errors: string[]
) {
  const choiceIds = new Set<string>();

  choices.forEach((choice) => {
    if (!choice.id.trim()) {
      errors.push(`Lesson "${lessonId}" has a check choice without an id.`);
    } else if (choiceIds.has(choice.id)) {
      errors.push(`Lesson "${lessonId}" has duplicate check choice id "${choice.id}".`);
    }
    choiceIds.add(choice.id);

    if (!choice.text.trim()) {
      errors.push(`Lesson "${lessonId}" has a check choice without text.`);
    }
    if (!choice.feedback.trim()) {
      errors.push(`Lesson "${lessonId}" choice "${choice.id}" is missing feedback.`);
    }
  });

  if (!choiceIds.has(correctChoiceId)) {
    errors.push(`Lesson "${lessonId}" correctChoiceId "${correctChoiceId}" does not match a choice.`);
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled lesson step: ${JSON.stringify(value)}`);
}
