import { ChevronRight, ExternalLink } from 'lucide-react';
import './ThreatPanel.css';

export function ThreatPanel() {
  return (
    <div className="threat-panel-container">
      {/* PANEL 1: ACTIVE THREAT FEED */}
      <div className="side-panel active-threats">
        <div className="panel-header">
          <h3 className="panel-title">ACTIVE THREATS</h3>
          <div className="live-indicator">
            <span className="live-dot"></span> LIVE
          </div>
        </div>
        
        <div className="threat-list">
          {/* Item 1 */}
          <div className="threat-item threat-critical">
            <div className="threat-item-content">
              <div className="threat-row-1">
                <div className="threat-title">
                  <span className="sev-dot dot-critical"></span> Brute Force on Core Banking
                </div>
                <div className="threat-time">3 min ago</div>
              </div>
              
              <div className="threat-row-2">
                <div className="threat-tags">
                  <span className="sys-tag">EDR</span>
                  <span className="sys-tag">IAM</span>
                </div>
                <div className="threat-ip">192.168.1.42</div>
              </div>
              
              <div className="threat-row-3">
                <div className="threat-stats">47 correlated signals &middot; Fidelity 94%</div>
              </div>
            </div>
            <div className="threat-expand">
              <ChevronRight size={16} />
            </div>
          </div>
          
          <div className="threat-divider"></div>

          {/* Item 2 */}
          <div className="threat-item threat-high">
            <div className="threat-item-content">
              <div className="threat-row-1">
                <div className="threat-title">
                  <span className="sev-dot dot-high"></span> Data Exfiltration via S3
                </div>
                <div className="threat-time">14 min ago</div>
              </div>
              
              <div className="threat-row-2">
                <div className="threat-tags">
                  <span className="sys-tag">CloudTrail</span>
                </div>
                <div className="threat-ip">10.0.4.15</div>
              </div>
              
              <div className="threat-row-3">
                <div className="threat-stats">2GB outbound &middot; Fidelity 85%</div>
              </div>
            </div>
            <div className="threat-expand">
              <ChevronRight size={16} />
            </div>
          </div>

          <div className="threat-divider"></div>

          {/* Item 3 */}
          <div className="threat-item threat-medium">
            <div className="threat-item-content">
              <div className="threat-row-1">
                <div className="threat-title">
                  <span className="sev-dot dot-medium"></span> Lateral Movement Detected
                </div>
                <div className="threat-time">1 hr ago</div>
              </div>
              
              <div className="threat-row-2">
                <div className="threat-tags">
                  <span className="sys-tag">EDR</span>
                  <span className="sys-tag">Network</span>
                </div>
                <div className="threat-ip">10.0.2.19</div>
              </div>
              
              <div className="threat-row-3">
                <div className="threat-stats">SMB Admin Share &middot; Fidelity 62%</div>
              </div>
            </div>
            <div className="threat-expand">
              <ChevronRight size={16} />
            </div>
          </div>

        </div>
        
        <button className="view-all-link">
          View all 142 critical alerts <ExternalLink size={12} />
        </button>
      </div>

      {/* PANEL 2: ATTACK PATTERN MAP */}
      <div className="side-panel attack-surface">
        <div className="panel-header">
          <h3 className="panel-title">ATTACK SURFACE</h3>
        </div>
        
        <div className="network-map">
          {/* Simple animated SVG node diagram */}
          <svg width="100%" height="240" viewBox="0 0 300 240">
            {/* Lines */}
            <line x1="150" y1="120" x2="60" y2="60" stroke="var(--critical-red)" strokeWidth="3" className="animated-line" />
            <line x1="150" y1="120" x2="240" y2="60" stroke="var(--high-orange)" strokeWidth="2" />
            <line x1="150" y1="120" x2="60" y2="180" stroke="var(--medium-amber)" strokeWidth="1" />
            <line x1="150" y1="120" x2="240" y2="180" stroke="var(--low-blue)" strokeWidth="1" />

            {/* Core Node */}
            <circle cx="150" cy="120" r="24" fill="var(--bg-card)" stroke="var(--critical-red)" strokeWidth="2" className="core-node" />
            <text x="150" y="124" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">CORE</text>

            {/* Peripheral Nodes */}
            <circle cx="60" cy="60" r="6" fill="var(--critical-red)" />
            <text x="60" y="44" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">SSH Brute Force</text>

            <circle cx="240" cy="60" r="6" fill="var(--high-orange)" />
            <text x="240" y="44" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Data Exfiltration</text>

            <circle cx="60" cy="180" r="6" fill="var(--medium-amber)" />
            <text x="60" y="198" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Lateral Movement</text>

            <circle cx="240" cy="180" r="6" fill="var(--low-blue)" />
            <text x="240" y="198" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Anomalous Login</text>
          </svg>
        </div>
      </div>
    </div>
  );
}
