import type { Lesson } from "../types/lesson";

interface LessonSelectorProps {
  lessons: readonly Lesson[];
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
}

export function LessonSelector({ lessons, selectedLessonId, onSelectLesson }: LessonSelectorProps) {
  const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId) ?? lessons[0];

  return (
    <label className="lesson-selector">
      <span>Choose lesson</span>
      <select value={selectedLessonId} onChange={(event) => onSelectLesson(event.target.value)}>
        {lessons.map((lesson) => (
          <option value={lesson.id} key={lesson.id}>
            {lesson.topic}
          </option>
        ))}
      </select>
      <small>
        {selectedLesson.problem} · {selectedLesson.difficulty} · {selectedLesson.estimatedTime}
      </small>
    </label>
  );
}
