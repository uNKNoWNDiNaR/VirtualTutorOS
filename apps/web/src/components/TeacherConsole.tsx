import type { CheckQuestion, ExamTrick, LessonBeat, LessonFollowUp, LessonStep } from "../types/lesson";
import { CheckQuestionCard } from "./CheckQuestionCard";
import { ExamTrickCard } from "./ExamTrickCard";
import { FollowUpPanel } from "./FollowUpPanel";
import { InlineMathText } from "./MathExpression";
import { VoiceTranscriptPanel } from "./VoiceTranscriptPanel";

interface TeacherConsoleProps {
  step: LessonStep;
  activeBeat?: LessonBeat;
  progressLabel: string;
  examTrick: ExamTrick;
  followUps?: readonly LessonFollowUp[];
  checkQuestion: CheckQuestion;
  isFinalStep: boolean;
  checkKey: string;
}

export function TeacherConsole({
  step,
  activeBeat,
  progressLabel,
  examTrick,
  followUps,
  checkQuestion,
  isFinalStep,
  checkKey
}: TeacherConsoleProps) {
  const keyIdea = activeBeat?.keyIdea ?? step.keyTakeaway;

  return (
    <aside className={isFinalStep ? "teacher-console final-console" : "teacher-console"} aria-label="Tutor guidance">
      <div className="console-step-card" aria-label="Current lesson step">
        <span>{progressLabel}</span>
        <p>{step.title}</p>
      </div>

      <section className="console-section key-idea" aria-label="Key idea">
        <span>Key idea</span>
        <strong>
          <InlineMathText value={keyIdea} />
        </strong>
      </section>

      <VoiceTranscriptPanel step={step} activeBeat={activeBeat} />

      {followUps && followUps.length > 0 ? <FollowUpPanel followUps={followUps} /> : null}

      <ExamTrickCard trick={examTrick} />

      {isFinalStep ? (
        <div className="console-check">
          <CheckQuestionCard question={checkQuestion} key={checkKey} />
        </div>
      ) : null}
    </aside>
  );
}
