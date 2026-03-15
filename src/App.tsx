import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './pages/Dashboard';
import { Alerts } from './pages/Alerts';
import { Incidents } from './pages/Incidents';
import { LogIngestion } from './pages/LogIngestion';
import { Playbooks } from './pages/Playbooks';
import { Settings } from './pages/Settings';
import './App.css';
import './Animations.css';

export type ViewType = 'dashboard' | 'alerts' | 'incidents' | 'ingestion' | 'playbooks' | 'settings';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  return (
    <div className="app-container">
      <Sidebar activeView={currentView} onViewChange={setCurrentView} />
      <div className="main-wrapper">
        <Topbar />
        <main className="content-area">
          <div className="page-enter" key={currentView}>
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'alerts' && <Alerts />}
            {currentView === 'incidents' && <Incidents />}
            {currentView === 'ingestion' && <LogIngestion />}
            {currentView === 'playbooks' && <Playbooks />}
            {currentView === 'settings' && <Settings />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
