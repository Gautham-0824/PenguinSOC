// src/utils/severity.ts

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'

export const severityColor = (s: Severity) => ({
  CRITICAL: '#FF3B3B',
  HIGH:     '#FF8C42',
  MEDIUM:   '#FFB627',
  LOW:      '#4DA6FF'
}[s])

export const severityBg = (s: Severity) => ({
  CRITICAL: 'rgba(255,59,59,0.15)',
  HIGH:     'rgba(255,140,66,0.15)',
  MEDIUM:   'rgba(255,182,39,0.15)',
  LOW:      'rgba(77,166,255,0.15)'
}[s])

export const severityBorder = (s: Severity) => ({
  CRITICAL: '#FF3B3B',
  HIGH:     '#FF8C42',
  MEDIUM:   '#FFB627',
  LOW:      '#4DA6FF'
}[s])