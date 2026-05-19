import { useState } from "react";
import type { LessonFollowUp } from "../types/lesson";

interface FollowUpPanelProps {
  followUps: readonly LessonFollowUp[];
}

export function FollowUpPanel({ followUps }: FollowUpPanelProps) {
  const [selectedFollowUpId, setSelectedFollowUpId] = useState(followUps[0]?.id ?? "");
  const selectedFollowUp =
    followUps.find((followUp) => followUp.id === selectedFollowUpId) ?? followUps[0];

  if (!selectedFollowUp) {
    return null;
  }

  return (
    <section className="console-section follow-up-panel" aria-label="Ask a follow-up">
      <span>Ask a follow-up</span>
      <div className="follow-up-chips" role="list" aria-label="Suggested follow-up questions">
        {followUps.map((followUp) => (
          <button
            aria-pressed={followUp.id === selectedFollowUp.id}
            className={followUp.id === selectedFollowUp.id ? "follow-up-chip active-follow-up-chip" : "follow-up-chip"}
            type="button"
            key={followUp.id}
            onClick={() => setSelectedFollowUpId(followUp.id)}
          >
            {followUp.question}
          </button>
        ))}
      </div>
      <div className="follow-up-answer">
        <strong>{selectedFollowUp.answer}</strong>
        {selectedFollowUp.boardHint ? <p>{selectedFollowUp.boardHint}</p> : null}
      </div>
    </section>
  );
}
