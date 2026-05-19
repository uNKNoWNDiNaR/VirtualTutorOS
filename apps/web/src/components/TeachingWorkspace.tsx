import { useMemo, useState } from "react";
import type { Beat, BoardAction, TeachingSession, UnderstandingCheck } from "../types/teachingSession";
import { MathExpression } from "./MathExpression";

interface TeachingWorkspaceProps {
  session: TeachingSession;
  onBackToAsk: () => void;
}

interface BoardItem {
  id: string;
  content: string;
  role: "equation" | "label" | "result";
  state: "normal" | "highlight" | "quiet";
  groupLabel?: string;
}

interface BoardArrow {
  from: string;
  to: string;
  label?: string;
}

function buildBoardState(session: TeachingSession, stageIndex: number, beatIndex: number) {
  const items = new Map<string, BoardItem>();
  const order: string[] = [];
  const arrows: BoardArrow[] = [];
  const visibleBeats = session.stages.flatMap((stage, currentStageIndex) => {
    if (currentStageIndex > stageIndex) {
      return [];
    }

    const finalBeatIndex = currentStageIndex === stageIndex ? beatIndex : stage.beats.length - 1;
    return stage.beats.slice(0, finalBeatIndex + 1);
  });

  for (const beat of visibleBeats) {
    for (const action of beat.boardActions) {
      switch (action.type) {
        case "write": {
          if (!items.has(action.id)) {
            order.push(action.id);
          }

          items.set(action.id, {
            id: action.id,
            content: action.content,
            role: action.role ?? "equation",
            state: "normal",
            groupLabel: items.get(action.id)?.groupLabel
          });
          break;
        }
        case "highlight": {
          const item = items.get(action.targetId);
          if (item) {
            items.set(action.targetId, { ...item, state: "highlight" });
          }
          break;
        }
        case "quiet": {
          const item = items.get(action.targetId);
          if (item) {
            items.set(action.targetId, { ...item, state: "quiet" });
          }
          break;
        }
        case "hide": {
          items.delete(action.targetId);
          break;
        }
        case "group": {
          for (const id of action.ids) {
            const item = items.get(id);
            if (item) {
              items.set(id, { ...item, groupLabel: action.label });
            }
          }
          break;
        }
        case "arrow":
          arrows.push({ from: action.from, to: action.to, label: action.label });
          break;
        default:
          assertNever(action);
      }
    }
  }

  return {
    items: order.flatMap((id) => {
      const item = items.get(id);
      return item ? [item] : [];
    }),
    arrows: arrows.filter((arrow) => items.has(arrow.from) && items.has(arrow.to))
  };
}

// Transcript is current-position-derived in Slice 1. Persistent seen-history is delayed.
function getVisibleTranscript(session: TeachingSession, stageIndex: number, beatIndex: number) {
  return session.stages.flatMap((stage, currentStageIndex) => {
    if (currentStageIndex > stageIndex) {
      return [];
    }

    const finalBeatIndex = currentStageIndex === stageIndex ? beatIndex : stage.beats.length - 1;
    return stage.beats.slice(0, finalBeatIndex + 1).map((beat) => beat.transcriptLine);
  });
}

export function TeachingWorkspace({ session, onBackToAsk }: TeachingWorkspaceProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [beatIndex, setBeatIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const currentStage = session.stages[stageIndex];
  const currentBeat = currentStage.beats[beatIndex];
  const isFirstStage = stageIndex === 0;
  const isLastStage = stageIndex === session.stages.length - 1;
  const isFirstBeat = beatIndex === 0;
  const isLastBeat = beatIndex === currentStage.beats.length - 1;
  const isCheckUnlocked = isLastStage && isLastBeat;
  const boardState = useMemo(
    () => buildBoardState(session, stageIndex, beatIndex),
    [session, stageIndex, beatIndex]
  );
  const transcriptLines = useMemo(
    () => getVisibleTranscript(session, stageIndex, beatIndex),
    [session, stageIndex, beatIndex]
  );

  function goToStage(nextStageIndex: number) {
    setStageIndex(nextStageIndex);
    setBeatIndex(0);
    setSelectedChoiceId(null);
  }

  function goToPreviousStage() {
    goToStage(Math.max(0, stageIndex - 1));
  }

  function goToNextStage() {
    goToStage(Math.min(session.stages.length - 1, stageIndex + 1));
  }

  return (
    <main className="slice-app workspace-screen">
      <header className="slice-header">
        <div>
          <p className="slice-kicker">VisualTutorOS</p>
          <h1>{session.title}</h1>
        </div>
        <button className="quiet-button" type="button" onClick={onBackToAsk}>
          Ask page
        </button>
      </header>

      <section className="workspace-grid">
        <div className="workspace-main">
          <Blackboard
            session={session}
            stageTitle={currentStage.title}
            beatLabel={`Beat ${beatIndex + 1} of ${currentStage.beats.length}`}
            boardItems={boardState.items}
            arrows={boardState.arrows}
          />

          <p className="tutor-caption">
            <span>Tutor caption</span>
            {currentBeat.tutorCaption}
          </p>

          <nav className="slice-controls" aria-label="Beat navigation">
            <button
              type="button"
              onClick={() => setBeatIndex((index) => Math.max(0, index - 1))}
              disabled={isFirstBeat}
            >
              Previous beat
            </button>
            <span>{`Stage ${stageIndex + 1} of ${session.stages.length} - Beat ${beatIndex + 1} of ${currentStage.beats.length}`}</span>
            <button
              type="button"
              onClick={() => setBeatIndex((index) => Math.min(currentStage.beats.length - 1, index + 1))}
              disabled={isLastBeat}
            >
              Next beat
            </button>
          </nav>

          <nav className="stage-controls" aria-label="Stage navigation">
            <button type="button" onClick={goToPreviousStage} disabled={isFirstStage}>
              Previous stage
            </button>
            {session.stages.map((stage, index) => (
              <button
                className={index === stageIndex ? "active-stage" : undefined}
                type="button"
                key={stage.id}
                onClick={() => goToStage(index)}
                aria-pressed={index === stageIndex}
              >
                {index + 1}
              </button>
            ))}
            <button type="button" onClick={goToNextStage} disabled={isLastStage}>
              Next stage
            </button>
          </nav>
        </div>

        <aside className="workspace-side" aria-label="Session support">
          <section className="side-section" aria-label="Current stage">
            <span>Current stage</span>
            <strong>{currentStage.title}</strong>
            <p>{currentBeat.sidebarKeyIdea ?? currentStage.keyIdea}</p>
          </section>

          <TranscriptPanel lines={transcriptLines} />

          <section className="side-section passive-follow-up" aria-label="Follow-up input">
            <span>Follow-up</span>
            <input value="Follow-up questions are coming later." disabled readOnly />
          </section>

          <UnderstandingCheckPanel
            check={session.understandingCheck}
            unlocked={isCheckUnlocked}
            selectedChoiceId={selectedChoiceId}
            onSelectChoice={setSelectedChoiceId}
          />
        </aside>
      </section>
    </main>
  );
}

interface BlackboardProps {
  session: TeachingSession;
  stageTitle: string;
  beatLabel: string;
  boardItems: BoardItem[];
  arrows: BoardArrow[];
}

function Blackboard({ session, stageTitle, beatLabel, boardItems, arrows }: BlackboardProps) {
  return (
    <section className="slice-blackboard" aria-label="Blackboard">
      <div className="blackboard-top">
        <span>{stageTitle}</span>
        <span>{beatLabel}</span>
      </div>
      <div className="blackboard-problem">
        <span>Problem</span>
        <MathExpression value={session.problem} />
      </div>
      <div className="blackboard-lines">
        {boardItems.map((item) => (
          <div className={`board-line ${item.state} ${item.role}`} key={item.id} data-board-id={item.id}>
            {item.groupLabel ? <span className="board-label">{item.groupLabel}</span> : null}
            <strong>
              <MathExpression value={item.content} />
            </strong>
          </div>
        ))}
        {arrows.map((arrow) => (
          <div className="board-arrow" key={`${arrow.from}-${arrow.to}-${arrow.label ?? "arrow"}`}>
            {arrow.label ? <span>{arrow.label}</span> : null}
            <span aria-hidden="true">{"->"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function TranscriptPanel({ lines }: { lines: Array<{ id: string; text: string }> }) {
  return (
    <section className="side-section transcript-panel" aria-label="Transcript">
      <span>Transcript</span>
      <ol>
        {lines.map((line) => (
          <li key={line.id}>{line.text}</li>
        ))}
      </ol>
    </section>
  );
}

interface UnderstandingCheckPanelProps {
  check: UnderstandingCheck;
  unlocked: boolean;
  selectedChoiceId: string | null;
  onSelectChoice: (choiceId: string) => void;
}

function UnderstandingCheckPanel({
  check,
  unlocked,
  selectedChoiceId,
  onSelectChoice
}: UnderstandingCheckPanelProps) {
  if (!unlocked) {
    return (
      <section className="side-section locked-check" aria-label="Understanding check locked">
        <span>Final check</span>
        <p>Unlocks after the final explanatory beat.</p>
      </section>
    );
  }

  const selectedChoice = check.choices.find((choice) => choice.id === selectedChoiceId);
  const isCorrect = selectedChoice?.id === check.correctChoiceId;

  return (
    <section className="side-section understanding-check" aria-label="Understanding check">
      <span>Final understanding check</span>
      <h2>{check.prompt}</h2>
      <div className="slice-choice-list">
        {check.choices.map((choice) => {
          const selected = selectedChoiceId === choice.id;
          const choiceClass = selected
            ? choice.id === check.correctChoiceId
              ? "slice-choice correct"
              : "slice-choice incorrect"
            : "slice-choice";

          return (
            <button
              className={choiceClass}
              type="button"
              key={choice.id}
              onClick={() => onSelectChoice(choice.id)}
              aria-pressed={selected}
            >
              <span>{choice.id}.</span> <MathExpression value={choice.text} />
            </button>
          );
        })}
      </div>
      {selectedChoice ? (
        <p className={isCorrect ? "slice-feedback correct" : "slice-feedback incorrect"} role="status">
          <strong>{isCorrect ? "Correct." : "Not quite."}</strong> {selectedChoice.feedback}
        </p>
      ) : null}
    </section>
  );
}

function assertNever(value: never): never {
  throw new Error(`Unhandled board action: ${JSON.stringify(value)}`);
}
