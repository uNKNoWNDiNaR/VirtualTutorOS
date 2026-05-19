import { useMemo, useState } from "react";
import { LessonShell } from "./components/LessonShell";
import { lessons } from "./data/lessons";
import type { WorkspaceMode } from "./types/workspace";

export default function App() {
  const [selectedLessonId, setSelectedLessonId] = useState(lessons[0].id);
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>("lesson");
  const selectedLesson = useMemo(
    () => lessons.find((lesson) => lesson.id === selectedLessonId) ?? lessons[0],
    [selectedLessonId]
  );

  return (
    <LessonShell
      key={selectedLesson.id}
      lesson={selectedLesson}
      lessons={lessons}
      selectedLessonId={selectedLessonId}
      onSelectLesson={setSelectedLessonId}
      workspaceMode={workspaceMode}
      onWorkspaceModeChange={setWorkspaceMode}
    />
  );
}
