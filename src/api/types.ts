// src/api/types.ts

export interface Alert {
  id: string                    // "#A4F2"
  event_type: string            // "Brute Force Attempt"
  source_ip: string             // "192.168.1.42"
  dest_ip: string               // "10.0.0.1"
  system: string[]              // ["EDR", "Firewall"]
  fidelity_score: number        // 94
  cvss: number                  // 9.1
  mitre_tag: string             // "T1110"
  time: string                  // "2 min ago"
  timestamp: string             // "14:23:01"
  status: 'Open' | 'Investigating' | 'Resolved' | 'False+'
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
}

export interface AlertDetail extends Alert {
  correlated_events: CorrelatedEvent[]
  playbook: Playbook | null
}

export interface CorrelatedEvent {
  id: string
  timestamp: string
  event_name: string
  system: string
  description: string
  raw_log: object
}

export interface Playbook {
  playbook_title: string
  estimated_time: string
  steps: PlaybookStep[]
  containment_summary: string
}

export interface PlaybookStep {
  step_number: number
  title: string
  description: string
  command: string | null
  completed: boolean
}

export interface Incident {
  incident_id: string           // "INC-001"
  title: string
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  threat_actor_ip: string
  affected_systems: string[]
  signal_count: number
  confidence: number            // 0-100
  cvss_score: number
  mitre_tags: string[]
  started_at: string
  playbook_status: 'generated' | 'generating' | 'pending'
}

export interface DashboardMetrics {
  total_alerts: number
  critical_high: number
  avg_fidelity: number
  mttr_minutes: number
  pipeline_status: {
    fastapi: boolean
    elasticsearch: boolean
    pyod: boolean
    ollama: boolean
  }
}