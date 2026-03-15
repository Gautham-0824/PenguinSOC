import { UploadCloud, CheckCircle2, AlertCircle } from 'lucide-react';
import './LogIngestion.css';

export function LogIngestion() {
  return (
    <div className="ingestion-container">
      {/* Pipeline Status Bar */}
      <div className="ingestion-header">
        <div className="pipeline-bar">
          <div className="status-item healthy"><div className="dot"></div> FastAPI Healthy</div>
          <div className="status-item healthy"><div className="dot"></div> Elasticsearch Connected</div>
          <div className="status-item healthy"><div className="dot"></div> Schema Validator Ready</div>
          <div className="status-item healthy"><div className="dot"></div> PyOD Model Loaded</div>
        </div>
      </div>

      <div className="ingestion-grid">
        {/* LEFT — UPLOAD */}
        <div className="upload-panel">
          <div className="drop-zone">
            <div className="drop-content">
              {/* Penguin SVG Icon (simulated) */}
              <div className="penguin-mascot">🐧</div>
              <h3>Drop security logs here</h3>
              <p className="subtext">.json .csv .syslog .cef .leef</p>
              <button className="browse-btn">Browse Files</button>
            </div>
          </div>
          
          {/* Simulated progress UI below */}
          <div className="upload-progress-card mt-16">
            <div className="progress-header">
              <span className="file-name">siem_export_2024.json</span>
              <span className="file-status success"><CheckCircle2 size={16} /> Complete</span>
            </div>
            <div className="progress-steps">
              <div className="step-row success">✓ Parsing schema...</div>
              <div className="step-row success">✓ Normalizing 1,247 events...</div>
              <div className="step-row success">✓ Indexing to Elasticsearch...</div>
              <div className="step-row success">✓ Scoring with PyOD...</div>
            </div>
            <div className="progress-result text-success">
              1,247 events ingested successfully.
            </div>
          </div>
        </div>

        {/* RIGHT — RECENT INGESTIONS TABLE */}
        <div className="recent-list-panel">
          <h3 className="panel-title">RECENT INGESTIONS</h3>
          <table className="ingestion-table">
            <thead>
              <tr>
                <th>FILE</th>
                <th>FORMAT</th>
                <th>EVENTS</th>
                <th>TIME</th>
                <th>ANOMALIES</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="cell-filename">siem_export.json</td>
                <td><span className="format-tag">JSON</span></td>
                <td>4,231 events</td>
                <td className="cell-time">14:20:01</td>
                <td className="cell-anomalies text-danger">142 anomalies</td>
                <td className="cell-status text-success"><span className="dot dot-success"></span> Complete</td>
              </tr>
              <tr>
                <td className="cell-filename">firewall_syslog.csv</td>
                <td><span className="format-tag">CSV</span></td>
                <td>18,941 events</td>
                <td className="cell-time">12:15:42</td>
                <td className="cell-anomalies text-warning">8 anomalies</td>
                <td className="cell-status text-success"><span className="dot dot-success"></span> Complete</td>
              </tr>
              <tr>
                <td className="cell-filename">auth_logs_q3.cef</td>
                <td><span className="format-tag">CEF</span></td>
                <td>892 events</td>
                <td className="cell-time">10:05:11</td>
                <td className="cell-anomalies text-muted">0 anomalies</td>
                <td className="cell-status text-success"><span className="dot dot-success"></span> Complete</td>
              </tr>
              <tr>
                <td className="cell-filename">corrupted_dump.json</td>
                <td><span className="format-tag">JSON</span></td>
                <td>--</td>
                <td className="cell-time">09:12:00</td>
                <td className="cell-anomalies">--</td>
                <td className="cell-status text-danger"><AlertCircle size={12} /> Schema Error</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
