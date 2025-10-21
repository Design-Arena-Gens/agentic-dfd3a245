'use client';

import { Alert } from '../types';
import { AlertTriangle, Bell, CheckCircle, Clock } from 'lucide-react';

interface Props {
  alerts: Alert[];
  onAcknowledge: (alertId: string) => void;
  onResolve: (alertId: string) => void;
}

export default function AlertsPanel({ alerts, onAcknowledge, onResolve }: Props) {
  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 border-alert-red text-red-800';
      case 'high': return 'bg-orange-100 border-orange-500 text-orange-800';
      case 'medium': return 'bg-yellow-100 border-warning-yellow text-yellow-800';
      case 'low': return 'bg-blue-100 border-blue-500 text-blue-800';
    }
  };

  const getSeverityIcon = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="w-5 h-5" />;
      case 'high': return <AlertTriangle className="w-5 h-5" />;
      case 'medium': return <Bell className="w-5 h-5" />;
      case 'low': return <Bell className="w-4 h-4" />;
    }
  };

  const getStatusBadge = (status: Alert['status']) => {
    switch (status) {
      case 'active':
        return <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">ACTIVE</span>;
      case 'acknowledged':
        return <span className="px-2 py-1 bg-yellow-500 text-white text-xs rounded-full">ACKNOWLEDGED</span>;
      case 'resolved':
        return <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full">RESOLVED</span>;
    }
  };

  const sortedAlerts = [...alerts].sort((a, b) => {
    const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    const statusOrder = { active: 0, acknowledged: 1, resolved: 2 };

    if (a.status !== b.status) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return severityOrder[a.severity] - severityOrder[b.severity];
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Active Alerts & Notifications</h2>
        <div className="flex items-center space-x-2">
          <Bell className="w-6 h-6 text-hospital-blue animate-pulse" />
          <span className="text-sm font-semibold text-gray-600">
            {alerts.filter(a => a.status === 'active').length} Active
          </span>
        </div>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {sortedAlerts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <CheckCircle className="w-12 h-12 mx-auto mb-2 text-safe-green" />
            <p>No alerts at this time</p>
          </div>
        ) : (
          sortedAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`border-l-4 rounded-lg p-4 ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getSeverityIcon(alert.severity)}
                  <span className="font-semibold uppercase text-xs">
                    {alert.severity} - {alert.type.replace('_', ' ')}
                  </span>
                </div>
                {getStatusBadge(alert.status)}
              </div>

              <h3 className="font-semibold mb-2">{alert.message}</h3>

              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div>
                  <span className="font-medium">Location:</span> {alert.location}
                </div>
                <div>
                  <span className="font-medium">Department:</span> {alert.department}
                </div>
              </div>

              <div className="mb-3">
                <p className="text-sm font-medium mb-1">Escalated to:</p>
                <div className="flex flex-wrap gap-1">
                  {alert.assignedTo.map((person, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-white bg-opacity-70 rounded text-xs font-medium"
                    >
                      {person}
                    </span>
                  ))}
                </div>
              </div>

              {alert.agentAction && (
                <div className="mb-3 p-3 bg-white bg-opacity-70 rounded">
                  <p className="text-xs font-semibold mb-1 flex items-center">
                    <span className="w-2 h-2 bg-hospital-blue rounded-full mr-2 animate-pulse"></span>
                    Autonomous Agent Action:
                  </p>
                  <p className="text-xs">{alert.agentAction}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-gray-300">
                <div className="flex items-center text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {alert.timestamp.toLocaleString()}
                </div>
                <div className="flex space-x-2">
                  {alert.status === 'active' && (
                    <button
                      onClick={() => onAcknowledge(alert.id)}
                      className="px-3 py-1 bg-yellow-600 text-white text-xs rounded hover:bg-yellow-700 transition"
                    >
                      Acknowledge
                    </button>
                  )}
                  {alert.status !== 'resolved' && (
                    <button
                      onClick={() => onResolve(alert.id)}
                      className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition"
                    >
                      Resolve
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
