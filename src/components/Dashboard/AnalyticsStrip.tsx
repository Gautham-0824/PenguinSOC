import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './AnalyticsStrip.css';

const areaData = [
  { time: '00:00', total: 120, threats: 10 },
  { time: '02:00', total: 132, threats: 15 },
  { time: '04:00', total: 101, threats: 8 },
  { time: '06:00', total: 145, threats: 12 },
  { time: '08:00', total: 320, threats: 45 },
  { time: '10:00', total: 450, threats: 80 },
  { time: '12:00', total: 540, threats: 95 },
  { time: '14:00', total: 610, threats: 142 },
  { time: '16:00', total: 430, threats: 60 },
  { time: '18:00', total: 280, threats: 30 },
  { time: '20:00', total: 190, threats: 20 },
  { time: '22:00', total: 150, threats: 14 },
];

const pieData = [
  { name: 'Brute Force', value: 1845, color: '#FF3B3B' },
  { name: 'Data Exfiltration', value: 920, color: '#FF8C42' },
  { name: 'Lateral Movement', value: 642, color: '#FFB627' },
  { name: 'Anomalous Behavior', value: 512, color: '#4DA6FF' },
  { name: 'Unknown', value: 312, color: '#6B8099' },
];

const topActors = [
  { rank: 1, ip: '192.168.1.42', country: '🇷🇺 Russia', count: 842, percent: 100 },
  { rank: 2, ip: '10.0.4.15', country: '🇨🇳 China', count: 621, percent: 74 },
  { rank: 3, ip: '185.15.59.2', country: '🇰🇵 North Korea', count: 412, percent: 49 },
  { rank: 4, ip: '203.0.113.4', country: '🇮🇷 Iran', count: 298, percent: 35 },
  { rank: 5, ip: '198.51.100.2', country: '🇺🇸 United States', count: 184, percent: 22 },
];

export function AnalyticsStrip() {
  return (
    <div className="analytics-strip">
      
      {/* PANEL 1: ALERTS OVER 24H */}
      <div className="analytics-panel">
        <h3 className="panel-title">ALERTS OVER 24H</h3>
        <div className="chart-container-area">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--low-blue)" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="var(--low-blue)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--critical-red)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--critical-red)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--divider)" />
              <XAxis dataKey="time" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)', borderRadius: '6px' }}
                itemStyle={{ color: 'var(--text-primary)', fontSize: '12px' }}
                labelStyle={{ color: 'var(--text-secondary)', marginBottom: '4px', fontSize: '11px' }}
              />
              <Area type="monotone" dataKey="total" name="Total Alerts" stroke="var(--low-blue)" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={2} />
              <Area type="monotone" dataKey="threats" name="Confirmed Threats" stroke="var(--critical-red)" fillOpacity={1} fill="url(#colorThreats)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PANEL 2: THREAT CATEGORIES */}
      <div className="analytics-panel category-panel">
        <h3 className="panel-title">THREAT CATEGORIES</h3>
        <div className="chart-container-pie">
          <div className="pie-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)', borderRadius: '6px' }}
                  itemStyle={{ color: 'var(--text-primary)', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pie-center-text">
              <div className="pie-total">4,231</div>
              <div className="pie-label">TOTAL</div>
            </div>
          </div>
          <div className="pie-legend">
            {pieData.map(item => (
              <div className="legend-item" key={item.name}>
                <div className="legend-label">
                  <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
                  {item.name}
                </div>
                <div className="legend-value">{item.value.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PANEL 3: TOP THREAT ACTORS */}
      <div className="analytics-panel">
        <h3 className="panel-title">TOP THREAT ACTORS</h3>
        <div className="actors-list">
          {topActors.map((actor, idx) => (
            <div className="actor-row" key={idx}>
              <div className="actor-rank">{actor.rank}</div>
              <div className="actor-details">
                <div className="actor-info">
                  <span className="actor-ip">{actor.ip}</span>
                  <span className="actor-country">{actor.country}</span>
                  <span className="actor-count">{actor.count}</span>
                </div>
                <div className="actor-bar-bg">
                  <div className="actor-bar-fill" style={{ width: `${actor.percent}%`, backgroundColor: actor.rank === 1 ? 'var(--critical-red)' : 'var(--high-orange)' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
