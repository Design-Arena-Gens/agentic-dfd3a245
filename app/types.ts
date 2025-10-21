export interface SensorData {
  id: string;
  location: string;
  department: string;
  timestamp: Date;
}

export interface AirQualitySensor extends SensorData {
  temperature: number;
  humidity: number;
  co2: number;
  particulateMatter: number;
  microbialCount: number;
  status: 'safe' | 'warning' | 'critical';
}

export interface HandHygieneSensor extends SensorData {
  dispenserId: string;
  usageCount: number;
  complianceRate: number;
  staffMemberId?: string;
  status: 'compliant' | 'non-compliant';
}

export interface Alert {
  id: string;
  type: 'air_quality' | 'hand_hygiene' | 'outbreak' | 'system';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  location: string;
  department: string;
  timestamp: Date;
  assignedTo: string[];
  status: 'active' | 'acknowledged' | 'resolved';
  agentAction?: string;
}

export interface Department {
  id: string;
  name: string;
  head: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  activeAlerts: number;
}

export interface AgentAction {
  id: string;
  timestamp: Date;
  action: string;
  reasoning: string;
  impact: string;
  alertId?: string;
}
