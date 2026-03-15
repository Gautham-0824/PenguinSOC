export function MetricCards() {
  return (
    <div className="metrics-row">
      
      {/* CARD 1 — TOTAL ALERTS */}
      <div className="metric-card">
        <div>
          <div className="metric-label">TOTAL ALERTS</div>
          <div className="metric-value">4,231</div>
          <div className="metric-sub trend-up">↑ 12% from yesterday</div>
        </div>
        {/* Tiny Sparkline Bar Chart Bottom */}
        <svg width="100%" height="24" style={{ position: 'absolute', bottom: 12, left: 20, right: 20, width: 'calc(100% - 40px)' }}>
          <rect x="0" y="12" width="12" height="12" fill="var(--bg-hover)" />
          <rect x="16" y="16" width="12" height="8" fill="var(--bg-hover)" />
          <rect x="32" y="8" width="12" height="16" fill="var(--bg-hover)" />
          <rect x="48" y="18" width="12" height="6" fill="var(--bg-hover)" />
          <rect x="64" y="6" width="12" height="18" fill="var(--bg-hover)" />
          <rect x="80" y="14" width="12" height="10" fill="var(--bg-hover)" />
          <rect x="96" y="2" width="12" height="22" fill="var(--bg-hover)" />
          <rect x="112" y="0" width="12" height="24" fill="var(--text-muted)" />
        </svg>
      </div>

      {/* CARD 2 — CRITICAL / HIGH */}
      <div className="metric-card card-critical">
        <div className="pulsing-dot"></div>
        <div>
          <div className="metric-label">CRITICAL &middot; HIGH</div>
          <div className="metric-value">142</div>
          <div className="metric-sub" style={{ color: 'var(--text-muted)' }}>Requires immediate action</div>
        </div>
      </div>

      {/* CARD 3 — FIDELITY SCORE */}
      <div className="metric-card" style={{ position: 'relative' }}>
        <div>
          <div className="metric-label">AVG FIDELITY SCORE</div>
          <div className="metric-value metric-score">87.4%</div>
          <div className="metric-sub">PyOD confidence &middot; UEBA</div>
        </div>
        {/* Arc Progress Indicator around the number */}
        <svg 
          viewBox="0 0 100 100" 
          width="90" 
          height="90" 
          style={{ position: 'absolute', top: 40, left: 16, zIndex: 0, opacity: 0.2 }}
        >
           {/* Half arc: stroke-dasharray format. Actually let's just make it a simple circle behind the text. */}
           <path d="M 10 50 A 40 40 0 1 1 90 50" fill="none" stroke="var(--brand-green)" strokeWidth="6" strokeDasharray="140" strokeDashoffset="20" strokeLinecap="round" />
        </svg>
      </div>

      {/* CARD 4 — MEAN TIME TO RESPOND */}
      <div className="metric-card">
        <div>
          <div className="metric-label">MTTR</div>
          <div className="metric-value metric-score">4.2 min</div>
          <div className="metric-sub trend-down">↓ 38% vs last week</div>
        </div>
        {/* Tiny trend line graph */}
        <svg width="100%" height="24" style={{ position: 'absolute', bottom: 12, left: 20, right: 20, width: 'calc(100% - 40px)' }}>
          <path d="M 0 4 L 20 12 L 40 8 L 60 18 L 80 12 L 100 24 L 120 20" fill="none" stroke="var(--brand-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* CARD 5 — PIPELINE HEALTH */}
      <div className="metric-card">
        <div style={{ marginBottom: 8 }}>
          <div className="metric-label">PIPELINE STATUS</div>
          <div className="metric-value metric-score" style={{ fontSize: '18px', marginTop: '6px' }}>OPERATIONAL</div>
        </div>
        <div className="pipeline-list">
          <div className="pipeline-item healthy"><div className="dot"></div> FastAPI ingesting</div>
          <div className="pipeline-item healthy"><div className="dot"></div> Elasticsearch indexed</div>
          <div className="pipeline-item healthy"><div className="dot"></div> PyOD scoring</div>
          <div className="pipeline-item healthy"><div className="dot"></div> Ollama ready</div>
        </div>
      </div>

    </div>
  );
}
