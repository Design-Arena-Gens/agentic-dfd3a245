import { AirQualitySensor, HandHygieneSensor, Department, Alert } from '../types';

const departments = ['ICU', 'Emergency', 'Surgery', 'Pediatrics', 'Oncology', 'General Ward'];
const locations = [
  'ICU Room 101', 'ICU Room 102', 'ER Bay 1', 'ER Bay 2', 'OR 1', 'OR 2',
  'Pediatric Ward A', 'Pediatric Ward B', 'Oncology Suite', 'General Ward 3A'
];

export function generateAirQualityData(): AirQualitySensor[] {
  return locations.map((location, index) => {
    const baseTemp = 22 + (Math.random() - 0.5) * 4;
    const baseHumidity = 45 + (Math.random() - 0.5) * 30;
    const baseCO2 = 800 + Math.random() * 400;
    const basePM = 20 + Math.random() * 30;
    const baseMicrobial = 300 + Math.random() * 400;

    const status =
      baseMicrobial > 500 || basePM > 35 || baseCO2 > 1000 ? 'critical' :
      baseTemp < 20 || baseTemp > 24 || baseHumidity < 30 || baseHumidity > 60 ? 'warning' :
      'safe';

    return {
      id: `air-${index}`,
      location,
      department: departments[Math.floor(index / 2) % departments.length],
      timestamp: new Date(),
      temperature: Math.round(baseTemp * 10) / 10,
      humidity: Math.round(baseHumidity),
      co2: Math.round(baseCO2),
      particulateMatter: Math.round(basePM * 10) / 10,
      microbialCount: Math.round(baseMicrobial),
      status
    };
  });
}

export function generateHandHygieneData(): HandHygieneSensor[] {
  return locations.map((location, index) => {
    const complianceRate = 85 + Math.random() * 14;

    return {
      id: `hygiene-${index}`,
      location,
      department: departments[Math.floor(index / 2) % departments.length],
      timestamp: new Date(),
      dispenserId: `DISP-${1000 + index}`,
      usageCount: Math.round(50 + Math.random() * 100),
      complianceRate: Math.round(complianceRate * 10) / 10,
      status: complianceRate >= 95 ? 'compliant' : 'non-compliant'
    };
  });
}

export function generateDepartments(alerts: Alert[]): Department[] {
  return departments.map((name, index) => {
    const deptAlerts = alerts.filter(a => a.department === name && a.status === 'active');
    const riskLevel =
      deptAlerts.some(a => a.severity === 'critical') ? 'critical' :
      deptAlerts.some(a => a.severity === 'high') ? 'high' :
      deptAlerts.length > 2 ? 'medium' :
      'low';

    return {
      id: `dept-${index}`,
      name,
      head: `Dr. ${['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia'][index]}`,
      riskLevel,
      activeAlerts: deptAlerts.length
    };
  });
}
