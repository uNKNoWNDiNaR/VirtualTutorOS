interface BaseLessonStep {
  id: string;
  title: string;
  tutorExplanation: string;
  currentMove: string;
  keyTakeaway: string;
  beats?: [LessonBeat, ...LessonBeat[]];
}

export interface LessonBeat {
  id: string;
  currentMove: string;
  teacherVoice: string;
  keyIdea: string;
  predictionPrompt?: string;
  recap?: string;
  visibleTargets: string[];
  activeTarget: string;
  teacherMark?: string;
}

export interface FormulaFocusStep extends BaseLessonStep {
  visualType: "formula_focus";
  visualContent: {
    focusLabel: string;
    formula: string;
    callout: string;
  };
}

export interface PartBreakdownStep extends BaseLessonStep {
  visualType: "part_breakdown";
  visualContent: {
    parts: Array<{
      label: string;
      value: string;
      note: string;
    }>;
    callout: string;
  };
}

export interface ExponentCalculationStep extends BaseLessonStep {
  visualType: "exponent_calculation";
  visualContent: {
    lines: Array<{
      label: string;
      expression: string;
    }>;
    result: string;
    callout: string;
  };
}

export interface GrowthComparisonStep extends BaseLessonStep {
  visualType: "growth_comparison";
  visualContent: {
    left: {
      label: string;
      expression: string;
      note: string;
    };
    right: {
      label: string;
      expression: string;
      note: string;
      highlightedFactor: string;
    };
    callout: string;
  };
}

export interface GrowthRankingStep extends BaseLessonStep {
  visualType: "growth_ranking";
  visualContent: {
    items: Array<{
      label: string;
      expression: string;
      note: string;
      emphasis?: string;
    }>;
    comparisonRows?: Array<{
      n: string;
      first: string;
      second: string;
      third: string;
    }>;
    callout: string;
  };
}

export interface ConclusionStep extends BaseLessonStep {
  visualType: "conclusion";
  visualContent: {
    finalBound: string;
    caseLabel: string;
    reason: string;
    callout: string;
  };
}

export type LessonStep =
  | FormulaFocusStep
  | PartBreakdownStep
  | ExponentCalculationStep
  | GrowthComparisonStep
  | GrowthRankingStep
  | ConclusionStep;

export interface ExamTrick {
  title: string;
  body: string;
}

export interface LessonFollowUp {
  id: string;
  question: string;
  answer: string;
  boardHint?: string;
}

export interface CheckQuestionChoice {
  id: string;
  text: string;
  feedback: string;
}

export interface CheckQuestion {
  prompt: string;
  choices: CheckQuestionChoice[];
  correctChoiceId: string;
  transferCheck?: {
    prompt: string;
    answer: string;
    feedback: string;
    revealLabel?: string;
  };
}

export interface Lesson {
  id: string;
  topic: string;
  problem: string;
  difficulty: "intro" | "medium" | "hard";
  estimatedTime: string;
  steps: [LessonStep, ...LessonStep[]];
  examTrick: ExamTrick;
  followUps?: [LessonFollowUp, ...LessonFollowUp[]];
  checkQuestion: CheckQuestion;
}
