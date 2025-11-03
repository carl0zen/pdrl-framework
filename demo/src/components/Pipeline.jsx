import React from 'react';

/**
 * Pipeline Component
 * Visual representation of the PDRL workflow stages
 */
const Pipeline = ({ currentStage, stages }) => {
  const stageNames = ['Plan', 'Do', 'Review', 'Loop'];
  const agentNames = {
    author: 'Author',
    peer_review_auditor: 'Auditor',
    implementation_builder: 'Builder',
    implementation_auditor: 'Validator'
  };

  const getStageStatus = (index) => {
    if (index < currentStage) return 'completed';
    if (index === currentStage) return 'active';
    return 'pending';
  };

  const getStageColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 text-white';
      case 'active':
        return 'bg-blue-500 text-white animate-pulse';
      case 'pending':
      default:
        return 'bg-gray-300 text-gray-600';
    }
  };

  const getConnectorColor = (index) => {
    if (index < currentStage) return 'bg-green-500';
    return 'bg-gray-300';
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
        PDRL Pipeline: Plan → Do → Review → Loop
      </h2>

      <div className="flex items-center justify-between">
        {stages.map((stage, index) => {
          const status = getStageStatus(index);

          return (
            <React.Fragment key={stage.id}>
              {/* Stage Circle */}
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${getStageColor(
                    status
                  )}`}
                >
                  {status === 'completed' ? '✓' : index + 1}
                </div>

                <div className="mt-2 text-center">
                  <div className="font-semibold text-sm text-gray-900">
                    {stageNames[index % 4]}
                  </div>
                  <div className="text-xs text-gray-600">{stage.name}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {agentNames[stage.agent] || stage.agent}
                  </div>
                </div>

                {status === 'active' && (
                  <div className="mt-2 text-xs font-medium text-blue-600">
                    In Progress...
                  </div>
                )}
              </div>

              {/* Connector Arrow */}
              {index < stages.length - 1 && (
                <div className="flex items-center justify-center" style={{ width: '60px' }}>
                  <div className="relative">
                    <div
                      className={`h-1 w-12 transition-all duration-300 ${getConnectorColor(
                        index
                      )}`}
                    />
                    <div
                      className={`absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-8 border-transparent ${
                        index < currentStage
                          ? 'border-l-green-500'
                          : 'border-l-gray-300'
                      }`}
                    />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Stage Details */}
      {currentStage >= 0 && currentStage < stages.length && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-sm text-blue-900 mb-2">
            Current Stage: {stages[currentStage].name}
          </h3>
          <p className="text-sm text-blue-800">
            The {agentNames[stages[currentStage].agent]} agent is working on generating{' '}
            {stages[currentStage].name.toLowerCase()} artifacts...
          </p>
        </div>
      )}
    </div>
  );
};

export default Pipeline;
