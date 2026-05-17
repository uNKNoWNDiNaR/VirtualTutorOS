export type VisualType =
  | "formula_focus"
  | "part_breakdown"
  | "exponent_calculation"
  | "growth_comparison"
  | "conclusion";

export interface LessonVisualContent {
  formula?: string;
  parts?: Array<{
    label: string;
    value: string;
    note: string;
  }>;
  comparison?: Array<{
    label: string;
    expression: string;
    emphasis: string;
  }>;
  result?: string;
  annotation?: string;
}

export interface LessonStep {
  id: string;
  title: string;
  tutorExplanation: string;
  visualType: VisualType;
  visualContent: LessonVisualContent;
  keyTakeaway: string;
}

export interface ExamTrick {
  title: string;
  body: string;
}

export interface CheckQuestion {
  prompt: string;
  choices: string[];
  answer: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  topic: string;
  problem: string;
  difficulty: "intro" | "medium" | "hard";
  estimatedTime: string;
  steps: LessonStep[];
  examTrick: ExamTrick;
  checkQuestion: CheckQuestion;
}
