import type { ExamTrick } from "../types/lesson";

interface ExamTrickCardProps {
  trick: ExamTrick;
}

export function ExamTrickCard({ trick }: ExamTrickCardProps) {
  return (
    <section className="panel exam-trick">
      <p className="panel-label">Exam memory hook</p>
      <h2>{trick.title}</h2>
      <p>{trick.body}</p>
    </section>
  );
}
