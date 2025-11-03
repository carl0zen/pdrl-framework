import React from 'react';
import { agents } from '../data/agentInfo';

/**
 * AgentCard Component
 * Displays individual agent status, role, and current activity
 */
const AgentCard = ({ agentId, status, progress, currentTask, output }) => {
  const agent = agents[agentId];

  if (!agent) return null;

  const getStatusColor = () => {
    switch (status) {
      case 'active':
        return 'border-blue-500 bg-blue-50';
      case 'completed':
        return 'border-green-500 bg-green-50';
      case 'idle':
      default:
        return 'border-gray-300 bg-white';
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <span className="animate-pulse mr-1">●</span> Working
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            ✓ Completed
          </span>
        );
      case 'idle':
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            ○ Idle
          </span>
        );
    }
  };

  return (
    <article
      className={`border-2 rounded-lg p-4 transition-all duration-300 ${getStatusColor()}`}
      role="region"
      aria-label={`${agent.name} agent status`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label={`${agent.name} avatar`}>
            {agent.avatar}
          </span>
          <div>
            <h3 className="font-semibold text-gray-900">{agent.name}</h3>
            <p className="text-xs text-gray-600">{agent.role}</p>
          </div>
        </div>
        {getStatusBadge()}
      </div>

      {/* Progress Bar */}
      {status === 'active' && progress !== undefined && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span id={`${agentId}-progress-label`}>Progress</span>
            <span aria-live="polite">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-labelledby={`${agentId}-progress-label`}
            />
          </div>
        </div>
      )}

      {/* Current Task */}
      {currentTask && (
        <div className="mb-3 p-2 bg-white rounded border border-gray-200">
          <p className="text-xs font-medium text-gray-700 mb-1">Current Task:</p>
          <p className="text-sm text-gray-900">{currentTask}</p>
        </div>
      )}

      {/* Output Preview */}
      {output && status === 'completed' && (
        <div className="mt-3 p-2 bg-white rounded border border-gray-200">
          <p className="text-xs font-medium text-gray-700 mb-1">Output:</p>
          <div className="text-xs text-gray-600 space-y-1">
            {Object.entries(output).slice(0, 3).map(([key, value]) => (
              <div key={key}>
                <span className="font-medium">{key}:</span>{' '}
                {typeof value === 'object' ? JSON.stringify(value).slice(0, 50) + '...' : String(value).slice(0, 50)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Responsibilities (collapsed when active) */}
      {status === 'idle' && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs font-medium text-gray-700 mb-2">Responsibilities:</p>
          <ul className="text-xs text-gray-600 space-y-1">
            {agent.responsibilities.slice(0, 2).map((resp, idx) => (
              <li key={idx} className="flex items-start">
                <span className="mr-1">•</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
};

export default AgentCard;
