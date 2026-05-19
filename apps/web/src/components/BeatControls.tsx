import type { LessonBeat } from "../types/lesson";

interface BeatControlsProps {
  currentBeatIndex: number;
  beats: readonly LessonBeat[];
  flowStatus: "auto" | "paused" | "complete";
  onPrevious: () => void;
  onNext: () => void;
  onReplay: () => void;
}

export function BeatControls({
  currentBeatIndex,
  beats,
  flowStatus,
  onPrevious,
  onNext,
  onReplay
}: BeatControlsProps) {
  const totalBeats = beats.length;
  const isFirstBeat = currentBeatIndex === 0;
  const isLastBeat = currentBeatIndex === totalBeats - 1;

  return (
    <nav className="beat-controls" aria-label="Whiteboard beat controls">
      <div className="beat-action-group">
        <button type="button" onClick={onPrevious} disabled={isFirstBeat} aria-label="Previous beat">
          &lt;
        </button>
        <button type="button" onClick={onNext} disabled={isLastBeat} aria-label="Next beat">
          &gt;
        </button>
      </div>
      <button className="replay-button" type="button" onClick={onReplay}>
        Replay
      </button>
      <span className={flowStatus === "auto" ? "beat-flow-status" : "beat-flow-status paused-flow"}>
        {getFlowStatusLabel(flowStatus)}
      </span>
    </nav>
  );
}

function getFlowStatusLabel(flowStatus: BeatControlsProps["flowStatus"]) {
  if (flowStatus === "auto") {
    return "Auto flow";
  }

  if (flowStatus === "complete") {
    return "Complete";
  }

  return "Paused";
}
