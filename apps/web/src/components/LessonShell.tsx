import { useMemo, useState } from "react";
import type { Lesson } from "../types/lesson";
import { CheckQuestionCard } from "./CheckQuestionCard";
import { ExamTrickCard } from "./ExamTrickCard";
import { StepControls } from "./StepControls";
import { TutorPanel } from "./TutorPanel";
import { Whiteboard } from "./Whiteboard";

interface LessonShellProps {
  lesson: Lesson;
}

export function LessonShell({ lesson }: LessonShellProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = lesson.steps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === lesson.steps.length - 1;

  const progressLabel = useMemo(
    () => `Step ${currentStepIndex + 1} of ${lesson.steps.length}`,
    [currentStepIndex, lesson.steps.length]
  );

  return (
    <main className="lesson-page">
      <section className="lesson-header" aria-labelledby="lesson-title">
        <div>
          <p className="eyebrow">VisualTutorOS</p>
          <h1 id="lesson-title">{lesson.topic}</h1>
          <p className="problem-line">{lesson.problem}</p>
        </div>
        <div className="lesson-meta" aria-label="Lesson details">
          <span>{lesson.difficulty}</span>
          <span>{lesson.estimatedTime}</span>
        </div>
      </section>

      <section className="lesson-layout">
        <div className="workspace-column">
          <div className="step-status">
            <span>{progressLabel}</span>
            <strong>{currentStep.title}</strong>
          </div>
          <p className="current-move">{currentStep.currentMove}</p>
          <Whiteboard step={currentStep} problem={lesson.problem} />
          <StepControls
            canGoBack={!isFirstStep}
            canGoNext={!isLastStep}
            onBack={() => setCurrentStepIndex((index) => Math.max(0, index - 1))}
            onNext={() =>
              setCurrentStepIndex((index) => Math.min(lesson.steps.length - 1, index + 1))
            }
          />
        </div>

        <aside className="teacher-column" aria-label="Tutor guidance">
          <TutorPanel step={currentStep} />
          <ExamTrickCard trick={lesson.examTrick} />
          <CheckQuestionCard question={lesson.checkQuestion} />
        </aside>
      </section>
    </main>
  );
}
