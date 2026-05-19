import { useEffect, useMemo, useState } from "react";
import type { Lesson } from "../types/lesson";
import type { WorkspaceMode } from "../types/workspace";
import { BeatControls } from "./BeatControls";
import { DesignSystemKit } from "./DesignSystemKit";
import { PrototypeOverview } from "./PrototypeOverview";
import { LessonSelector } from "./LessonSelector";
import { MathExpression } from "./MathExpression";
import { StepControls } from "./StepControls";
import { TeacherConsole } from "./TeacherConsole";
import { Whiteboard } from "./Whiteboard";
import { WorkspaceModeTabs } from "./WorkspaceModeTabs";

const BEAT_AUTO_ADVANCE_DELAY_MS = 3600;

interface LessonShellProps {
  lesson: Lesson;
  lessons: readonly Lesson[];
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  workspaceMode: WorkspaceMode;
  onWorkspaceModeChange: (mode: WorkspaceMode) => void;
}

export function LessonShell({
  lesson,
  lessons,
  selectedLessonId,
  onSelectLesson,
  workspaceMode,
  onWorkspaceModeChange
}: LessonShellProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentBeatIndex, setCurrentBeatIndex] = useState(0);
  const [isBeatFlowPaused, setIsBeatFlowPaused] = useState(false);
  const clampedStepIndex = Math.min(currentStepIndex, lesson.steps.length - 1);
  const currentStep = lesson.steps[clampedStepIndex];
  const activeBeats = currentStep.beats ?? [];
  const clampedBeatIndex = activeBeats.length > 0 ? Math.min(currentBeatIndex, activeBeats.length - 1) : 0;
  const activeBeat = activeBeats[clampedBeatIndex];
  const isFirstStep = clampedStepIndex === 0;
  const isLastStep = clampedStepIndex === lesson.steps.length - 1;
  const isFinalBeat = activeBeats.length === 0 || clampedBeatIndex === activeBeats.length - 1;

  useEffect(() => {
    setCurrentStepIndex(0);
    setCurrentBeatIndex(0);
    setIsBeatFlowPaused(false);
  }, [lesson.id]);

  useEffect(() => {
    setCurrentBeatIndex(0);
    setIsBeatFlowPaused(false);
  }, [lesson.id, clampedStepIndex]);

  useEffect(() => {
    if (
      workspaceMode !== "lesson" ||
      isBeatFlowPaused ||
      activeBeats.length === 0 ||
      clampedBeatIndex >= activeBeats.length - 1
    ) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setCurrentBeatIndex((index) => Math.min(activeBeats.length - 1, index + 1));
    }, BEAT_AUTO_ADVANCE_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, [activeBeats.length, clampedBeatIndex, isBeatFlowPaused, workspaceMode]);

  const pauseBeatFlow = () => setIsBeatFlowPaused(true);

  const goToPreviousBeat = () => {
    pauseBeatFlow();
    setCurrentBeatIndex((index) => Math.max(0, index - 1));
  };

  const goToNextBeat = () => {
    pauseBeatFlow();
    setCurrentBeatIndex((index) => Math.min(activeBeats.length - 1, index + 1));
  };

  const replayCurrentStep = () => {
    pauseBeatFlow();
    setCurrentBeatIndex(0);
  };

  const progressLabel = useMemo(
    () => `Step ${clampedStepIndex + 1} of ${lesson.steps.length}`,
    [clampedStepIndex, lesson.steps.length]
  );

  return (
    <main className="learning-app">
      <header className="workspace-header" aria-label="Lesson workspace">
        <div className="brand-lockup" aria-label="VisualTutorOS workspace">
          <span className="brand-mark">VT</span>
        </div>

        <div className="lesson-context">
          <LessonSelector
            lessons={lessons}
            selectedLessonId={selectedLessonId}
            onSelectLesson={onSelectLesson}
          />
        </div>

        <div className="header-controls">
          <WorkspaceModeTabs mode={workspaceMode} onChange={onWorkspaceModeChange} />
          <p className="problem-line">
            <MathExpression value={lesson.problem} />
          </p>
        </div>
      </header>

      {workspaceMode === "prototype" ? (
        <PrototypeOverview
          lesson={lesson}
          onStartLesson={() => onWorkspaceModeChange("lesson")}
          onOpenKit={() => onWorkspaceModeChange("ui-kit")}
        />
      ) : null}

      {workspaceMode === "ui-kit" ? <DesignSystemKit /> : null}

      {workspaceMode === "lesson" ? (
        <section className="lesson-workspace">
          <div className="board-column">
            <Whiteboard step={currentStep} problem={lesson.problem} activeBeat={activeBeat} />
            {activeBeats.length > 0 ? (
              <BeatControls
                currentBeatIndex={clampedBeatIndex}
                beats={activeBeats}
                flowStatus={isFinalBeat ? "complete" : isBeatFlowPaused ? "paused" : "auto"}
                onPrevious={goToPreviousBeat}
                onNext={goToNextBeat}
                onReplay={replayCurrentStep}
              />
            ) : null}
            <StepControls
              canGoBack={!isFirstStep}
              canGoNext={!isLastStep}
              onBack={() => {
                setIsBeatFlowPaused(false);
                setCurrentStepIndex((index) => Math.max(0, index - 1));
              }}
              onNext={() => {
                setIsBeatFlowPaused(false);
                setCurrentStepIndex((index) => Math.min(lesson.steps.length - 1, index + 1));
              }}
            />
            {isLastStep ? (
              <p className="completion-note">Lesson complete. Use the check to test the key idea.</p>
            ) : null}
          </div>

          <TeacherConsole
            step={currentStep}
            activeBeat={activeBeat}
            progressLabel={progressLabel}
            examTrick={lesson.examTrick}
            followUps={lesson.followUps}
            checkQuestion={lesson.checkQuestion}
            isFinalStep={isLastStep && isFinalBeat}
            checkKey={`${lesson.id}-check`}
          />
        </section>
      ) : null}
    </main>
  );
}
