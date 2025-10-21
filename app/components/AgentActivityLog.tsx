'use client';

import { AgentAction } from '../types';
import { Bot, Brain, Zap } from 'lucide-react';

interface Props {
  actions: AgentAction[];
}

export default function AgentActivityLog({ actions }: Props) {
  const sortedActions = [...actions].sort((a, b) =>
    b.timestamp.getTime() - a.timestamp.getTime()
  ).slice(0, 10);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-lg p-6 border-2 border-hospital-blue">
      <div className="flex items-center mb-6">
        <div className="relative">
          <Bot className="w-8 h-8 text-hospital-blue" />
          <Zap className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
        </div>
        <div className="ml-3">
          <h2 className="text-2xl font-bold text-gray-800">Autonomous Agent System</h2>
          <p className="text-sm text-gray-600">Real-time AI-powered infection control</p>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 mb-4">
        <div className="flex items-center space-x-3 mb-2">
          <Brain className="w-5 h-5 text-hospital-blue" />
          <h3 className="font-semibold text-gray-800">System Status</h3>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-hospital-blue">{actions.length}</p>
            <p className="text-xs text-gray-600">Total Actions</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-safe-green">Active</p>
            <p className="text-xs text-gray-600">System State</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-hospital-blue">24/7</p>
            <p className="text-xs text-gray-600">Monitoring</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        <h3 className="font-semibold text-gray-700 flex items-center">
          <span className="w-2 h-2 bg-hospital-blue rounded-full mr-2 animate-pulse"></span>
          Recent Agent Actions
        </h3>
        {sortedActions.map((action) => (
          <div
            key={action.id}
            className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span className="text-xs font-semibold text-gray-600">
                  {action.timestamp.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mb-2">
              <p className="text-sm font-semibold text-gray-800 mb-1">Action Taken:</p>
              <p className="text-sm text-gray-700">{action.action}</p>
            </div>

            <div className="mb-2">
              <p className="text-xs font-semibold text-gray-600 mb-1">AI Reasoning:</p>
              <p className="text-xs text-gray-600 italic">{action.reasoning}</p>
            </div>

            <div className="pt-2 border-t border-gray-200">
              <p className="text-xs font-semibold text-gray-600 mb-1">Expected Impact:</p>
              <p className="text-xs text-gray-600">{action.impact}</p>
            </div>
          </div>
        ))}

        {sortedActions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Bot className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>Agent system monitoring... No actions required yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
