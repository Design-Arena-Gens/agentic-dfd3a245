'use client';

import { HandHygieneSensor } from '../types';
import { Hand, TrendingUp, AlertCircle } from 'lucide-react';

interface Props {
  sensor: HandHygieneSensor;
}

export default function HandHygieneCard({ sensor }: Props) {
  const getComplianceColor = (rate: number) => {
    if (rate >= 95) return 'text-safe-green';
    if (rate >= 90) return 'text-warning-yellow';
    return 'text-alert-red';
  };

  const getComplianceBgColor = (rate: number) => {
    if (rate >= 95) return 'bg-safe-green';
    if (rate >= 90) return 'bg-warning-yellow';
    return 'bg-alert-red';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border-l-4" style={{ borderLeftColor: sensor.status === 'compliant' ? '#10b981' : '#dc2626' }}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-800">{sensor.location}</h3>
          <p className="text-sm text-gray-500">{sensor.department}</p>
        </div>
        <Hand className={`w-6 h-6 ${sensor.status === 'compliant' ? 'text-safe-green' : 'text-alert-red'}`} />
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Compliance Rate</span>
          <span className={`text-2xl font-bold ${getComplianceColor(sensor.complianceRate)}`}>
            {sensor.complianceRate}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${getComplianceBgColor(sensor.complianceRate)}`}
            style={{ width: `${sensor.complianceRate}%` }}
          ></div>
        </div>
        {sensor.complianceRate < 95 && (
          <div className="flex items-center mt-2 text-xs text-alert-red">
            <AlertCircle className="w-3 h-3 mr-1" />
            Below target (95%)
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-gray-500">Dispenser ID</p>
          <p className="text-sm font-semibold text-gray-800">{sensor.dispenserId}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Usage Count</p>
          <div className="flex items-center">
            <TrendingUp className="w-3 h-3 mr-1 text-hospital-blue" />
            <p className="text-sm font-semibold text-gray-800">{sensor.usageCount}</p>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-400">
          Last updated: {sensor.timestamp.toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
