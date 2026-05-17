import { LessonShell } from "./components/LessonShell";
import { masterTheoremLesson } from "./data/masterTheoremLesson";

export default function App() {
  return <LessonShell lesson={masterTheoremLesson} />;
}
