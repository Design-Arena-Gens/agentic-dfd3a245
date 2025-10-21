import { Alert, AgentAction, AirQualitySensor, HandHygieneSensor } from '../types';

export class AutonomousAgentSystem {
  private alertThresholds = {
    airQuality: {
      temperature: { min: 20, max: 24 },
      humidity: { min: 30, max: 60 },
      co2: { max: 1000 },
      particulateMatter: { max: 35 },
      microbialCount: { max: 500 }
    },
    handHygiene: {
      complianceRate: { min: 95 }
    }
  };

  analyzeAirQuality(sensor: AirQualitySensor): Alert | null {
    const issues: string[] = [];
    let severity: Alert['severity'] = 'low';

    if (sensor.temperature < this.alertThresholds.airQuality.temperature.min ||
        sensor.temperature > this.alertThresholds.airQuality.temperature.max) {
      issues.push(`Temperature ${sensor.temperature}°C outside optimal range`);
      severity = 'medium';
    }

    if (sensor.humidity < this.alertThresholds.airQuality.humidity.min ||
        sensor.humidity > this.alertThresholds.airQuality.humidity.max) {
      issues.push(`Humidity ${sensor.humidity}% outside optimal range`);
      severity = severity === 'medium' ? 'high' : 'medium';
    }

    if (sensor.co2 > this.alertThresholds.airQuality.co2.max) {
      issues.push(`CO2 levels elevated at ${sensor.co2} ppm`);
      severity = 'high';
    }

    if (sensor.particulateMatter > this.alertThresholds.airQuality.particulateMatter.max) {
      issues.push(`Particulate matter at ${sensor.particulateMatter} µg/m³`);
      severity = 'high';
    }

    if (sensor.microbialCount > this.alertThresholds.airQuality.microbialCount.max) {
      issues.push(`Microbial count elevated at ${sensor.microbialCount} CFU/m³`);
      severity = 'critical';
    }

    if (issues.length === 0) return null;

    const assignedTo = this.determineEscalation(severity, sensor.department);

    return {
      id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'air_quality',
      severity,
      message: `Air quality issues detected in ${sensor.location}: ${issues.join(', ')}`,
      location: sensor.location,
      department: sensor.department,
      timestamp: new Date(),
      assignedTo,
      status: 'active',
      agentAction: this.generateAgentAction(severity, 'air_quality', sensor.location)
    };
  }

  analyzeHandHygiene(sensor: HandHygieneSensor, historicalData: HandHygieneSensor[]): Alert | null {
    if (sensor.complianceRate >= this.alertThresholds.handHygiene.complianceRate.min) {
      return null;
    }

    const severity = sensor.complianceRate < 80 ? 'critical' :
                     sensor.complianceRate < 90 ? 'high' : 'medium';

    const assignedTo = this.determineEscalation(severity, sensor.department);

    return {
      id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'hand_hygiene',
      severity,
      message: `Hand hygiene compliance at ${sensor.complianceRate}% in ${sensor.location} (Target: 95%)`,
      location: sensor.location,
      department: sensor.department,
      timestamp: new Date(),
      assignedTo,
      status: 'active',
      agentAction: this.generateAgentAction(severity, 'hand_hygiene', sensor.location)
    };
  }

  detectOutbreakPatterns(alerts: Alert[]): Alert | null {
    const recentAlerts = alerts.filter(a =>
      new Date().getTime() - a.timestamp.getTime() < 3600000 * 4 // Last 4 hours
    );

    if (recentAlerts.length >= 5) {
      const departments = new Set(recentAlerts.map(a => a.department));

      if (departments.size >= 2) {
        return {
          id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          type: 'outbreak',
          severity: 'critical',
          message: `Potential outbreak pattern detected: ${recentAlerts.length} alerts across ${departments.size} departments`,
          location: 'Multiple Locations',
          department: 'Hospital-wide',
          timestamp: new Date(),
          assignedTo: ['CEO', 'COO', 'Chief Medical Officer', 'Infection Control Team'],
          status: 'active',
          agentAction: 'CRITICAL: Initiating hospital-wide outbreak protocol. Activating emergency response team, increasing monitoring frequency across all departments, and preparing incident report for executive review.'
        };
      }
    }

    return null;
  }

  private determineEscalation(severity: Alert['severity'], department: string): string[] {
    switch (severity) {
      case 'critical':
        return ['CEO', 'COO', `Head of ${department}`, 'Infection Control Team'];
      case 'high':
        return ['COO', `Head of ${department}`, 'Infection Control Team'];
      case 'medium':
        return [`Head of ${department}`, 'Infection Control Team'];
      case 'low':
        return ['Infection Control Team'];
      default:
        return ['Infection Control Team'];
    }
  }

  private generateAgentAction(severity: Alert['severity'], type: string, location: string): string {
    const actions = {
      air_quality: {
        critical: `IMMEDIATE ACTION: Evacuating patients from ${location}, dispatching environmental services team, activating HVAC emergency protocols, and notifying facility management for immediate intervention.`,
        high: `Dispatching maintenance team to ${location}, increasing ventilation, scheduling emergency cleaning, and monitoring adjacent areas for contamination spread.`,
        medium: `Scheduling HVAC inspection for ${location}, adjusting environmental controls, and monitoring situation every 15 minutes.`,
        low: `Logging incident for ${location}, scheduling routine maintenance check, and continuing standard monitoring.`
      },
      hand_hygiene: {
        critical: `URGENT: Sending compliance officers to ${location}, initiating mandatory re-training for staff, installing additional dispensers, and implementing real-time compliance monitoring.`,
        high: `Notifying department supervisors for ${location}, scheduling immediate staff training session, and increasing auditing frequency.`,
        medium: `Sending compliance reminder notifications to ${location} staff, reviewing dispenser placement, and scheduling follow-up audit.`,
        low: `Logging compliance data for ${location} and scheduling routine review.`
      }
    };

    return actions[type as keyof typeof actions]?.[severity] || 'Monitoring situation and preparing response protocols.';
  }

  generateAgentLog(action: string, alertId?: string): AgentAction {
    return {
      id: `action-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      action,
      reasoning: 'Autonomous system analysis based on real-time sensor data and historical patterns',
      impact: 'Proactive intervention to prevent infection spread and ensure patient safety',
      alertId
    };
  }
}

export const agentSystem = new AutonomousAgentSystem();
