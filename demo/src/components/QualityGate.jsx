import React from 'react';

/**
 * QualityGate Component
 * Displays quality gate status with criteria and scores
 */
const QualityGate = ({ gate, status, score, expanded = false }) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'pass':
        return (
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
            ✓
          </div>
        );
      case 'fail':
        return (
          <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold">
            ✕
          </div>
        );
      case 'checking':
        return (
          <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center">
            <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
          </div>
        );
      case 'pending':
      default:
        return (
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-500">
            ○
          </div>
        );
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'pass':
        return 'border-green-500 bg-green-50';
      case 'fail':
        return 'border-red-500 bg-red-50';
      case 'checking':
        return 'border-yellow-400 bg-yellow-50';
      case 'pending':
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className={`border-2 rounded-lg p-3 transition-all duration-300 ${getStatusColor()}`}>
      <div className="flex items-start gap-3">
        {getStatusIcon()}

        <div className="flex-1">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h4 className="font-semibold text-sm text-gray-900">{gate.name}</h4>
              <p className="text-xs text-gray-600">{gate.description}</p>
            </div>

            {score !== undefined && status !== 'pending' && (
              <div className="text-right ml-2">
                <div className="text-lg font-bold text-gray-900">{score}</div>
                <div className="text-xs text-gray-500">/ 100</div>
              </div>
            )}
          </div>

          {expanded && (
            <div className="mt-2 pt-2 border-t border-gray-200">
              <p className="text-xs font-medium text-gray-700 mb-1">Criteria:</p>
              <ul className="text-xs text-gray-600 space-y-0.5">
                {gate.criteria.map((criterion, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-1 text-green-600">✓</span>
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QualityGate;
