import type { LessonStep } from "../types/lesson";

interface WhiteboardProps {
  step: LessonStep;
  problem: string;
}

export function Whiteboard({ step, problem }: WhiteboardProps) {
  return (
    <section className="whiteboard" aria-label="Lesson whiteboard">
      <div className="whiteboard-topline">
        <span>Problem</span>
        <code>{problem}</code>
      </div>
      <div className="whiteboard-canvas">{renderVisual(step)}</div>
      {step.visualContent.annotation ? (
        <p className="board-note">{step.visualContent.annotation}</p>
      ) : null}
    </section>
  );
}

function renderVisual(step: LessonStep) {
  const content = step.visualContent;

  if (step.visualType === "part_breakdown") {
    return (
      <div className="parts-grid">
        {content.parts?.map((part) => (
          <div className="part-box" key={part.label}>
            <span>{part.label}</span>
            <strong>{part.value}</strong>
            <p>{part.note}</p>
          </div>
        ))}
      </div>
    );
  }

  if (step.visualType === "growth_comparison") {
    return (
      <div className="comparison-board">
        {content.comparison?.map((item, index) => (
          <div className="comparison-item" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.expression}</strong>
            <p>{item.emphasis}</p>
            {index === 0 ? <div className="arrow" aria-hidden="true">→</div> : null}
          </div>
        ))}
      </div>
    );
  }

  if (step.visualType === "conclusion") {
    return (
      <div className="conclusion-board">
        <span>Final bound</span>
        <strong>{content.formula}</strong>
        <p>{content.result}</p>
      </div>
    );
  }

  return (
    <div className="formula-board">
      <span>{step.visualType === "exponent_calculation" ? "Calculation" : "Focus"}</span>
      <strong>{content.formula}</strong>
      {content.result ? <p>{content.result}</p> : null}
    </div>
  );
}
