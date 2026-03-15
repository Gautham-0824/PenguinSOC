import { 
  LayoutDashboard, 
  Bell, 
  Hexagon, 
  ArrowUpFromLine, 
  BookOpen, 
  Settings, 
  Bird
} from 'lucide-react';
import type { ViewType } from '../App';
import './Sidebar.css';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="logo-container">
          <Bird size={24} color="#FFF" />
        </div>
        
        <nav className="nav-menu">
          <div 
            className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`} 
            title="Dashboard"
            onClick={() => onViewChange('dashboard')}
          >
            <div className="nav-icon"><LayoutDashboard size={18} /></div>
            <span className="nav-label">Dashboard</span>
          </div>
          
          <div 
            className={`nav-item ${activeView === 'alerts' ? 'active' : ''}`} 
            title="Alerts"
            onClick={() => onViewChange('alerts')}
          >
            <div className="nav-icon"><Bell size={18} /></div>
            <span className="nav-label">Alerts</span>
            <span className="badge">142</span>
          </div>
          
          <div 
            className={`nav-item ${activeView === 'incidents' ? 'active' : ''}`} 
            title="Incidents"
            onClick={() => onViewChange('incidents')}
          >
            <div className="nav-icon"><Hexagon size={18} /></div>
            <span className="nav-label">Incidents</span>
          </div>
          
          <div 
            className={`nav-item ${activeView === 'ingestion' ? 'active' : ''}`} 
            title="Log Ingestion"
            onClick={() => onViewChange('ingestion')}
          >
            <div className="nav-icon"><ArrowUpFromLine size={18} /></div>
            <span className="nav-label">Log Ingestion</span>
          </div>
          
          <div 
            className={`nav-item ${activeView === 'playbooks' ? 'active' : ''}`} 
            title="Playbooks"
            onClick={() => onViewChange('playbooks')}
          >
            <div className="nav-icon"><BookOpen size={18} /></div>
            <span className="nav-label">Playbooks</span>
          </div>
          
          <div className="divider" style={{ width: 'calc(100% - 32px)' }}></div>
          
          <div 
            className={`nav-item ${activeView === 'settings' ? 'active' : ''}`} 
            title="Settings"
            onClick={() => onViewChange('settings')}
          >
            <div className="nav-icon"><Settings size={18} /></div>
            <span className="nav-label">Settings</span>
          </div>
        </nav>
      </div>
      
      <div className="sidebar-bottom">
        <div className="divider" style={{ width: '100%', marginBottom: '16px', alignSelf: 'center' }}></div>
        <div className="avatar-container" title="Gautham M.">
          <div className="avatar-wrapper">
            <div className="avatar">GM</div>
            <div className="status-dot"></div>
          </div>
          <div className="analyst-info">
            <span className="analyst-name">Gautham M.</span>
            <span className="analyst-role">SOC Analyst</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
