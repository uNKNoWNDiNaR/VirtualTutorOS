import type { LessonBeat, LessonStep } from "../types/lesson";

interface VoiceTranscriptPanelProps {
  step: LessonStep;
  activeBeat?: LessonBeat;
}

export function VoiceTranscriptPanel({ step, activeBeat }: VoiceTranscriptPanelProps) {
  const transcript = activeBeat?.teacherVoice ?? step.tutorExplanation;
  const move = activeBeat?.currentMove ?? step.currentMove;

  return (
    <section className="console-section voice-transcript" aria-label="Voice and transcript">
      <div className="voice-status-row">
        <span>Voice</span>
        <strong>Teacher is explaining</strong>
      </div>
      <div className="voice-meter" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="transcript-line">{transcript}</p>
      <p className="move-line">{move}</p>
    </section>
  );
}
