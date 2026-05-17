interface StepControlsProps {
  canGoBack: boolean;
  canGoNext: boolean;
  onBack: () => void;
  onNext: () => void;
}

export function StepControls({ canGoBack, canGoNext, onBack, onNext }: StepControlsProps) {
  return (
    <nav className="step-controls" aria-label="Lesson step controls">
      <button type="button" onClick={onBack} disabled={!canGoBack}>
        Back
      </button>
      <button type="button" onClick={onNext} disabled={!canGoNext}>
        {canGoNext ? "Next step" : "Lesson complete"}
      </button>
    </nav>
  );
}
