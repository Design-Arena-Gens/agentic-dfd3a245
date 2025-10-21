'use client';

import { useState, useEffect } from 'react';
import { AirQualitySensor, HandHygieneSensor, Alert, AgentAction, Department } from './types';
import { agentSystem } from './utils/agentSystem';
import { generateAirQualityData, generateHandHygieneData, generateDepartments } from './utils/mockData';
import AirQualityCard from './components/AirQualityCard';
import HandHygieneCard from './components/HandHygieneCard';
import AlertsPanel from './components/AlertsPanel';
import DepartmentOverview from './components/DepartmentOverview';
import AgentActivityLog from './components/AgentActivityLog';
import { Activity, Shield, Bell, Waves } from 'lucide-react';

export default function Home() {
  const [airQualityData, setAirQualityData] = useState<AirQualitySensor[]>([]);
  const [handHygieneData, setHandHygieneData] = useState<HandHygieneSensor[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [agentActions, setAgentActions] = useState<AgentAction[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [activeTab, setActiveTab] = useState<'air' | 'hygiene' | 'alerts' | 'overview'>('overview');

  useEffect(() => {
    // Initial data load
    updateSensorData();

    // Simulate real-time updates every 10 seconds
    const interval = setInterval(() => {
      updateSensorData();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setDepartments(generateDepartments(alerts));
  }, [alerts]);

  const updateSensorData = () => {
    const airData = generateAirQualityData();
    const hygieneData = generateHandHygieneData();

    setAirQualityData(airData);
    setHandHygieneData(hygieneData);

    // Agent system analyzes data and generates alerts
    const newAlerts: Alert[] = [];
    const newActions: AgentAction[] = [];

    // Analyze air quality
    airData.forEach(sensor => {
      const alert = agentSystem.analyzeAirQuality(sensor);
      if (alert) {
        newAlerts.push(alert);
        if (alert.agentAction) {
          newActions.push(agentSystem.generateAgentLog(alert.agentAction, alert.id));
        }
      }
    });

    // Analyze hand hygiene
    hygieneData.forEach(sensor => {
      const alert = agentSystem.analyzeHandHygiene(sensor, []);
      if (alert) {
        newAlerts.push(alert);
        if (alert.agentAction) {
          newActions.push(agentSystem.generateAgentLog(alert.agentAction, alert.id));
        }
      }
    });

    // Check for outbreak patterns
    const allAlerts = [...alerts, ...newAlerts];
    const outbreakAlert = agentSystem.detectOutbreakPatterns(allAlerts);
    if (outbreakAlert) {
      newAlerts.push(outbreakAlert);
      if (outbreakAlert.agentAction) {
        newActions.push(agentSystem.generateAgentLog(outbreakAlert.agentAction, outbreakAlert.id));
      }
    }

    if (newAlerts.length > 0) {
      setAlerts(prev => [...newAlerts, ...prev]);
    }

    if (newActions.length > 0) {
      setAgentActions(prev => [...newActions, ...prev]);
    }
  };

  const handleAcknowledge = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, status: 'acknowledged' as const } : alert
      )
    );
  };

  const handleResolve = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, status: 'resolved' as const } : alert
      )
    );
  };

  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && a.status === 'active').length;
  const activeAlerts = alerts.filter(a => a.status === 'active').length;

  return (
    <main className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 flex items-center">
              <Shield className="w-10 h-10 mr-3 text-hospital-blue" />
              Hospital Infection Control System
            </h1>
            <p className="text-gray-600 mt-2">Real-time monitoring with autonomous AI-powered alerts</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">System Status</p>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-safe-green rounded-full animate-pulse"></div>
                <span className="font-semibold text-safe-green">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Critical Stats Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-hospital-blue">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Air Quality Sensors</p>
                <p className="text-3xl font-bold text-gray-900">{airQualityData.length}</p>
              </div>
              <Waves className="w-8 h-8 text-hospital-blue" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-safe-green">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Hygiene Compliance</p>
                <p className="text-3xl font-bold text-gray-900">
                  {handHygieneData.length > 0
                    ? Math.round(handHygieneData.reduce((acc, s) => acc + s.complianceRate, 0) / handHygieneData.length)
                    : 0}%
                </p>
              </div>
              <Activity className="w-8 h-8 text-safe-green" />
            </div>
          </div>

          <div className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${activeAlerts > 0 ? 'border-alert-red' : 'border-gray-300'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Alerts</p>
                <p className={`text-3xl font-bold ${activeAlerts > 0 ? 'text-alert-red' : 'text-gray-400'}`}>
                  {activeAlerts}
                </p>
              </div>
              <Bell className={`w-8 h-8 ${activeAlerts > 0 ? 'text-alert-red animate-pulse' : 'text-gray-400'}`} />
            </div>
          </div>

          <div className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${criticalAlerts > 0 ? 'border-alert-red' : 'border-gray-300'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Critical Alerts</p>
                <p className={`text-3xl font-bold ${criticalAlerts > 0 ? 'text-alert-red' : 'text-gray-400'}`}>
                  {criticalAlerts}
                </p>
              </div>
              <Shield className={`w-8 h-8 ${criticalAlerts > 0 ? 'text-alert-red' : 'text-gray-400'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6 bg-white rounded-lg shadow-md p-2">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'overview'
                ? 'bg-hospital-blue text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('air')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'air'
                ? 'bg-hospital-blue text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Air Quality
          </button>
          <button
            onClick={() => setActiveTab('hygiene')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'hygiene'
                ? 'bg-hospital-blue text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Hand Hygiene
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition relative ${
              activeTab === 'alerts'
                ? 'bg-hospital-blue text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Alerts & Agent Activity
            {activeAlerts > 0 && (
              <span className="absolute -top-1 -right-1 bg-alert-red text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {activeAlerts}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Content Area */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <DepartmentOverview departments={departments} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Critical Air Quality Alerts</h2>
              <div className="grid gap-4">
                {airQualityData
                  .filter(s => s.status !== 'safe')
                  .slice(0, 3)
                  .map(sensor => (
                    <AirQualityCard key={sensor.id} sensor={sensor} />
                  ))}
                {airQualityData.filter(s => s.status !== 'safe').length === 0 && (
                  <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
                    <Shield className="w-12 h-12 mx-auto mb-2 text-safe-green" />
                    <p>All air quality sensors within normal parameters</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Hand Hygiene Status</h2>
              <div className="grid gap-4">
                {handHygieneData
                  .filter(s => s.status === 'non-compliant')
                  .slice(0, 3)
                  .map(sensor => (
                    <HandHygieneCard key={sensor.id} sensor={sensor} />
                  ))}
                {handHygieneData.filter(s => s.status === 'non-compliant').length === 0 && (
                  <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
                    <Shield className="w-12 h-12 mx-auto mb-2 text-safe-green" />
                    <p>All locations meeting compliance targets</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <AgentActivityLog actions={agentActions} />
        </div>
      )}

      {activeTab === 'air' && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Air Quality Monitoring</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {airQualityData.map(sensor => (
              <AirQualityCard key={sensor.id} sensor={sensor} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'hygiene' && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Hand Hygiene Compliance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {handHygieneData.map(sensor => (
              <HandHygieneCard key={sensor.id} sensor={sensor} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'alerts' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AlertsPanel
              alerts={alerts}
              onAcknowledge={handleAcknowledge}
              onResolve={handleResolve}
            />
          </div>
          <div>
            <AgentActivityLog actions={agentActions} />
          </div>
        </div>
      )}
    </main>
  );
}
