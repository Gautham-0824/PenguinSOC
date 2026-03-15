import { ChevronDown, ArrowRight, MoreVertical, ChevronsUpDown, Download, ArrowLeft, ArrowRight as ArrowRightIcon } from 'lucide-react';
import './AlertTable.css';

const mockAlerts = [
  {
    id: '#A4F2',
    sev: 'CRITICAL',
    eventTitle: 'Brute Force Attempt',
    eventSub: 'SSH · 47 signals',
    srcIp: '192.168.1.42',
    destIp: '10.0.0.1',
    systems: ['EDR', 'Firewall'],
    fidelity: 94,
    timeRelative: '2 min ago',
    timeAbs: '14:23:01',
    status: 'Open',
  },
  {
    id: '#B981',
    sev: 'HIGH',
    eventTitle: 'Data Exfiltration',
    eventSub: 'S3 Bucket · 2GB',
    srcIp: '10.0.4.15',
    destIp: '198.51.100.2',
    systems: ['CloudTrail'],
    fidelity: 85,
    timeRelative: '14 min ago',
    timeAbs: '14:11:05',
    status: 'Investigating',
  },
  {
    id: '#C105',
    sev: 'MEDIUM',
    eventTitle: 'Lateral Movement',
    eventSub: 'SMB · Admin Share',
    srcIp: '10.0.2.19',
    destIp: '10.0.1.5',
    systems: ['EDR'],
    fidelity: 62,
    timeRelative: '1 hr ago',
    timeAbs: '13:22:15',
    status: 'Resolved',
  },
  {
    id: '#D442',
    sev: 'LOW',
    eventTitle: 'Anomalous Login',
    eventSub: 'VPN · New Location',
    srcIp: '203.0.113.4',
    destIp: '10.0.0.1',
    systems: ['IAM'],
    fidelity: 41,
    timeRelative: '3 hrs ago',
    timeAbs: '11:15:00',
    status: 'False +',
  }
];

interface AlertTableProps {
  onRowClick?: () => void;
}

export function AlertTable({ onRowClick }: AlertTableProps) {
  return (
    <div className="alert-table-container">
      {/* HEADER & FILTERS */}
      <div className="table-header-row">
        <h2 className="table-title">LIVE ALERTS</h2>
        <div className="right-controls">
          <div className="filter-pills">
            <button className="filter-pill active">All 4231</button>
            <button className="filter-pill"><span className="dot dot-critical"></span> Critical 48</button>
            <button className="filter-pill"><span className="dot dot-high"></span> High 94</button>
            <button className="filter-pill"><span className="dot dot-medium"></span> Medium 201</button>
            <button className="filter-pill"><span className="dot dot-low"></span> Low 888</button>
            <button className="filter-pill"><span className="dot dot-resolved"></span> Resolved</button>
          </div>
          
          <div className="sort-export">
            <button className="ghost-button sort-btn">Fidelity <ChevronDown size={14} /></button>
            <button className="ghost-button export-btn"><Download size={14} /> Export CSV</button>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table className="alerts-table">
          <thead>
            <tr>
              <th>SEV <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>ID <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>EVENT <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>SOURCE <ArrowRight size={10} /> DEST <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>SYSTEM <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>FIDELITY <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>TIME <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th>STATUS <ChevronsUpDown size={12} className="sort-icon" /></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {mockAlerts.map(alert => (
              <tr 
                key={alert.id} 
                className={`alert-row row-${alert.sev.toLowerCase()}`}
                onClick={onRowClick}
                style={{ cursor: 'pointer' }}
              >
                <td className="cell-sev">
                  <span className={`sev-badge badge-${alert.sev.toLowerCase()}`}>{alert.sev}</span>
                </td>
                <td className="cell-id">{alert.id}</td>
                <td className="cell-event">
                  <div className="event-title">{alert.eventTitle}</div>
                  <div className="event-sub">{alert.eventSub}</div>
                </td>
                <td className="cell-ip nowrap" title={`${alert.srcIp} → ${alert.destIp}`}>
                  <span className="ip-addr">{alert.srcIp}</span>
                  <ArrowRight size={10} className="ip-arrow" />
                  <span className="ip-addr">{alert.destIp}</span>
                </td>
                <td className="cell-system">
                  {alert.systems.map(sys => <span key={sys} className="sys-tag">{sys}</span>)}
                </td>
                <td className="cell-fidelity">
                  <div className="fidelity-wrapper">
                    <div className="fidelity-bar-bg">
                      <div className={`fidelity-bar-fill fill-${alert.sev.toLowerCase()}`} style={{ width: `${alert.fidelity}%` }}></div>
                    </div>
                    <span className="fidelity-text">{alert.fidelity}%</span>
                  </div>
                </td>
                <td className="cell-time">
                  <div className="time-rel">{alert.timeRelative}</div>
                  <div className="time-abs">{alert.timeAbs}</div>
                </td>
                <td className="cell-status">
                  <span className={`status-pill stat-${alert.status.replace(' +', 'pos').toLowerCase()}`}>{alert.status}</span>
                </td>
                <td className="cell-actions">
                  <button className="view-btn">View <ArrowRight size={12} /></button>
                  <button className="kebab-btn"><MoreVertical size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="pagination-row">
        <span className="pagination-info">Showing 1–25 of 4,231 alerts</span>
        <div className="pagination-controls">
          <button className="page-btn"><ArrowLeft size={14} /> Prev</button>
          <button className="page-num active">1</button>
          <button className="page-num">2</button>
          <button className="page-num">3</button>
          <span className="page-ellipsis">...</span>
          <button className="page-num">169</button>
          <button className="page-btn">Next <ArrowRightIcon size={14} /></button>
        </div>
      </div>
    </div>
  );
}
