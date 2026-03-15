import { ShieldAlert, DownloadCloud, Activity, Zap, Search, Plus } from 'lucide-react';
import './Playbooks.css';

const playbooks = [
  {
    id: 1,
    title: 'Brute Force SSH Response',
    icon: <ShieldAlert size={32} color="var(--critical-red)" />,
    updated: 'Last updated 2 days ago',
    steps: 8,
    eff: 94,
    used: 23,
    approvals: 23,
    lastTriggered: '2 hours ago',
    mitreTags: ['T1110', 'T1078']
  },
  {
    id: 2,
    title: 'S3 Data Exfiltration',
    icon: <DownloadCloud size={32} color="var(--high-orange)" />,
    updated: 'Last updated 5 days ago',
    steps: 12,
    eff: 88,
    used: 14,
    approvals: 18,
    lastTriggered: '1 day ago',
    mitreTags: ['T1048']
  },
  {
    id: 3,
    title: 'Lateral Movement Isolation',
    icon: <Activity size={32} color="var(--medium-amber)" />,
    updated: 'Last updated 1 week ago',
    steps: 5,
    eff: 91,
    used: 42,
    approvals: 56,
    lastTriggered: '4 hours ago',
    mitreTags: ['T1021']
  },
  {
    id: 4,
    title: 'Ransomware Outbreak',
    icon: <Zap size={32} color="var(--critical-red)" />,
    updated: 'Last updated 2 weeks ago',
    steps: 15,
    eff: 85,
    used: 3,
    approvals: 9,
    lastTriggered: '12 days ago',
    mitreTags: ['T1486']
  }
];

export function Playbooks() {
  return (
    <div className="playbooks-container">
      <div className="playbooks-header">
        <h2 className="page-title">RESPONSE PLAYBOOKS</h2>
      </div>

      <div className="playbooks-top-bar">
        <div className="pb-search">
          <Search size={14} className="pb-search-icon" />
          <input type="text" placeholder="Search playbooks..." className="pb-search-input" />
        </div>
        <div className="playbooks-filter-bar">
          <button className="pb-filter-pill active">All</button>
          <button className="pb-filter-pill">Brute Force</button>
          <button className="pb-filter-pill">Exfiltration</button>
          <button className="pb-filter-pill">Malware</button>
          <button className="pb-filter-pill">Insider Threat</button>
          <button className="pb-filter-pill">Custom</button>
        </div>
        <button className="new-playbook-btn">+ New Playbook</button>
      </div>

      <div className="playbooks-grid">
        {playbooks.map(pb => (
          <div className="playbook-card" key={pb.id}>
            <div className="pb-card-top">
              <div className="pb-icon-wrapper">{pb.icon}</div>
              <div className="pb-meta">
                <h3 className="pb-title">{pb.title}</h3>
                <span className="pb-updated">{pb.updated}</span>
              </div>
            </div>
            
            <div className="pb-stats-row">
              <div className="pb-stat"><span>📋</span> {pb.steps} steps</div>
              <div className="pb-stat"><span>↺</span> Used {pb.used} times</div>
              <div className="pb-stat"><span>👥</span> {pb.approvals} approvals</div>
            </div>

            <div className="pb-rating-row">
              <div className="pb-eff-label">{pb.eff}% effective</div>
              <div className="pb-eff-bar-bg">
                <div className="pb-eff-bar-fill" style={{ width: `${pb.eff}%` }}></div>
              </div>
            </div>

            <div className="pb-mitre-row">
              {pb.mitreTags.map(tag => (
                <span key={tag} className="mitre-tag">{tag}</span>
              ))}
            </div>

            <div className="pb-footer-info">
              <span className="pb-triggered-text">Last triggered: {pb.lastTriggered}</span>
            </div>

            <div className="pb-actions">
              <button className="pb-run-btn">▶ Run Playbook</button>
              <button className="pb-edit-btn">Edit</button>
            </div>
          </div>
        ))}
        
        {/* EMPTY STATE CARD */}
        {playbooks.length < 6 && (
          <div className="playbook-card dashed-card">
            <div className="empty-card-content">
              <div className="empty-icon-circle">
                <Plus size={24} color="var(--text-secondary)" />
              </div>
              <h3 className="empty-card-title">+ Create New Playbook</h3>
              <span className="empty-card-subtext">Generate with AI</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
