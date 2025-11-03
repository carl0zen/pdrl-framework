import React, { useState } from 'react';

/**
 * JSONContractViewer Component
 * Displays JSON contracts between agents with syntax highlighting
 */
const JSONContractViewer = ({ contract, title }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!contract) {
    return (
      <div className="bg-white rounded-lg border-2 border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 mb-2">Agent Output</h3>
        <p className="text-sm text-gray-500 italic">
          No output yet. Start the demo to see agent communications.
        </p>
      </div>
    );
  }

  const jsonString = JSON.stringify(contract, null, 2);
  const displayString = isExpanded ? jsonString : jsonString.slice(0, 300) + '...';

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900">
          {title || 'Agent Output'}
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
        <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">
          {displayString}
        </pre>
      </div>

      <div className="mt-2 flex items-center gap-4 text-xs text-gray-600">
        <span>Format: JSON</span>
        <span>•</span>
        <span>
          Size: {new Blob([jsonString]).size} bytes
        </span>
        {contract.agent && (
          <>
            <span>•</span>
            <span>Agent: {contract.agent}</span>
          </>
        )}
      </div>
    </div>
  );
};

export default JSONContractViewer;
