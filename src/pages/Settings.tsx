import { Server, Bell, User, HardDrive, ShieldAlert } from 'lucide-react';
import './Settings.css';

export function Settings() {
  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1 className="page-title">SYSTEM CONFIGURATION</h1>
      </div>

      <div className="settings-columns">
        {/* LEFT COLUMN */}
        <div className="settings-col">
          
          <div className="settings-card">
            <h3 className="settings-card-title"><Server size={14} /> AI Model Configuration</h3>
            <div className="settings-form">
              <div className="form-group">
                <label>Ollama Model</label>
                <div className="custom-select-wrapper">
                  <select className="custom-select">
                    <option>Mistral 7B</option>
                    <option>LLaMA 3.2 3B</option>
                    <option>CodeLLaMA</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label>Max tokens <span className="settings-val">1000</span></label>
                <input type="range" min="100" max="4000" defaultValue="1000" className="custom-slider" />
              </div>

              <div className="form-group">
                <label>Temperature <span className="settings-val">0.3</span></label>
                <input type="range" min="0" max="1" step="0.1" defaultValue="0.3" className="custom-slider" />
              </div>

              <button className="btn-primary mt-4">Save Settings</button>
            </div>
          </div>

          <div className="settings-card">
            <h3 className="settings-card-title"><ShieldAlert size={14} /> Detection Thresholds</h3>
            <div className="settings-form">
              <div className="form-group">
                <label>Fidelity Score Cutoff <span className="settings-val">40</span></label>
                <input type="range" min="0" max="100" defaultValue="40" className="custom-slider" />
                <span className="form-hint">Alerts below this score are auto-suppressed</span>
              </div>
              
              <div className="form-group">
                <label>CVSS Minimum Severity</label>
                <div className="custom-select-wrapper">
                  <select className="custom-select">
                    <option>Low 0.1+</option>
                    <option selected>Medium 4.0+</option>
                    <option>High 7.0+</option>
                    <option>Critical 9.0+</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Contamination Rate <span className="settings-val">5%</span></label>
                <input type="range" min="0" max="20" defaultValue="5" className="custom-slider" />
                <span className="form-hint">PyOD anomaly sensitivity</span>
              </div>

              <button className="btn-primary mt-4">Apply Thresholds</button>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="settings-col">
          
          <div className="settings-card">
            <h3 className="settings-card-title"><HardDrive size={14} /> Pipeline Configuration</h3>
            <div className="settings-form">
              <div className="form-group">
                <label>Elasticsearch Endpoint</label>
                <input type="text" defaultValue="http://localhost:9200" className="custom-input" />
              </div>
              <div className="form-group">
                <label>FastAPI Port</label>
                <input type="text" defaultValue="8000" className="custom-input" />
              </div>
              <button className="btn-outline mt-2 width-auto">Test Connection</button>
              
              <div className="service-status-list mt-2">
                <div className="status-item">
                  <span className="status-dot dot-green"></span>
                  <span>Elasticsearch responsive (12ms)</span>
                </div>
                <div className="status-item">
                  <span className="status-dot dot-green"></span>
                  <span>FastAPI worker healthy</span>
                </div>
              </div>
            </div>
          </div>

          <div className="settings-card">
            <h3 className="settings-card-title"><Bell size={14} /> Notification Preferences</h3>
            <div className="settings-form">
              <div className="toggle-row">
                <div className="toggle-info">
                  <span className="toggle-label">Critical alerts</span>
                  <span className="toggle-desc">Desktop notification ON</span>
                </div>
                <div className="toggle-switch active"><div className="toggle-knob"></div></div>
              </div>
              
              <div className="toggle-row">
                <div className="toggle-info">
                  <span className="toggle-label">New playbook generated</span>
                  <span className="toggle-desc">notify ON</span>
                </div>
                <div className="toggle-switch active"><div className="toggle-knob"></div></div>
              </div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <span className="toggle-label">Pipeline health alerts</span>
                  <span className="toggle-desc">notify ON</span>
                </div>
                <div className="toggle-switch active"><div className="toggle-knob"></div></div>
              </div>
            </div>
          </div>

          <div className="settings-card">
            <h3 className="settings-card-title"><User size={14} /> Analyst Profile</h3>
            <div className="settings-form">
              <div className="form-group">
                <label>Name</label>
                <input type="text" defaultValue="Gautham M." className="custom-input" />
              </div>
              <div className="form-group-row">
                <div className="form-group flex-1">
                  <label>Role</label>
                  <input type="text" defaultValue="SOC Analyst" className="custom-input" />
                </div>
                <div className="form-group flex-1">
                  <label>Team</label>
                  <input type="text" defaultValue="Banking Security Team" className="custom-input" />
                </div>
              </div>
              <button className="btn-primary mt-4">Save Profile</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
