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
      <p className="board-note">{step.visualContent.callout}</p>
    </section>
  );
}

function renderVisual(step: LessonStep) {
  switch (step.visualType) {
    case "formula_focus":
      return (
        <div className="formula-board">
          <span>{step.visualContent.focusLabel}</span>
          <strong>{step.visualContent.formula}</strong>
          <p>T(n) = aT(n/b) + f(n)</p>
        </div>
      );
    case "part_breakdown":
      return (
        <div className="parts-grid">
          {step.visualContent.parts.map((part) => (
            <div className="part-box" key={part.label}>
              <span>{part.label}</span>
              <strong>{part.value}</strong>
              <p>{part.note}</p>
            </div>
          ))}
        </div>
      );
    case "exponent_calculation":
      return (
        <div className="calculation-board">
          {step.visualContent.lines.map((line, index) => (
            <div
              className={index === step.visualContent.lines.length - 1 ? "calc-line final" : "calc-line"}
              key={line.label}
            >
              <span>{line.label}</span>
              <strong>{line.expression}</strong>
            </div>
          ))}
          <p>{step.visualContent.result}</p>
        </div>
      );
    case "growth_comparison":
      return (
        <div className="comparison-board">
          <div className="comparison-item">
            <span>{step.visualContent.left.label}</span>
            <strong>{step.visualContent.left.expression}</strong>
            <p>{step.visualContent.left.note}</p>
            <div className="arrow" aria-hidden="true">
              →
            </div>
          </div>
          <div className="comparison-item emphasized">
            <span>{step.visualContent.right.label}</span>
            <strong>{step.visualContent.right.expression}</strong>
            <p>{step.visualContent.right.note}</p>
            <mark>{step.visualContent.right.highlightedFactor}</mark>
          </div>
        </div>
      );
    case "conclusion":
      return (
        <div className="conclusion-board">
          <span>{step.visualContent.caseLabel}</span>
          <strong>{step.visualContent.finalBound}</strong>
          <p>{step.visualContent.reason}</p>
        </div>
      );
    default:
      return assertNever(step);
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled whiteboard step: ${JSON.stringify(value)}`);
}
