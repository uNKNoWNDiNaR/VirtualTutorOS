import type { ReactNode } from "react";
import type { LessonBeat, LessonStep } from "../types/lesson";
import { MathExpression } from "./MathExpression";

interface WhiteboardProps {
  step: LessonStep;
  problem: string;
  activeBeatIndex?: number;
  activeBeat?: LessonBeat;
}

export function Whiteboard({ step, problem, activeBeat }: WhiteboardProps) {
  const canvasClassName = getCanvasClassName(step, activeBeat);

  return (
    <section className="whiteboard" aria-label="Lesson whiteboard">
      <div className="whiteboard-topline">
        <span>Problem</span>
        <code>
          <MathExpression value={problem} />
        </code>
      </div>
      <div className={canvasClassName}>{renderVisual(step, problem, activeBeat)}</div>
      <p className="board-note">{activeBeat?.teacherVoice ?? step.visualContent.callout}</p>
    </section>
  );
}

function getCanvasClassName(step: LessonStep, activeBeat?: LessonBeat) {
  const classNames = ["whiteboard-canvas", `whiteboard-canvas-${step.visualType}`];

  if ((activeBeat?.visibleTargets.length ?? 0) >= 4) {
    classNames.push("whiteboard-canvas-dense");
  }

  return classNames.join(" ");
}

function renderVisual(step: LessonStep, problem: string, activeBeat?: LessonBeat): ReactNode {
  if (activeBeat) {
    return renderBeatVisual(step, problem, activeBeat);
  }

  const conclusionDetails = getConclusionDetails(step);

  switch (step.visualType) {
    case "formula_focus":
      return (
        <div className="formula-board">
          <span>{step.visualContent.focusLabel}</span>
          <div className="formula-surface">
            <strong>
              <MathExpression value={step.visualContent.formula} />
            </strong>
          </div>
        </div>
      );
    case "part_breakdown":
      return (
        <div className="part-map-board">
          <div className="template-stack">
            <div className="template-line source-line">
              <span>Given recurrence</span>
              <strong>
                <MathExpression value={problem} />
              </strong>
            </div>
            <div className="template-line theorem-line">
              <span>Theorem template</span>
              <strong>
                <MathExpression value="T(n) = aT(n/b) + f(n)" />
              </strong>
            </div>
          </div>

          <div className="mapping-grid" aria-label="Mapped recurrence parts">
            {step.visualContent.parts.map((part, index) => (
              <div className={`part-map part-map-${index + 1}`} key={part.label}>
                <div className="map-arrow" aria-hidden="true">
                  ↓
                </div>
                <span>{part.label}</span>
                <strong>
                  <MathExpression value={`${part.label} = ${part.value}`} />
                </strong>
                <p>{part.note}</p>
              </div>
            ))}
          </div>

          <div className="board-teacher-callout">
            <strong>Label the recurrence first. Case choice comes after the comparison.</strong>
          </div>
        </div>
      );
    case "exponent_calculation":
      return (
        <div className="calculation-board">
          {step.visualContent.lines.map((line, index) => (
            <div
              className={index === step.visualContent.lines.length - 1 ? "calc-line final" : "calc-line"}
              key={line.label}
            >
              <div className="calc-step">{index + 1}</div>
              <span>{line.label}</span>
              <strong>
                <MathExpression value={line.expression} />
              </strong>
            </div>
          ))}
          <p>
            <MathExpression value={step.visualContent.result} />
          </p>
        </div>
      );
    case "growth_comparison":
      return (
        <div className="comparison-board">
          <div className="comparison-item">
            <span>{step.visualContent.left.label}</span>
            <strong>
              <MathExpression value={step.visualContent.left.expression} />
            </strong>
            <p>{step.visualContent.left.note}</p>
            <div className="arrow" aria-hidden="true">
              →
            </div>
            <div className="comparison-label">compare</div>
          </div>
          <div className="comparison-item emphasized">
            <span>{step.visualContent.right.label}</span>
            <strong>
              <MathExpression value={step.visualContent.right.expression} />
            </strong>
            <p>{step.visualContent.right.note}</p>
            <mark>
              <MathExpression value={step.visualContent.right.highlightedFactor} />
            </mark>
          </div>
        </div>
      );
    case "growth_ranking":
      return (
        <div className="growth-ranking-wrap">
          <div className="growth-curve-panel" aria-hidden="true">
            <span className="curve-axis curve-axis-x" />
            <span className="curve-axis curve-axis-y" />
            <span className="growth-curve curve-log" />
            <span className="growth-curve curve-poly" />
            <span className="growth-curve curve-exp" />
            <div className="curve-legend">
              <span>
                <MathExpression value="n log n" />
              </span>
              <span>
                <MathExpression value="n²" />
              </span>
              <span>
                <MathExpression value="2ⁿ" />
              </span>
            </div>
          </div>
          <div className="growth-ranking-board" aria-label="Slow to fast growth ordering">
            {step.visualContent.items.map((item, index) => (
              <div className={item.emphasis ? "ranking-item emphasized" : "ranking-item"} key={`${item.label}-${item.expression}-${index}`}>
                <div className="teacher-pin">{index + 1}</div>
                <span>{index === 0 ? "Slow" : index === step.visualContent.items.length - 1 ? "Fastest" : "Faster"}</span>
                <strong>
                  <MathExpression value={item.expression} />
                </strong>
                <p>{item.note}</p>
                {item.emphasis ? (
                  <mark>
                    <MathExpression value={item.emphasis} />
                  </mark>
                ) : null}
                {index < step.visualContent.items.length - 1 ? (
                  <div className="ranking-arrow" aria-hidden="true">
                    →
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className="dominance-rail" aria-label="Slow to fast growth rail">
            {step.visualContent.items.map((item, index) => (
              <div className="rail-stop" key={`${item.label}-${item.expression}-rail-${index}`}>
                <span>{index === 0 ? "slow" : index === step.visualContent.items.length - 1 ? "fast" : "then"}</span>
                <strong>
                  <MathExpression value={item.expression} />
                </strong>
              </div>
            ))}
          </div>
          {step.visualContent.comparisonRows ? (
            <div className="growth-table" aria-label="Qualitative growth comparison">
              <span>Sample values reveal the turn</span>
              <div className="growth-table-grid">
                <strong>n</strong>
                <strong>
                  <MathExpression value="n log n" />
                </strong>
                <strong>
                  <MathExpression value="n²" />
                </strong>
                <strong>
                  <MathExpression value="2ⁿ" />
                </strong>
                {step.visualContent.comparisonRows.map((row) => (
                  <div className="growth-table-row" key={row.n}>
                    <span>{row.n}</span>
                    <span>{row.first}</span>
                    <span>{row.second}</span>
                    <span>{row.third}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      );
    case "conclusion":
      return (
        <div className="conclusion-board">
          <ChalkBoardTitle title={step.title} />
          <div className="decision-trail" aria-label="Final decision trail">
            <div>
              <span>Critical term</span>
              <strong>
                <MathExpression value={conclusionDetails.criticalTerm} />
              </strong>
            </div>
            <div>
              <span>Outside work</span>
              <strong>
                <MathExpression value={conclusionDetails.outsideWork} />
              </strong>
            </div>
            <div>
              <span>Case</span>
              <strong>{conclusionDetails.decision}</strong>
            </div>
          </div>
          <p className="comparison-note">
            <MathExpression value={conclusionDetails.comparison} />
          </p>
          <div className="formula-surface final-surface">
            <strong>
              <MathExpression value={step.visualContent.finalBound} />
            </strong>
            <div className="teacher-mark">final answer</div>
          </div>
          <p>
            <MathExpression value={step.visualContent.reason} />
          </p>
        </div>
      );
    default:
      return assertNever(step);
  }
}

function renderBeatVisual(step: LessonStep, problem: string, beat: LessonBeat): ReactNode {
  switch (step.visualType) {
    case "formula_focus":
      return renderFormulaFocusBeat(step, problem, beat);
    case "part_breakdown":
      return renderPartBreakdownBeat(step, problem, beat);
    case "exponent_calculation":
      return renderExponentBeat(step, beat);
    case "growth_comparison":
      return renderGrowthComparisonBeat(step, beat);
    case "conclusion":
      return renderConclusionBeat(step, beat);
    case "growth_ranking":
      return renderVisual(step, problem);
  }
}

function renderFormulaFocusBeat(step: LessonStep, problem: string, beat: LessonBeat) {
  if (step.visualType !== "formula_focus") {
    return null;
  }

  return (
    <div className="chalk-lesson-board" aria-label="Progressive Master Theorem mapping">
      <ChalkBoardTitle title={step.title} />
      <div className="chalk-derivation">
        {isVisible(beat, "given") ? (
          <div className={getBeatClassName("chalk-line main-equation", beat, "given")}>
            <strong>
              <HighlightedRecurrence activeTarget={beat.activeTarget} />
            </strong>
          </div>
        ) : null}

        {isVisible(beat, "intuition-recursive") || isVisible(beat, "intuition-outside") ? (
          <div className="teacher-split" aria-label="Recurrence jobs">
            {isVisible(beat, "intuition-recursive") ? (
              <div className={getBeatClassName("teacher-split-item", beat, "intuition-recursive")}>
                <strong>
                  <MathExpression value="2T(n/2)" />
                </strong>
                <span>recursive work</span>
              </div>
            ) : null}
            {isVisible(beat, "intuition-outside") ? (
              <div className={getBeatClassName("teacher-split-item", beat, "intuition-outside")}>
                <strong>
                  <MathExpression value="n log n" />
                </strong>
                <span>outside work</span>
              </div>
            ) : null}
          </div>
        ) : null}

        {isVisible(beat, "pattern") ? (
          <div className={getBeatClassName("chalk-line theorem-template", beat, "pattern")}>
            <span>Pattern</span>
            <strong>
              <MathExpression value="T(n) = aT(n/b) + f(n)" />
            </strong>
          </div>
        ) : null}
      </div>

      {beat.teacherMark ? (
        <div className="teacher-board-note final-teacher-mark">
          <strong>
            <MathExpression value={beat.teacherMark} />
          </strong>
        </div>
      ) : null}
    </div>
  );
}

function renderPartBreakdownBeat(step: LessonStep, problem: string, beat: LessonBeat) {
  if (step.visualType !== "part_breakdown") {
    return null;
  }

  const visibleParts = step.visualContent.parts.filter((part) => isVisible(beat, getPartTarget(part.label)));

  return (
    <div className="chalk-lesson-board" aria-label="Progressive Master Theorem mapping">
      <ChalkBoardTitle title={step.title} />
      <div className="chalk-derivation">
        {isVisible(beat, "given") ? (
          <div className={getBeatClassName("chalk-line main-equation", beat, "given")}>
            <strong>
              <HighlightedRecurrence activeTarget={beat.activeTarget} />
            </strong>
          </div>
        ) : null}

        {isVisible(beat, "pattern") ? (
          <div className={getBeatClassName("chalk-line theorem-template", beat, "pattern")}>
            <span>Match to</span>
            <strong>
              <MathExpression value="T(n) = aT(n/b) + f(n)" />
            </strong>
          </div>
        ) : null}

        {visibleParts.length > 0 ? (
          <div className={beat.activeTarget === "summary" ? "teacher-map-derivation active-part" : "teacher-map-derivation"} aria-label="Revealed recurrence parts">
            {visibleParts.map((part) => (
              <div className={getBeatClassName("teacher-map-note", beat, getPartTarget(part.label))} key={part.label}>
                <span>{getPartTeachingLabel(part.label)}</span>
                <strong className="source-piece">
                  <MathExpression value={getPartSourceExpression(part.label)} />
                </strong>
                <b aria-hidden="true">→</b>
                <strong className="mapped-piece">
                  <MathExpression value={`${part.label} = ${part.value}`} />
                </strong>
                <p>{part.note}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {beat.teacherMark ? (
        <div className="teacher-board-note final-teacher-mark">
          <strong>
            <MathExpression value={beat.teacherMark} />
          </strong>
        </div>
      ) : null}
    </div>
  );
}

function renderExponentBeat(step: LessonStep, beat: LessonBeat) {
  if (step.visualType !== "exponent_calculation") {
    return null;
  }

  const lineTargets = ["critical-template", "critical-substitute", "critical-simplify", "critical-result"];
  const visibleLines = step.visualContent.lines.filter((_, index) => isVisible(beat, lineTargets[index]));

  return (
    <div className="chalk-lesson-board calculation-board progressive-calculation">
      <ChalkBoardTitle title={step.title} />
      {visibleLines.map((line, index) => {
        const target = lineTargets[step.visualContent.lines.indexOf(line)];

        return (
          <div className={getBeatClassName("calc-line teacher-derivation-line", beat, target)} key={line.label}>
            <div className="calc-step">{index + 1}</div>
            <span>{line.label}</span>
            <strong>
              <MathExpression value={line.expression} />
            </strong>
          </div>
        );
      })}
      {beat.teacherMark ? (
        <p className="teacher-board-note">
          <MathExpression value={beat.teacherMark} />
        </p>
      ) : null}
    </div>
  );
}

function renderGrowthComparisonBeat(step: LessonStep, beat: LessonBeat) {
  if (step.visualType !== "growth_comparison") {
    return null;
  }

  return (
    <div className="chalk-lesson-board comparison-board teacher-comparison-board">
      <ChalkBoardTitle title={step.title} />
      {isVisible(beat, "left") ? (
        <div className={getBeatClassName("comparison-item teacher-comparison-item", beat, "left")}>
          <span>{step.visualContent.left.label}</span>
          <strong>
            <MathExpression value={step.visualContent.left.expression} />
          </strong>
          <p>{step.visualContent.left.note}</p>
        </div>
      ) : null}
      {isVisible(beat, "right") ? (
        <div className={getBeatClassName("comparison-item teacher-comparison-item", beat, "right")}>
          <span>{step.visualContent.right.label}</span>
          <strong>
            <MathExpression value={step.visualContent.right.expression} />
          </strong>
          <p>{step.visualContent.right.note}</p>
          {isVisible(beat, "highlight") ? (
            <mark className={beat.activeTarget === "highlight" ? "active-factor" : undefined}>
              <MathExpression value={step.visualContent.right.highlightedFactor} />
            </mark>
          ) : null}
        </div>
      ) : null}
      {isVisible(beat, "highlight") ? (
        <div className="comparison-ratio active-part" aria-label="Growth comparison ratio">
          <strong>
            <MathExpression value="(n log n) / n = log n" />
          </strong>
          <p>The same n cancels; the remaining difference is one log.</p>
        </div>
      ) : null}
      {beat.teacherMark ? (
        <div className="teacher-board-note final-teacher-mark">
          <strong>
            <MathExpression value={beat.teacherMark} />
          </strong>
        </div>
      ) : null}
    </div>
  );
}

function renderConclusionBeat(step: LessonStep, beat: LessonBeat) {
  if (step.visualType !== "conclusion") {
    return null;
  }

  const conclusionDetails = getConclusionDetails(step);

  return (
    <div className="chalk-lesson-board conclusion-board teacher-conclusion-board">
      <ChalkBoardTitle title={step.title} />
      <div className="decision-trail" aria-label="Final decision trail">
        {isVisible(beat, "critical") ? (
          <div className={getBeatClassName("", beat, "critical")}>
            <span>Critical term</span>
            <strong>
              <MathExpression value={conclusionDetails.criticalTerm} />
            </strong>
          </div>
        ) : null}
        {isVisible(beat, "outside") ? (
          <div className={getBeatClassName("", beat, "outside")}>
            <span>Outside work</span>
            <strong>
              <MathExpression value={conclusionDetails.outsideWork} />
            </strong>
          </div>
        ) : null}
        {isVisible(beat, "case") ? (
          <div className={getBeatClassName("", beat, "case")}>
            <span>Case</span>
            <strong>{conclusionDetails.decision}</strong>
          </div>
        ) : null}
      </div>
      {isVisible(beat, "comparison") ? (
        <div className={getBeatClassName("case-rule-line", beat, "comparison")}>
          <span>Case 2 rule</span>
          <strong>
            <MathExpression value="n log^k n → n log^(k+1)n" />
          </strong>
          <p>
            <MathExpression value={conclusionDetails.comparison} />
          </p>
        </div>
      ) : null}
      {isVisible(beat, "final") ? (
        <div className={getBeatClassName("formula-surface final-surface", beat, "final")}>
          <strong>
            <MathExpression value={step.visualContent.finalBound} />
          </strong>
          <div className="teacher-mark">{beat.teacherMark ?? "final answer"}</div>
        </div>
      ) : null}
    </div>
  );
}

function ChalkBoardTitle({ title }: { title: string }) {
  return (
    <div className="chalk-board-title">
      <strong>{title}</strong>
    </div>
  );
}

function HighlightedRecurrence({ activeTarget }: { activeTarget: string }) {
  const recursiveActive = activeTarget === "intuition-recursive";
  const outsideActive = activeTarget === "intuition-outside";

  return (
    <span className="worked-recurrence" aria-label="T(n) = 2T(n/2) + n log n">
      <span>T(n) = </span>
      <span className={getRecurrenceSegmentClass(activeTarget, recursiveActive, "a")}>2</span>
      <span className={recursiveActive ? "formula-focus active-focus" : ""}>T(</span>
      <span className={getRecurrenceSegmentClass(activeTarget, recursiveActive, "b")}>n/2</span>
      <span className={recursiveActive ? "formula-focus active-focus" : ""}>) + </span>
      <span className={getRecurrenceSegmentClass(activeTarget, outsideActive, "f")}>n log n</span>
    </span>
  );
}

function getRecurrenceSegmentClass(activeTarget: string, intuitionActive: boolean, specificTarget: "a" | "b" | "f") {
  if (activeTarget === specificTarget || intuitionActive || activeTarget === "intuition-split") {
    return "formula-focus active-focus";
  }

  return "formula-focus";
}

function isVisible(beat: LessonBeat, target: string) {
  return beat.visibleTargets.includes(target);
}

function getBeatClassName(baseClassName: string, beat: LessonBeat, target: string) {
  const isIntuitionFocus =
    beat.activeTarget === "intuition-split" &&
    (target === "intuition-recursive" || target === "intuition-outside");
  const stateClassName = beat.activeTarget === target || isIntuitionFocus ? "active-part" : "quiet-part";
  return baseClassName ? `${baseClassName} ${stateClassName}` : stateClassName;
}

function getPartTarget(label: string) {
  if (label === "f(n)") {
    return "f";
  }

  return label;
}

function getPartTeachingLabel(label: string) {
  if (label === "a") {
    return "coefficient before T";
  }

  if (label === "b") {
    return "input shrink";
  }

  return "outside work";
}

function getPartSourceExpression(label: string) {
  if (label === "a") {
    return "2T(n/2)";
  }

  if (label === "b") {
    return "n/2";
  }

  return "n log n";
}

function assertNever(value: never): never {
  throw new Error(`Unhandled whiteboard step: ${JSON.stringify(value)}`);
}

function getConclusionDetails(step: LessonStep) {
  if (step.visualType !== "conclusion") {
    return {
      criticalTerm: "n",
      outsideWork: "f(n)",
      decision: "Case",
      comparison: "Compare f(n) with the critical term."
    };
  }

  if (step.visualContent.finalBound.includes("log²")) {
    return {
      criticalTerm: "n",
      outsideWork: "n log n",
      decision: "Case 2",
      comparison: "n log n = n · log¹ n, so k = 1."
    };
  }

  return {
    criticalTerm: "n",
    outsideWork: "n",
    decision: "Case 2",
    comparison: "f(n) matches n^log_b(a), so add one log factor."
  };
}
