export type ProjectType = 'roads' | 'water' | 'telecom' | 'power'
export type ProjectStatus = 'active' | 'planned' | 'completed' | 'conflict'

export interface Project {
  id: string
  title: string
  department: string
  type: ProjectType
  status: ProjectStatus
  startDate: string
  endDate: string
  coordinates: { x: number; y: number }
  area: { width: number; height: number }
  budget: number
  progress: number
  description: string
}

export interface Conflict {
  id: string
  projectIds: [string, string]
  type: 'spatial' | 'temporal' | 'both'
  severity: 'low' | 'medium' | 'high' | 'critical'
  description: string
  detectedAt: string
  resolved: boolean
}

export interface AuditLog {
  id: string
  timestamp: string
  department: string
  action: string
  status: 'success' | 'warning' | 'error' | 'pending'
  projectId: string
  projectTitle: string
  hash: string
  previousHash: string
  user: string
}

export const departments = [
  { id: 'roads', name: 'Department of Roads & Highways', color: 'project-roads' },
  { id: 'water', name: 'Water & Sewage Authority', color: 'project-water' },
  { id: 'telecom', name: 'Telecommunications Division', color: 'project-telecom' },
  { id: 'power', name: 'Power & Energy Department', color: 'project-power' },
]

export const mockProjects: Project[] = [
  {
    id: 'proj-001',
    title: 'Main Street Expansion',
    department: 'Department of Roads & Highways',
    type: 'roads',
    status: 'active',
    startDate: '2026-01-15',
    endDate: '2026-06-30',
    coordinates: { x: 35, y: 25 },
    area: { width: 18, height: 8 },
    budget: 2500000,
    progress: 45,
    description: 'Expanding Main Street from 4 lanes to 6 lanes with dedicated bike lanes.'
  },
  {
    id: 'proj-002',
    title: 'Downtown Water Main Upgrade',
    department: 'Water & Sewage Authority',
    type: 'water',
    status: 'active',
    startDate: '2026-02-01',
    endDate: '2026-08-15',
    coordinates: { x: 55, y: 40 },
    area: { width: 12, height: 15 },
    budget: 1800000,
    progress: 30,
    description: 'Replacing aging water infrastructure in the downtown core.'
  },
  {
    id: 'proj-003',
    title: '5G Network Deployment - Zone A',
    department: 'Telecommunications Division',
    type: 'telecom',
    status: 'active',
    startDate: '2026-01-01',
    endDate: '2026-04-30',
    coordinates: { x: 20, y: 55 },
    area: { width: 20, height: 12 },
    budget: 3200000,
    progress: 75,
    description: 'Installing 5G towers and fiber backbone in Zone A.'
  },
  {
    id: 'proj-004',
    title: 'Smart Grid Implementation',
    department: 'Power & Energy Department',
    type: 'power',
    status: 'planned',
    startDate: '2026-04-01',
    endDate: '2026-12-31',
    coordinates: { x: 70, y: 20 },
    area: { width: 15, height: 18 },
    budget: 5500000,
    progress: 0,
    description: 'Implementing smart grid technology across the eastern district.'
  },
  {
    id: 'proj-005',
    title: 'Riverside Bridge Renovation',
    department: 'Department of Roads & Highways',
    type: 'roads',
    status: 'conflict',
    startDate: '2026-03-01',
    endDate: '2026-09-15',
    coordinates: { x: 45, y: 35 },
    area: { width: 10, height: 6 },
    budget: 4200000,
    progress: 10,
    description: 'Complete renovation of the historic Riverside Bridge.'
  },
  {
    id: 'proj-006',
    title: 'Sewage Treatment Plant Expansion',
    department: 'Water & Sewage Authority',
    type: 'water',
    status: 'conflict',
    startDate: '2026-02-15',
    endDate: '2026-11-30',
    coordinates: { x: 48, y: 38 },
    area: { width: 8, height: 10 },
    budget: 8900000,
    progress: 5,
    description: 'Expanding sewage treatment capacity by 40%.'
  },
  {
    id: 'proj-007',
    title: 'Underground Cable Network',
    department: 'Telecommunications Division',
    type: 'telecom',
    status: 'completed',
    startDate: '2025-06-01',
    endDate: '2026-01-15',
    coordinates: { x: 15, y: 70 },
    area: { width: 25, height: 10 },
    budget: 2100000,
    progress: 100,
    description: 'Underground fiber optic network in the industrial zone.'
  },
  {
    id: 'proj-008',
    title: 'Solar Panel Installation',
    department: 'Power & Energy Department',
    type: 'power',
    status: 'active',
    startDate: '2026-01-20',
    endDate: '2026-05-30',
    coordinates: { x: 75, y: 60 },
    area: { width: 14, height: 16 },
    budget: 6700000,
    progress: 55,
    description: 'Installing solar panels on municipal buildings.'
  },
]

export const mockConflicts: Conflict[] = [
  {
    id: 'conf-001',
    projectIds: ['proj-005', 'proj-006'],
    type: 'both',
    severity: 'critical',
    description: 'Riverside Bridge Renovation overlaps with Sewage Treatment Plant Expansion in both location and timeline. Both projects affect the same underground infrastructure zone.',
    detectedAt: '2026-03-18T14:23:00Z',
    resolved: false
  },
  {
    id: 'conf-002',
    projectIds: ['proj-001', 'proj-002'],
    type: 'temporal',
    severity: 'medium',
    description: 'Main Street Expansion and Downtown Water Main Upgrade have overlapping timelines. Coordinate to avoid traffic disruption.',
    detectedAt: '2026-03-15T09:45:00Z',
    resolved: false
  },
  {
    id: 'conf-003',
    projectIds: ['proj-003', 'proj-007'],
    type: 'spatial',
    severity: 'low',
    description: '5G Network Deployment may need to use existing underground cable routes. Coordination recommended.',
    detectedAt: '2026-02-28T16:12:00Z',
    resolved: true
  },
]

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'audit-001',
    timestamp: '2026-03-21T10:15:23Z',
    department: 'Department of Roads & Highways',
    action: 'Project Submitted',
    status: 'success',
    projectId: 'proj-005',
    projectTitle: 'Riverside Bridge Renovation',
    hash: '8f14e45f...a2d7c5b9',
    previousHash: '7c9e1a3b...f8d2e6c4',
    user: 'john.smith@city.gov'
  },
  {
    id: 'audit-002',
    timestamp: '2026-03-21T10:15:45Z',
    department: 'System',
    action: 'Conflict Detected',
    status: 'warning',
    projectId: 'proj-005',
    projectTitle: 'Riverside Bridge Renovation',
    hash: '3a7b2c1d...e9f8g6h5',
    previousHash: '8f14e45f...a2d7c5b9',
    user: 'system@uccp.gov'
  },
  {
    id: 'audit-003',
    timestamp: '2026-03-20T16:42:11Z',
    department: 'Power & Energy Department',
    action: 'Project Updated',
    status: 'success',
    projectId: 'proj-008',
    projectTitle: 'Solar Panel Installation',
    hash: '5d8c7a6b...2f1e4d3c',
    previousHash: '9e8f7a6b...4c3d2e1f',
    user: 'sarah.chen@city.gov'
  },
  {
    id: 'audit-004',
    timestamp: '2026-03-20T14:30:55Z',
    department: 'Water & Sewage Authority',
    action: 'Project Submitted',
    status: 'success',
    projectId: 'proj-006',
    projectTitle: 'Sewage Treatment Plant Expansion',
    hash: '2b4a6c8d...e1f3g5h7',
    previousHash: '5d8c7a6b...2f1e4d3c',
    user: 'mike.johnson@city.gov'
  },
  {
    id: 'audit-005',
    timestamp: '2026-03-20T14:31:12Z',
    department: 'System',
    action: 'Conflict Detected',
    status: 'error',
    projectId: 'proj-006',
    projectTitle: 'Sewage Treatment Plant Expansion',
    hash: '1c3b5a7d...9e2f4g6h',
    previousHash: '2b4a6c8d...e1f3g5h7',
    user: 'system@uccp.gov'
  },
  {
    id: 'audit-006',
    timestamp: '2026-03-19T09:22:33Z',
    department: 'Telecommunications Division',
    action: 'Project Completed',
    status: 'success',
    projectId: 'proj-007',
    projectTitle: 'Underground Cable Network',
    hash: '4d6e8f0a...1b2c3d4e',
    previousHash: '1c3b5a7d...9e2f4g6h',
    user: 'alex.wong@city.gov'
  },
  {
    id: 'audit-007',
    timestamp: '2026-03-18T11:45:00Z',
    department: 'Department of Roads & Highways',
    action: 'Progress Updated',
    status: 'success',
    projectId: 'proj-001',
    projectTitle: 'Main Street Expansion',
    hash: '6f8a0c2e...4g5h6i7j',
    previousHash: '4d6e8f0a...1b2c3d4e',
    user: 'john.smith@city.gov'
  },
  {
    id: 'audit-008',
    timestamp: '2026-03-17T15:10:22Z',
    department: 'Power & Energy Department',
    action: 'Project Approved',
    status: 'pending',
    projectId: 'proj-004',
    projectTitle: 'Smart Grid Implementation',
    hash: '8h0j2l4n...6p8r0t2v',
    previousHash: '6f8a0c2e...4g5h6i7j',
    user: 'director@city.gov'
  },
]

export function generateHash(): string {
  const chars = '0123456789abcdef'
  let hash = ''
  for (let i = 0; i < 8; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)]
  }
  hash += '...'
  for (let i = 0; i < 8; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)]
  }
  return hash
}

export function getProjectTypeColor(type: ProjectType): string {
  const colors = {
    roads: 'bg-project-roads',
    water: 'bg-project-water',
    telecom: 'bg-project-telecom',
    power: 'bg-project-power',
  }
  return colors[type]
}

export function getProjectTypeBorderColor(type: ProjectType): string {
  const colors = {
    roads: 'border-project-roads',
    water: 'border-project-water',
    telecom: 'border-project-telecom',
    power: 'border-project-power',
  }
  return colors[type]
}

export function getStatusColor(status: ProjectStatus): string {
  const colors = {
    active: 'text-neon-cyan',
    planned: 'text-neon-amber',
    completed: 'text-neon-emerald',
    conflict: 'text-destructive',
  }
  return colors[status]
}

export function getSeverityColor(severity: Conflict['severity']): string {
  const colors = {
    low: 'text-muted-foreground',
    medium: 'text-neon-amber',
    high: 'text-neon-rose',
    critical: 'text-destructive',
  }
  return colors[severity]
}

export function getSeverityBgColor(severity: Conflict['severity']): string {
  const colors = {
    low: 'bg-muted',
    medium: 'bg-neon-amber/20',
    high: 'bg-neon-rose/20',
    critical: 'bg-destructive/20',
  }
  return colors[severity]
}
