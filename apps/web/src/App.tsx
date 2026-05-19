import { useState } from "react";
import { AskPage } from "./components/AskPage";
import { TeachingWorkspace } from "./components/TeachingWorkspace";
import { masterTheoremTeachingSession } from "./data/masterTheoremTeachingSession";

export default function App() {
  const [sessionStarted, setSessionStarted] = useState(false);

  if (!sessionStarted) {
    return <AskPage onStartSample={() => setSessionStarted(true)} />;
  }

  return (
    <TeachingWorkspace
      session={masterTheoremTeachingSession}
      onBackToAsk={() => setSessionStarted(false)}
    />
  );
}
