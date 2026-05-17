import type { CheckQuestion } from "../types/lesson";

interface CheckQuestionCardProps {
  question: CheckQuestion;
}

export function CheckQuestionCard({ question }: CheckQuestionCardProps) {
  return (
    <section className="panel check-card">
      <p className="panel-label">Understanding check</p>
      <h2>{question.prompt}</h2>
      <div className="choice-list">
        {question.choices.map((choice) => (
          <button
            className={choice === question.answer ? "choice correct-choice" : "choice"}
            type="button"
            key={choice}
            aria-label={choice === question.answer ? `${choice}, correct answer` : choice}
          >
            {choice}
          </button>
        ))}
      </div>
      <p className="answer-note">{question.explanation}</p>
    </section>
  );
}
