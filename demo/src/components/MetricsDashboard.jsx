import React from 'react';

/**
 * MetricsDashboard Component
 * Displays key performance metrics and statistics
 */
const MetricsDashboard = ({ metrics, elapsedTime }) => {
  const formatTime = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const metricCards = [
    {
      label: 'Elapsed Time',
      value: formatTime(elapsedTime),
      subtext: 'Simulated: 28 days',
      icon: '⏱️',
      color: 'blue'
    },
    {
      label: 'Citations Verified',
      value: metrics.citationsVerified || '0/32',
      subtext: `${metrics.citationRate || '0%'} accuracy`,
      icon: '📚',
      color: 'green'
    },
    {
      label: 'Quality Gates',
      value: metrics.qualityGatesPassed || '0/6',
      subtext: `${metrics.gatePassRate || '0%'} pass rate`,
      icon: '✅',
      color: 'purple'
    },
    {
      label: 'Final Score',
      value: metrics.finalScore || '--',
      subtext: 'Overall quality',
      icon: '🎯',
      color: 'orange'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 border-blue-200 text-blue-900',
      green: 'bg-green-50 border-green-200 text-green-900',
      purple: 'bg-purple-50 border-purple-200 text-purple-900',
      orange: 'bg-orange-50 border-orange-200 text-orange-900'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 p-4">
      <h3 className="font-semibold text-gray-900 mb-4">Performance Metrics</h3>

      <div className="grid grid-cols-2 gap-3">
        {metricCards.map((metric, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg border-2 ${getColorClasses(metric.color)}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{metric.icon}</span>
            </div>
            <div className="text-2xl font-bold">{metric.value}</div>
            <div className="text-xs font-medium mt-1">{metric.label}</div>
            <div className="text-xs opacity-75 mt-0.5">{metric.subtext}</div>
          </div>
        ))}
      </div>

      {/* Time Saved Calculation */}
      {metrics.timeSaved && (
        <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Time Saved vs Manual
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                {metrics.realWorldTime} vs {metrics.manualTime}
              </p>
            </div>
            <div className="text-3xl font-bold text-green-600">
              {metrics.timeSaved}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MetricsDashboard;
