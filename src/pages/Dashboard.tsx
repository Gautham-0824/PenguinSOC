import { useState } from 'react';
import { MetricCards } from '../components/Dashboard/MetricCards';
import { AlertTable } from '../components/Dashboard/AlertTable';
import { ThreatPanel } from '../components/Dashboard/ThreatPanel';
import { AnalyticsStrip } from '../components/Dashboard/AnalyticsStrip';
import { AlertDrawer } from '../components/AlertDrawer';
import './Dashboard.css';

export function Dashboard() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  return (
    <div className="dashboard-container">
      {/* SECTION A: METRIC CARDS ROW */}
      <MetricCards />

      {/* SECTION B: TWO COLUMN MAIN VIEW */}
      <div className="main-view">
        <div className="left-column">
          <AlertTable onRowClick={() => setIsDrawerOpen(true)} />
        </div>
        <div className="right-column">
          <ThreatPanel />
        </div>
      </div>

      {/* SECTION C: ANALYTICS STRIP */}
      <AnalyticsStrip />
      
      <AlertDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
}
