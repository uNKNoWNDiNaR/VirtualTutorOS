import type { Lesson } from "../types/lesson";

interface LessonSelectorProps {
  lessons: readonly Lesson[];
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
}

export function LessonSelector({ lessons, selectedLessonId, onSelectLesson }: LessonSelectorProps) {
  return (
    <label className="lesson-selector">
      <span className="visually-hidden">Choose lesson</span>
      <div className="selector-shell">
        <select value={selectedLessonId} onChange={(event) => onSelectLesson(event.target.value)}>
          {lessons.map((lesson) => (
            <option value={lesson.id} key={lesson.id}>
              {lesson.topic}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}
