'use client';

import { AirQualitySensor } from '../types';
import { Thermometer, Droplets, Wind, Activity } from 'lucide-react';

interface Props {
  sensor: AirQualitySensor;
}

export default function AirQualityCard({ sensor }: Props) {
  const statusColors = {
    safe: 'bg-safe-green',
    warning: 'bg-warning-yellow',
    critical: 'bg-alert-red'
  };

  const statusTextColors = {
    safe: 'text-safe-green',
    warning: 'text-warning-yellow',
    critical: 'text-alert-red'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border-l-4" style={{ borderLeftColor: sensor.status === 'safe' ? '#10b981' : sensor.status === 'warning' ? '#fbbf24' : '#dc2626' }}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-800">{sensor.location}</h3>
          <p className="text-sm text-gray-500">{sensor.department}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusColors[sensor.status]}`}>
          {sensor.status.toUpperCase()}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center space-x-2">
          <Thermometer className="w-4 h-4 text-gray-600" />
          <div>
            <p className="text-xs text-gray-500">Temperature</p>
            <p className={`text-sm font-semibold ${sensor.temperature < 20 || sensor.temperature > 24 ? 'text-alert-red' : 'text-gray-800'}`}>
              {sensor.temperature}°C
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Droplets className="w-4 h-4 text-gray-600" />
          <div>
            <p className="text-xs text-gray-500">Humidity</p>
            <p className={`text-sm font-semibold ${sensor.humidity < 30 || sensor.humidity > 60 ? 'text-alert-red' : 'text-gray-800'}`}>
              {sensor.humidity}%
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Wind className="w-4 h-4 text-gray-600" />
          <div>
            <p className="text-xs text-gray-500">CO₂</p>
            <p className={`text-sm font-semibold ${sensor.co2 > 1000 ? 'text-alert-red' : 'text-gray-800'}`}>
              {sensor.co2} ppm
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-gray-600" />
          <div>
            <p className="text-xs text-gray-500">Microbial</p>
            <p className={`text-sm font-semibold ${sensor.microbialCount > 500 ? 'text-alert-red' : 'text-gray-800'}`}>
              {sensor.microbialCount} CFU
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-400">
          Last updated: {sensor.timestamp.toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
