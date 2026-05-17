import type { LessonStep } from "../types/lesson";

interface TutorPanelProps {
  step: LessonStep;
}

export function TutorPanel({ step }: TutorPanelProps) {
  return (
    <section className="panel tutor-panel">
      <p className="panel-label">Teacher explanation</p>
      <h2>{step.title}</h2>
      <p>{step.tutorExplanation}</p>
      <div className="takeaway">
        <span>Key idea</span>
        <strong>{step.keyTakeaway}</strong>
      </div>
    </section>
  );
}
