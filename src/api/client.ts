// src/api/client.ts

import type { 
  Alert, AlertDetail, Incident, 
  DashboardMetrics, Playbook 
} from './types'

const BASE = 'http://localhost:8000/api'

// ── MOCK DATA (use until Shreyas's API is ready) ──

const MOCK_ALERTS: Alert[] = [
  {
    id: '#A4F2',
    event_type: 'Brute Force Attempt',
    source_ip: '192.168.1.42',
    dest_ip: '10.0.0.1',
    system: ['EDR', 'Firewall'],
    fidelity_score: 94,
    cvss: 9.1,
    mitre_tag: 'T1110',
    time: '2 min ago',
    timestamp: '14:23:01',
    status: 'Open',
    severity: 'CRITICAL'
  },
  {
    id: '#B981',
    event_type: 'Data Exfiltration',
    source_ip: '10.0.4.15',
    dest_ip: '198.51.100.2',
    system: ['CloudTrail'],
    fidelity_score: 85,
    cvss: 7.2,
    mitre_tag: 'T1048',
    time: '14 min ago',
    timestamp: '14:11:05',
    status: 'Investigating',
    severity: 'HIGH'
  },
  {
    id: '#C105',
    event_type: 'Lateral Movement',
    source_ip: '10.0.2.19',
    dest_ip: '10.0.1.5',
    system: ['EDR'],
    fidelity_score: 62,
    cvss: 5.5,
    mitre_tag: 'T1021',
    time: '1 hr ago',
    timestamp: '13:22:15',
    status: 'Resolved',
    severity: 'MEDIUM'
  },
  {
    id: '#D442',
    event_type: 'Anomalous Login',
    source_ip: '203.0.113.4',
    dest_ip: '10.0.0.1',
    system: ['IAM'],
    fidelity_score: 41,
    cvss: 3.1,
    mitre_tag: 'T1078',
    time: '3 hrs ago',
    timestamp: '11:15:00',
    status: 'False+',
    severity: 'LOW'
  }
]

const MOCK_METRICS: DashboardMetrics = {
  total_alerts: 4231,
  critical_high: 142,
  avg_fidelity: 87.4,
  mttr_minutes: 4.2,
  pipeline_status: {
    fastapi: true,
    elasticsearch: true,
    pyod: true,
    ollama: true
  }
}

// ── Toggle this to false when backend is ready ──
const USE_MOCK = true

// ── API FUNCTIONS ──

export async function getMetrics(): Promise<DashboardMetrics> {
  if (USE_MOCK) return MOCK_METRICS
  const res = await fetch(`${BASE}/metrics`)
  return res.json()
}

export async function getAlerts(params?: {
  severity?: string
  page?: number
  limit?: number
}): Promise<{ alerts: Alert[], total: number }> {
  if (USE_MOCK) return { 
    alerts: MOCK_ALERTS, 
    total: 4231 
  }
  const q = new URLSearchParams(params as any)
  const res = await fetch(`${BASE}/alerts?${q}`)
  return res.json()
}

export async function getAlertDetail(
  id: string
): Promise<AlertDetail> {
  if (USE_MOCK) return {
    ...MOCK_ALERTS[0],
    correlated_events: [
      {
        id: 'E001',
        timestamp: '14:09:32',
        event_name: 'Failed SSH Login',
        system: 'EDR',
        description: '47th attempt from same IP',
        raw_log: { src: '192.168.1.42', attempts: 47 }
      },
      {
        id: 'E002', 
        timestamp: '14:15:44',
        event_name: 'Firewall Block',
        system: 'Firewall',
        description: 'Outbound blocked to C2 server',
        raw_log: { action: 'BLOCK', port: 4444 }
      },
      {
        id: 'E003',
        timestamp: '14:22:11',
        event_name: 'Privilege Escalation Attempt',
        system: 'IAM',
        description: 'sudo attempt by unknown user',
        raw_log: { user: 'unknown', cmd: 'sudo su' }
      }
    ],
    playbook: {
      playbook_title: 'Brute Force SSH Response',
      estimated_time: '30 minutes',
      containment_summary: 'Isolate host and reset credentials',
      steps: [
        {
          step_number: 1,
          title: 'Isolate affected endpoint',
          description: 'Block IP 192.168.1.42 at firewall immediately',
          command: "firewall-cmd --add-rich-rule 'rule family=ipv4 source address=192.168.1.42 drop'",
          completed: false
        },
        {
          step_number: 2,
          title: 'Reset compromised credentials',
          description: 'Force password reset for all affected accounts',
          command: null,
          completed: false
        },
        {
          step_number: 3,
          title: 'Preserve forensic evidence',
          description: 'Capture memory dump before any changes',
          command: 'lime-forensics --output /evidence/mem_dump.lime',
          completed: false
        }
      ]
    }
  }
  const res = await fetch(`${BASE}/alerts/${id}`)
  return res.json()
}

export async function getIncidents(): Promise<Incident[]> {
  if (USE_MOCK) return [
    {
      incident_id: 'INC-001',
      title: 'Brute Force Campaign',
      severity: 'CRITICAL',
      threat_actor_ip: '192.168.1.42',
      affected_systems: ['EDR', 'IAM', 'Firewall'],
      signal_count: 142,
      confidence: 94,
      cvss_score: 9.1,
      mitre_tags: ['T1110', 'T1078'],
      started_at: 'Started 47 min ago',
      playbook_status: 'generated'
    },
    {
      incident_id: 'INC-002',
      title: 'S3 Data Exfiltration',
      severity: 'HIGH',
      threat_actor_ip: '198.51.100.2',
      affected_systems: ['CloudTrail', 'DLP'],
      signal_count: 84,
      confidence: 88,
      cvss_score: 7.4,
      mitre_tags: ['T1048'],
      started_at: 'Started 2 hrs ago',
      playbook_status: 'generating'
    }
  ]
  const res = await fetch(`${BASE}/incidents`)
  return res.json()
}

export async function submitFeedback(
  alertId: string, 
  isFalsePositive: boolean
): Promise<void> {
  if (USE_MOCK) {
    console.log('Feedback:', alertId, isFalsePositive)
    return
  }
  await fetch(`${BASE}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      alert_id: alertId, 
      is_false_positive: isFalsePositive 
    })
  })
}

export async function ingestLogs(file: File): Promise<{
  events_count: number
  anomalies_found: number
  status: string
}> {
  if (USE_MOCK) return {
    events_count: 1247,
    anomalies_found: 23,
    status: 'complete'
  }
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(`${BASE}/ingest`, {
    method: 'POST',
    body: form
  })
  return res.json()
}