import { useEffect, useMemo, useState } from "react";
import type { Lesson } from "../types/lesson";
import { CheckQuestionCard } from "./CheckQuestionCard";
import { ExamTrickCard } from "./ExamTrickCard";
import { LessonSelector } from "./LessonSelector";
import { StepControls } from "./StepControls";
import { TutorPanel } from "./TutorPanel";
import { Whiteboard } from "./Whiteboard";

interface LessonShellProps {
  lesson: Lesson;
  lessons: readonly Lesson[];
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
}

export function LessonShell({ lesson, lessons, selectedLessonId, onSelectLesson }: LessonShellProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const clampedStepIndex = Math.min(currentStepIndex, lesson.steps.length - 1);
  const currentStep = lesson.steps[clampedStepIndex];
  const isFirstStep = clampedStepIndex === 0;
  const isLastStep = clampedStepIndex === lesson.steps.length - 1;

  useEffect(() => {
    setCurrentStepIndex(0);
  }, [lesson.id]);

  const progressLabel = useMemo(
    () => `Step ${clampedStepIndex + 1} of ${lesson.steps.length}`,
    [clampedStepIndex, lesson.steps.length]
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
        <LessonSelector
          lessons={lessons}
          selectedLessonId={selectedLessonId}
          onSelectLesson={onSelectLesson}
        />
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
          {isLastStep ? (
            <CheckQuestionCard question={lesson.checkQuestion} key={`${lesson.id}-check`} />
          ) : (
            <section className="panel check-card check-locked">
              <p className="panel-label">Understanding check</p>
              <h2>Unlocks after the final explanation.</h2>
              <p>Finish the whiteboard steps first, then test the key idea without seeing the destination early.</p>
            </section>
          )}
        </aside>
      </section>
    </main>
  );
}
