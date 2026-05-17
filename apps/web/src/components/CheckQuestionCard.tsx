import { useState } from "react";
import type { CheckQuestion } from "../types/lesson";

interface CheckQuestionCardProps {
  question: CheckQuestion;
}

export function CheckQuestionCard({ question }: CheckQuestionCardProps) {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const selectedChoice = question.choices.find((choice) => choice.id === selectedChoiceId);
  const isCorrect = selectedChoiceId === question.correctChoiceId;

  return (
    <section className="panel check-card">
      <p className="panel-label">Understanding check</p>
      <h2>{question.prompt}</h2>
      <div className="choice-list">
        {question.choices.map((choice) => (
          <button
            aria-pressed={choice.id === selectedChoiceId}
            className={getChoiceClassName(choice.id, selectedChoiceId, question.correctChoiceId)}
            type="button"
            key={choice.id}
            onClick={() => setSelectedChoiceId(choice.id)}
          >
            {choice.text}
          </button>
        ))}
      </div>
      {selectedChoice ? (
        <div
          className={isCorrect ? "answer-note correct-feedback" : "answer-note incorrect-feedback"}
          role="status"
        >
          <strong>{isCorrect ? "Correct." : "Not quite."}</strong>
          <p>{selectedChoice.feedback}</p>
        </div>
      ) : null}
    </section>
  );
}

function getChoiceClassName(choiceId: string, selectedChoiceId: string | null, correctChoiceId: string) {
  if (choiceId !== selectedChoiceId) {
    return "choice";
  }

  return choiceId === correctChoiceId ? "choice selected-choice correct-choice" : "choice selected-choice incorrect-choice";
}
