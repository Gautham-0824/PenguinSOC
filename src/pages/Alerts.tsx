import { ChevronDown, ArrowRight, MoreVertical, ChevronsUpDown, Download, Search } from 'lucide-react';
import './Alerts.css';
import { useState } from 'react';
import { AlertDrawer } from '../components/AlertDrawer';

const mockFullAlerts = [
  {
    id: '#A4F2',
    sev: 'CRITICAL',
    eventType: 'Brute Force Attempt',
    srcIp: '192.168.1.42',
    destIp: '10.0.0.1',
    systems: ['EDR', 'Firewall'],
    fidelity: 94,
    cvss: 9.1,
    mitre: 'T1110',
    mitreFull: 'Brute Force',
    timeRelative: '2 min ago',
    timeAbs: '14:23:01',
    status: 'Open',
  },
  {
    id: '#B981',
    sev: 'HIGH',
    eventType: 'Data Exfiltration',
    srcIp: '10.0.4.15',
    destIp: '198.51.100.2',
    systems: ['CloudTrail'],
    fidelity: 85,
    cvss: 7.2,
    mitre: 'T1048',
    mitreFull: 'Exfiltration Over Alternative Protocol',
    timeRelative: '14 min ago',
    timeAbs: '14:11:05',
    status: 'Investigating',
  },
  {
    id: '#C105',
    sev: 'MEDIUM',
    eventType: 'Lateral Movement',
    srcIp: '10.0.2.19',
    destIp: '10.0.1.5',
    systems: ['EDR'],
    fidelity: 62,
    cvss: 5.5,
    mitre: 'T1021',
    mitreFull: 'Remote Services',
    timeRelative: '1 hr ago',
    timeAbs: '13:22:15',
    status: 'Resolved',
  },
  {
    id: '#D442',
    sev: 'LOW',
    eventType: 'Anomalous Login',
    srcIp: '203.0.113.4',
    destIp: '10.0.0.1',
    systems: ['IAM'],
    fidelity: 41,
    cvss: 3.1,
    mitre: 'T1078',
    mitreFull: 'Valid Accounts',
    timeRelative: '3 hrs ago',
    timeAbs: '11:15:00',
    status: 'False +',
  }
];

export function Alerts() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="alerts-page-container">
      <div className="alerts-header-bar">
        <div className="alerts-title-group">
          <h1 className="alerts-page-title">LIVE ALERTS</h1>
          <span className="alerts-subtitle">4,231 total &middot; 142 critical</span>
        </div>
      </div>

      <div className="alerts-top-toolbar">
        <div className="filter-pills">
          <button className="filter-pill active">All 4231</button>
          <button className="filter-pill"><span className="dot dot-critical"></span> Critical 48</button>
          <button className="filter-pill"><span className="dot dot-high"></span> High 94</button>
          <button className="filter-pill"><span className="dot dot-medium"></span> Medium 201</button>
          <button className="filter-pill"><span className="dot dot-low"></span> Low 888</button>
          <button className="filter-pill"><span className="dot dot-resolved"></span> Resolved</button>
          <button className="filter-pill"><span className="dot dot-falsepos"></span> False Positive</button>
        </div>
        
        <div className="alerts-actions">
          <div className="alert-search">
            <Search size={14} className="alert-search-icon" />
            <input type="text" placeholder="Search within alerts..." className="alert-search-input" />
          </div>
          <button className="ghost-button sort-btn">Fidelity Score <ChevronDown size={14} /></button>
          <button className="ghost-button export-btn"><Download size={14} /> Export CSV</button>
        </div>
      </div>

      <div className="alerts-table-wrapper">
        <table className="alerts-full-table">
          <thead>
            <tr>
              <th>SEV <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>ID <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>EVENT TYPE <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>SOURCE IP <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>DEST IP <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>SYSTEM <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>FIDELITY SCORE <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>CVSS <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>MITRE TAG <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>TIME <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>STATUS <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {mockFullAlerts.map(alert => (
              <tr 
                key={alert.id} 
                className={`alert-row row-${alert.sev.toLowerCase()}`}
                onClick={() => setDrawerOpen(true)}
              >
                <td className="cell-sev">
                  <span className={`sev-badge badge-${alert.sev.toLowerCase()}`}>{alert.sev}</span>
                </td>
                <td className="cell-id">{alert.id}</td>
                <td className="cell-event">
                  <span className="event-title">{alert.eventType}</span>
                </td>
                <td className="cell-ip nowrap"><span className="ip-addr">{alert.srcIp}</span></td>
                <td className="cell-ip nowrap"><span className="ip-addr">{alert.destIp}</span></td>
                <td className="cell-system">
                  {alert.systems.map(sys => <span key={sys} className="sys-tag">{sys}</span>)}
                </td>
                <td className="cell-fidelity">
                  <div className="fidelity-wrapper">
                    <div className="fidelity-bar-bg-full">
                      <div className={`fidelity-bar-fill fill-${alert.sev.toLowerCase()}`} style={{ width: `${alert.fidelity}%` }}></div>
                    </div>
                    <span className="fidelity-text">{alert.fidelity}%</span>
                  </div>
                </td>
                <td className="cell-cvss">
                  <span className={`cvss-text text-${alert.sev.toLowerCase()}`}>{alert.cvss.toFixed(1)}</span>
                </td>
                <td className="cell-mitre">
                  <span className="mitre-pill" title={alert.mitreFull}>{alert.mitre}</span>
                </td>
                <td className="cell-time">
                  <div className="time-rel">{alert.timeRelative}</div>
                  <div className="time-abs">{alert.timeAbs}</div>
                </td>
                <td className="cell-status">
                  <span className={`status-pill stat-${alert.status.replace(' +', 'pos').toLowerCase()}`}>{alert.status}</span>
                </td>
                <td className="cell-actions-full">
                  <button className="kebab-btn"><MoreVertical size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AlertDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
