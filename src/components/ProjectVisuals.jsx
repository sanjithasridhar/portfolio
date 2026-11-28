export function ExperienceVisual({ activeTabId }) {
  if (activeTabId === 'infosys') {
    return (
      <div className="exp-visual-stage exp-visual-dark">
        <div className="exp-visual-label">INFOSYS SYNTHETIC USER RESEARCH PIPELINE</div>
        <div className="exp-flow-grid">
          <div className="exp-flow-card">
            <span className="flow-step">01</span>
            <div>
              <strong>Flask Batch API</strong>
              <p>Concurrent survey endpoints</p>
            </div>
          </div>
          <div className="exp-flow-card active">
            <span className="flow-step">02</span>
            <div>
              <strong>Async LLM Personas</strong>
              <p>Multi-turn memory-state prompts</p>
            </div>
          </div>
          <div className="exp-flow-card">
            <span className="flow-step">03</span>
            <div>
              <strong>Structured JSON</strong>
              <p>Automated petcare feedback</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTabId === 'homelyhub') {
    return (
      <div className="exp-visual-stage exp-visual-warm">
        <div className="exp-visual-label dark">HOMELY HUB ARCHITECTURE</div>
        <div className="exp-stay-preview">
          <div className="stay-card-mock">
            <div className="stay-banner" />
            <div className="stay-meta">
              <span className="stay-title-bar" />
              <span className="stay-sub-bar" />
            </div>
          </div>
          <div className="stay-stack-bars">
            <span>React.js UI Components</span>
            <span>Node.js REST APIs</span>
            <span>Relational SQL Persistence</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="exp-visual-stage exp-visual-dark">
      <div className="exp-visual-label">ACADEMIC &amp; COMPETITIVE CREDENTIALS</div>
      <div className="exp-edu-metrics">
        <div className="edu-stat-tile">
          <strong>8.7</strong>
          <span>B.E. CSE CGPA</span>
        </div>
        <div className="edu-stat-tile">
          <strong>200+</strong>
          <span>LeetCode Solved</span>
        </div>
        <div className="edu-stat-tile wide">
          <strong>NASA Space Apps 2025</strong>
          <span>Galactic Problem Solver • Space Bio AI</span>
        </div>
      </div>
    </div>
  );
}
