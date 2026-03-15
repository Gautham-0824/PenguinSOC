import { Shield, Activity, Share2, Play, Users, Clock } from 'lucide-react';
import './Incidents.css';

export function Incidents() {
  return (
    <div className="incidents-container">
      <div className="incidents-header">
        <h1 className="page-title">ACTIVE INCIDENTS</h1>
        <p className="page-subtitle">3 active campaigns detected by correlation engine</p>
      </div>

      <div className="incidents-list">
        
        {/* INCIDENT CARD 1 */}
        <div className="incident-card card-critical">
          <div className="inc-top-row">
            <div className="inc-title-group">
              <span className="sev-badge badge-critical">CRITICAL</span>
              <h2 className="inc-title">INC-001 &middot; Brute Force Campaign</h2>
            </div>
            <div className="inc-time">Started 47 min ago</div>
          </div>
          
          <div className="inc-mid-row">
            <div className="inc-col">
              <div className="inc-col-title">AFFECTED SYSTEMS</div>
              <div className="inc-pills">
                <span className="sys-pill"><Shield size={12} /> EDR</span>
                <span className="sys-pill"><Users size={12} /> IAM</span>
                <span className="sys-pill"><Activity size={12} /> Firewall</span>
              </div>
              <div className="inc-desc">3 systems compromised</div>
            </div>
            
            <div className="inc-col">
              <div className="inc-col-title">SIGNALS</div>
              <div className="inc-signals-value">142 correlated events</div>
              <div className="inc-desc">across 23 minute window</div>
              <div className="mini-timeline-bar">
                <div className="timeline-segment crt" style={{width: '30%'}}></div>
                <div className="timeline-segment hgh" style={{width: '60%'}}></div>
              </div>
            </div>
            
            <div className="inc-col">
              <div className="inc-col-title">THREAT ACTOR</div>
              <div className="inc-ip">192.168.1.42</div>
              <div className="inc-desc">Unknown Origin</div>
              <div className="inc-mitre-row">
                <span className="mitre-tag">T1110</span>
                <span className="mitre-tag">T1078</span>
              </div>
            </div>
          </div>
          
          <div className="inc-bot-row">
            <div className="inc-bot-left">
              <div className="inc-metric">
                <span className="bot-label">Confidence:</span>
                <div className="fid-bar-bg"><div className="fid-bar-fill fill-critical" style={{width: '94%'}}></div></div>
                <span className="bot-val">94%</span>
              </div>
              <div className="inc-metric">
                <span className="bot-label">CVSS:</span>
                <span className="bot-val cvss-critical">9.1 Critical</span>
              </div>
              <div className="inc-metric">
                <span className="bot-label">AI Status:</span>
                <span className="bot-val ai-ready">✓ Playbook generated</span>
              </div>
            </div>
            
            <div className="inc-actions">
              <button className="btn-ghost">Assign</button>
              <button className="btn-outline"><Clock size={14} /> View Timeline</button>
              <button className="btn-primary"><Play size={14} /> Run Playbook</button>
            </div>
          </div>
        </div>

        {/* INCIDENT CARD 2 */}
        <div className="incident-card card-high">
          <div className="inc-top-row">
            <div className="inc-title-group">
              <span className="sev-badge badge-high">HIGH</span>
              <h2 className="inc-title">INC-002 &middot; S3 Data Exfiltration</h2>
            </div>
            <div className="inc-time">Started 2 hrs ago</div>
          </div>
          
          <div className="inc-mid-row">
            <div className="inc-col">
              <div className="inc-col-title">AFFECTED SYSTEMS</div>
              <div className="inc-pills">
                <span className="sys-pill"><Share2 size={12} /> CloudTrail</span>
                <span className="sys-pill"><Shield size={12} /> DLP</span>
              </div>
              <div className="inc-desc">External transfer detected</div>
            </div>
            
            <div className="inc-col">
              <div className="inc-col-title">SIGNALS</div>
              <div className="inc-signals-value">84 correlated events</div>
              <div className="inc-desc">across 5 minute window</div>
              <div className="mini-timeline-bar">
                <div className="timeline-segment hgh" style={{width: '80%'}}></div>
              </div>
            </div>
            
            <div className="inc-col">
              <div className="inc-col-title">THREAT ACTOR</div>
              <div className="inc-ip">198.51.100.2</div>
              <div className="inc-desc">Exit Node Detected</div>
              <div className="inc-mitre-row">
                <span className="mitre-tag">T1048</span>
              </div>
            </div>
          </div>
          
          <div className="inc-bot-row">
            <div className="inc-bot-left">
              <div className="inc-metric">
                <span className="bot-label">Confidence:</span>
                <div className="fid-bar-bg"><div className="fid-bar-fill fill-high" style={{width: '88%'}}></div></div>
                <span className="bot-val">88%</span>
              </div>
              <div className="inc-metric">
                <span className="bot-label">CVSS:</span>
                <span className="bot-val cvss-high">7.4 High</span>
              </div>
              <div className="inc-metric">
                <span className="bot-label">AI Status:</span>
                <span className="bot-val ai-wait">⏳ Generating...</span>
              </div>
            </div>
            
            <div className="inc-actions">
              <button className="btn-ghost">Assign</button>
              <button className="btn-outline"><Clock size={14} /> View Timeline</button>
              <button className="btn-primary"><Play size={14} /> Run Playbook</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
