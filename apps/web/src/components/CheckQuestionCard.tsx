import { useState } from "react";
import type { CheckQuestion } from "../types/lesson";
import { MathExpression } from "./MathExpression";

interface CheckQuestionCardProps {
  question: CheckQuestion;
}

export function CheckQuestionCard({ question }: CheckQuestionCardProps) {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isTransferVisible, setIsTransferVisible] = useState(false);
  const selectedChoice = question.choices.find((choice) => choice.id === selectedChoiceId);
  const isCorrect = selectedChoiceId === question.correctChoiceId;

  return (
    <section className={selectedChoice ? "panel check-card check-card-answered" : "panel check-card"}>
      <p className="panel-label">Final understanding check</p>
      <h2>{question.prompt}</h2>
      <div className="choice-list">
        {question.choices.map((choice) => (
          <button
            aria-pressed={choice.id === selectedChoiceId}
            aria-label={choice.text}
            className={getChoiceClassName(choice.id, selectedChoiceId, question.correctChoiceId)}
            type="button"
            key={choice.id}
            onClick={() => {
              setSelectedChoiceId(choice.id);
              setIsTransferVisible(false);
            }}
          >
            <MathExpression value={choice.text} />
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
          {!isCorrect ? (
            <button className="retry-button" type="button" onClick={() => setSelectedChoiceId(null)}>
              Try again
            </button>
          ) : null}
        </div>
      ) : null}
      {isCorrect && question.transferCheck ? (
        <div className="transfer-check" aria-label="Transfer check">
          <p className="panel-label">Try the nearby case</p>
          <h3>{question.transferCheck.prompt}</h3>
          {isTransferVisible ? (
            <div className="answer-note transfer-feedback" role="status">
              <strong>
                <MathExpression value={question.transferCheck.answer} />
              </strong>
              <p>{question.transferCheck.feedback}</p>
            </div>
          ) : (
            <button className="transfer-button" type="button" onClick={() => setIsTransferVisible(true)}>
              {question.transferCheck.revealLabel ?? "Show the teacher check"}
            </button>
          )}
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
