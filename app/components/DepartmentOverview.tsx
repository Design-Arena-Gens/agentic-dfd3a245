'use client';

import { Department } from '../types';
import { Building2, AlertCircle, Shield } from 'lucide-react';

interface Props {
  departments: Department[];
}

export default function DepartmentOverview({ departments }: Props) {
  const getRiskColor = (risk: Department['riskLevel']) => {
    switch (risk) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
    }
  };

  const getRiskTextColor = (risk: Department['riskLevel']) => {
    switch (risk) {
      case 'critical': return 'text-red-700';
      case 'high': return 'text-orange-700';
      case 'medium': return 'text-yellow-700';
      case 'low': return 'text-green-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Building2 className="w-6 h-6 mr-2 text-hospital-blue" />
        <h2 className="text-2xl font-bold text-gray-800">Department Overview</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="border-2 rounded-lg p-4 hover:shadow-md transition"
            style={{ borderColor: dept.riskLevel === 'low' ? '#10b981' : dept.riskLevel === 'medium' ? '#fbbf24' : dept.riskLevel === 'high' ? '#fb923c' : '#dc2626' }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{dept.name}</h3>
                <p className="text-sm text-gray-600">{dept.head}</p>
              </div>
              {dept.riskLevel === 'low' ? (
                <Shield className="w-6 h-6 text-safe-green" />
              ) : (
                <AlertCircle className={`w-6 h-6 ${getRiskTextColor(dept.riskLevel)}`} />
              )}
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Risk Level</p>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getRiskColor(dept.riskLevel)}`}></div>
                  <span className={`text-sm font-semibold uppercase ${getRiskTextColor(dept.riskLevel)}`}>
                    {dept.riskLevel}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Active Alerts</p>
                <div className="flex items-center justify-center">
                  <span className={`text-2xl font-bold ${dept.activeAlerts > 0 ? 'text-alert-red' : 'text-gray-400'}`}>
                    {dept.activeAlerts}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
