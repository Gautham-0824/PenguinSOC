import { Search, Bell, ChevronDown } from 'lucide-react';
import './Topbar.css';

export function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="wordmark">PenguinSOC</div>
        <div className="version-subtext">v1.0 &middot; Banking SOC</div>
      </div>

      <div className="topbar-center">
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="⌘K Search alerts, IPs, hashes, CVEs, events..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="topbar-right">
        <div className="pipeline-status">
          <div className="status-pill status-healthy">
            <span className="dot"></span> FastAPI
          </div>
          <div className="status-pill status-healthy">
            <span className="dot"></span> Elasticsearch
          </div>
          <div className="status-pill status-healthy">
            <span className="dot"></span> PyOD
          </div>
          <div className="status-pill status-healthy">
            <span className="dot"></span> Ollama
          </div>
        </div>

        <div className="topbar-divider"></div>

        <div className="notification-icon">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </div>

        <div className="topbar-divider"></div>

        <div className="user-profile">
          <div className="topbar-avatar">GM</div>
          <span className="user-name">Gautham M.</span>
          <ChevronDown size={14} className="chevron" />
        </div>
      </div>
    </header>
  );
}