import { designTokens } from "../data/designSystem";

export function DesignSystemKit() {
  return (
    <section className="design-system-kit" aria-label="Design system and UI kit">
      <div className="kit-intro">
        <p className="panel-label">Design system</p>
        <h1>Learning workspace UI kit</h1>
        <p>
          A focused Sprint 1 starter system for one hardcoded Master Theorem lesson: blackboard, voice transcript, exam hook, and understanding check.
        </p>
      </div>

      <section className="token-section" aria-label="Color tokens">
        <h2>Color Tokens</h2>
        <div className="token-grid">
          {designTokens.colors.map((token) => (
            <article className="token-swatch" key={token.name}>
              <span style={{ background: token.value }} aria-hidden="true" />
              <strong>{token.name}</strong>
              <code>{token.value}</code>
              <p>{token.usage}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="kit-grid" aria-label="Typography and components">
        <div className="token-section">
          <h2>Typography</h2>
          <div className="type-stack">
            {designTokens.typography.map((token) => (
              <article key={token.name}>
                <span>{token.name}</span>
                <strong>{token.value}</strong>
                <p>{token.usage}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="token-section">
          <h2>Core Components</h2>
          <div className="component-list">
            {designTokens.components.map((component) => (
              <button type="button" key={component}>
                {component}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="component-specimen" aria-label="UI component specimen">
        <div className="specimen-board">
          <span>Board specimen</span>
          <strong>T(n) = 2T(n/2) + n log n</strong>
          <p>Circle the outside work before choosing the theorem case.</p>
        </div>
        <div className="specimen-panel">
          <span>Voice</span>
          <strong>Teacher is explaining</strong>
          <p>The transcript stays visible so learners can replay the reasoning without leaving the board.</p>
          <button type="button">Next beat</button>
        </div>
      </section>
    </section>
  );
}
