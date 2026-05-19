import type { Lesson } from "../types/lesson";
import { designPrinciples, prototypeProblem, tutorWorkspaceFlow } from "../data/designSystem";
import { MathExpression } from "./MathExpression";

interface PrototypeOverviewProps {
  lesson: Lesson;
  onStartLesson: () => void;
  onOpenKit: () => void;
}

export function PrototypeOverview({ lesson, onStartLesson, onOpenKit }: PrototypeOverviewProps) {
  return (
    <section className="prototype-overview" aria-label="Clickable prototype overview">
      <div className="prototype-board">
        <div className="prototype-board-header">
          <span>VisualTutorOS</span>
          <strong>Blackboard tutor workspace</strong>
        </div>
        <div className="prototype-chalk-layout">
          <div className="prototype-equation">
            <span>Today</span>
            <strong>
              <MathExpression value={lesson.problem} />
            </strong>
          </div>
          <div className="prototype-strokes" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p>Voice leads the lesson while the board writes, highlights, and checks each idea.</p>
        </div>
      </div>

      <aside className="prototype-rail" aria-label="Prototype controls">
        <div>
          <p className="panel-label">Clickable path</p>
          <h1>Expert teacher, not a text answer.</h1>
          <p>
            Start in the lesson workspace, step through board beats, then inspect the UI kit that governs the product surface.
          </p>
        </div>
        <div className="prototype-actions">
          <div className="prototype-prompt" aria-label="Prototype problem prompt">
            <label htmlFor="prototype-problem">{prototypeProblem.label}</label>
            <textarea id="prototype-problem" readOnly value={prototypeProblem.value} />
            <p>{prototypeProblem.helper}</p>
            <button className="primary-action" type="button" onClick={onStartLesson}>
              Start guided lesson
            </button>
          </div>
          <button className="secondary-action" type="button" onClick={onOpenKit}>
            View UI kit
          </button>
        </div>
        <div className="flow-list">
          {tutorWorkspaceFlow.map((item, index) => (
            <div className="flow-item" key={item.title}>
              <span>{index + 1}</span>
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </aside>

      <div className="principle-strip" aria-label="Design principles">
        {designPrinciples.map((principle) => (
          <p key={principle}>{principle}</p>
        ))}
      </div>
    </section>
  );
}
