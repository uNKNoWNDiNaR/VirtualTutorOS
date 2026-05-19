import { FormEvent, useState } from "react";
import { CUSTOM_PROBLEM_PLACEHOLDER, SAMPLE_PROBLEM } from "../data/masterTheoremTeachingSession";

interface AskPageProps {
  onStartSample: () => void;
}

function normalizeProblem(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function AskPage({ onStartSample }: AskPageProps) {
  const [problem, setProblem] = useState(SAMPLE_PROBLEM);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (normalizeProblem(problem) === SAMPLE_PROBLEM) {
      setMessage("");
      onStartSample();
      return;
    }

    setMessage(CUSTOM_PROBLEM_PLACEHOLDER);
  }

  return (
    <main className="slice-app ask-screen">
      <section className="ask-panel" aria-labelledby="ask-title">
        <p className="slice-kicker">VisualTutorOS</p>
        <h1 id="ask-title">Ask for a visual lesson</h1>
        <p className="ask-copy">
          Start with the sample Master Theorem problem. Custom planning is intentionally delayed.
        </p>

        <form className="ask-form" onSubmit={handleSubmit}>
          <label htmlFor="problem-input">Problem</label>
          <textarea
            id="problem-input"
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            rows={3}
          />
          <button type="submit">Start Lesson</button>
        </form>

        {message ? (
          <p className="ask-message" role="status">
            {message}
          </p>
        ) : null}
      </section>
    </main>
  );
}
