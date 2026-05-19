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

    requireText(lesson.topic, `Lesson "${lessonLabel}" is missing a topic.`, errors);
    requireText(lesson.problem, `Lesson "${lessonLabel}" is missing a problem.`, errors);
    requireText(lesson.estimatedTime, `Lesson "${lessonLabel}" is missing an estimated time.`, errors);
    if (!["intro", "medium", "hard"].includes(lesson.difficulty)) {
      errors.push(`Lesson "${lessonLabel}" has invalid difficulty "${lesson.difficulty}".`);
    }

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
    if (!step.tutorExplanation.trim()) {
      errors.push(`Lesson "${lesson.id}" step "${stepLabel}" is missing a tutor explanation.`);
    }
    if (!step.currentMove.trim()) {
      errors.push(`Lesson "${lesson.id}" step "${stepLabel}" is missing a current move.`);
    }
    if (!step.keyTakeaway.trim()) {
      errors.push(`Lesson "${lesson.id}" step "${stepLabel}" is missing a key takeaway.`);
    }
    if (step.beats) {
      validateBeats(lesson.id, step, errors);
    }

    validateVisualContent(lesson.id, step, errors);
  });
}

function validateBeats(lessonId: string, step: LessonStep, errors: string[]) {
  const beatIds = new Set<string>();

  if (step.beats && step.beats.length === 0) {
    errors.push(`Lesson "${lessonId}" step "${step.id}" has an empty beat sequence.`);
  }

  step.beats?.forEach((beat, index) => {
    const beatLabel = `beat ${index + 1}`;

    if (!beat.id.trim()) {
      errors.push(`Lesson "${lessonId}" step "${step.id}" ${beatLabel} is missing an id.`);
    } else if (beatIds.has(beat.id)) {
      errors.push(`Lesson "${lessonId}" step "${step.id}" has duplicate beat id "${beat.id}".`);
    }
    beatIds.add(beat.id);

    requireText(beat.currentMove, `Lesson "${lessonId}" step "${step.id}" ${beatLabel} is missing a current move.`, errors);
    requireText(beat.teacherVoice, `Lesson "${lessonId}" step "${step.id}" ${beatLabel} is missing teacher voice.`, errors);
    requireText(beat.keyIdea, `Lesson "${lessonId}" step "${step.id}" ${beatLabel} is missing a key idea.`, errors);
    if (beat.predictionPrompt !== undefined) {
      requireText(
        beat.predictionPrompt,
        `Lesson "${lessonId}" step "${step.id}" ${beatLabel} has an empty prediction prompt.`,
        errors
      );
    }
    if (beat.recap !== undefined) {
      requireText(
        beat.recap,
        `Lesson "${lessonId}" step "${step.id}" ${beatLabel} has an empty recap.`,
        errors
      );
    }
    requireText(beat.activeTarget, `Lesson "${lessonId}" step "${step.id}" ${beatLabel} is missing an active target.`, errors);
    if (beat.visibleTargets.length === 0) {
      errors.push(`Lesson "${lessonId}" step "${step.id}" ${beatLabel} must reveal at least one board target.`);
    }
    if (!beat.visibleTargets.includes(beat.activeTarget) && beat.activeTarget !== "summary") {
      errors.push(`Lesson "${lessonId}" step "${step.id}" ${beatLabel} active target must be visible.`);
    }
    if (beat.teacherMark !== undefined) {
      requireText(beat.teacherMark, `Lesson "${lessonId}" step "${step.id}" ${beatLabel} has an empty teacher mark.`, errors);
    }
  });
}

function validateVisualContent(lessonId: string, step: LessonStep, errors: string[]) {
  switch (step.visualType) {
    case "formula_focus":
      requireText(step.visualContent.focusLabel, `Lesson "${lessonId}" step "${step.id}" is missing a formula focus label.`, errors);
      requireText(step.visualContent.formula, `Lesson "${lessonId}" step "${step.id}" is missing a formula.`, errors);
      requireText(step.visualContent.callout, `Lesson "${lessonId}" step "${step.id}" is missing a board callout.`, errors);
      return;
    case "part_breakdown":
      requireText(step.visualContent.callout, `Lesson "${lessonId}" step "${step.id}" is missing a board callout.`, errors);
      if (step.visualContent.parts.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" must include part breakdown items.`);
      }
      step.visualContent.parts.forEach((part, index) => {
        const partLabel = `part ${index + 1}`;
        requireText(part.label, `Lesson "${lessonId}" step "${step.id}" ${partLabel} is missing a label.`, errors);
        requireText(part.value, `Lesson "${lessonId}" step "${step.id}" ${partLabel} is missing a value.`, errors);
        requireText(part.note, `Lesson "${lessonId}" step "${step.id}" ${partLabel} is missing a note.`, errors);
      });
      return;
    case "exponent_calculation":
      requireText(step.visualContent.result, `Lesson "${lessonId}" step "${step.id}" is missing a calculation result.`, errors);
      requireText(step.visualContent.callout, `Lesson "${lessonId}" step "${step.id}" is missing a board callout.`, errors);
      if (step.visualContent.lines.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" must include calculation lines.`);
      }
      step.visualContent.lines.forEach((line, index) => {
        const lineLabel = `calculation line ${index + 1}`;
        requireText(line.label, `Lesson "${lessonId}" step "${step.id}" ${lineLabel} is missing a label.`, errors);
        requireText(line.expression, `Lesson "${lessonId}" step "${step.id}" ${lineLabel} is missing an expression.`, errors);
      });
      return;
    case "growth_comparison":
      requireText(step.visualContent.left.label, `Lesson "${lessonId}" step "${step.id}" left comparison is missing a label.`, errors);
      requireText(step.visualContent.left.expression, `Lesson "${lessonId}" step "${step.id}" left comparison is missing an expression.`, errors);
      requireText(step.visualContent.left.note, `Lesson "${lessonId}" step "${step.id}" left comparison is missing a note.`, errors);
      requireText(step.visualContent.right.label, `Lesson "${lessonId}" step "${step.id}" right comparison is missing a label.`, errors);
      requireText(step.visualContent.right.expression, `Lesson "${lessonId}" step "${step.id}" right comparison is missing an expression.`, errors);
      requireText(step.visualContent.right.note, `Lesson "${lessonId}" step "${step.id}" right comparison is missing a note.`, errors);
      requireText(step.visualContent.right.highlightedFactor, `Lesson "${lessonId}" step "${step.id}" right comparison is missing a highlighted factor.`, errors);
      requireText(step.visualContent.callout, `Lesson "${lessonId}" step "${step.id}" is missing a board callout.`, errors);
      return;
    case "growth_ranking":
      requireText(step.visualContent.callout, `Lesson "${lessonId}" step "${step.id}" is missing a board callout.`, errors);
      if (step.visualContent.items.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" must include growth ranking items.`);
      }
      step.visualContent.items.forEach((item, index) => {
        const itemLabel = `growth ranking item ${index + 1}`;
        requireText(item.label, `Lesson "${lessonId}" step "${step.id}" ${itemLabel} is missing a label.`, errors);
        requireText(item.expression, `Lesson "${lessonId}" step "${step.id}" ${itemLabel} is missing an expression.`, errors);
        requireText(item.note, `Lesson "${lessonId}" step "${step.id}" ${itemLabel} is missing a note.`, errors);
        if (item.emphasis !== undefined) {
          requireText(item.emphasis, `Lesson "${lessonId}" step "${step.id}" ${itemLabel} has an empty emphasis.`, errors);
        }
      });
      if (step.visualContent.comparisonRows && step.visualContent.comparisonRows.length === 0) {
        errors.push(`Lesson "${lessonId}" step "${step.id}" has an empty comparison table.`);
      }
      step.visualContent.comparisonRows?.forEach((row, index) => {
        const rowLabel = `comparison row ${index + 1}`;
        requireText(row.n, `Lesson "${lessonId}" step "${step.id}" ${rowLabel} is missing n.`, errors);
        requireText(row.first, `Lesson "${lessonId}" step "${step.id}" ${rowLabel} is missing the first value.`, errors);
        requireText(row.second, `Lesson "${lessonId}" step "${step.id}" ${rowLabel} is missing the second value.`, errors);
        requireText(row.third, `Lesson "${lessonId}" step "${step.id}" ${rowLabel} is missing the third value.`, errors);
      });
      return;
    case "conclusion":
      requireText(step.visualContent.finalBound, `Lesson "${lessonId}" step "${step.id}" is missing a final bound.`, errors);
      requireText(step.visualContent.caseLabel, `Lesson "${lessonId}" step "${step.id}" is missing a case label.`, errors);
      requireText(step.visualContent.reason, `Lesson "${lessonId}" step "${step.id}" is missing a conclusion reason.`, errors);
      requireText(step.visualContent.callout, `Lesson "${lessonId}" step "${step.id}" is missing a board callout.`, errors);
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
  if (question.transferCheck) {
    requireText(
      question.transferCheck.prompt,
      `Lesson "${lesson.id}" transfer check is missing a prompt.`,
      errors
    );
    requireText(
      question.transferCheck.answer,
      `Lesson "${lesson.id}" transfer check is missing an answer.`,
      errors
    );
    requireText(
      question.transferCheck.feedback,
      `Lesson "${lesson.id}" transfer check is missing feedback.`,
      errors
    );
    if (question.transferCheck.revealLabel !== undefined) {
      requireText(
        question.transferCheck.revealLabel,
        `Lesson "${lesson.id}" transfer check has an empty reveal label.`,
        errors
      );
    }
  }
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

function requireText(value: string, message: string, errors: string[]) {
  if (!value.trim()) {
    errors.push(message);
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled lesson step: ${JSON.stringify(value)}`);
}
