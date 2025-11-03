import React from 'react';

/**
 * CitationPanel Component
 * Displays real-time citation verification progress
 */
const CitationPanel = ({ citations, totalCitations, isActive: _isActive }) => {
  const verifiedCount = citations.filter((c) => c.status === 'verified').length;

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Citation Verification</h3>
        <div className="text-sm">
          <span className="font-bold text-green-600">{verifiedCount}</span>
          <span className="text-gray-600"> / {totalCitations} verified</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(verifiedCount / totalCitations) * 100}%` }}
          />
        </div>
      </div>

      {/* Citation List */}
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {citations.map((citation, index) => (
          <div
            key={citation.id}
            className={`p-2 rounded border transition-all duration-300 ${
              citation.status === 'verified'
                ? 'border-green-300 bg-green-50'
                : citation.status === 'verifying'
                ? 'border-blue-300 bg-blue-50 animate-pulse'
                : 'border-gray-300 bg-gray-50'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {citation.text}
                </p>
                <div className="mt-1 flex items-center gap-2 text-xs text-gray-600">
                  {citation.doi && (
                    <span className="bg-white px-2 py-0.5 rounded border border-gray-200">
                      DOI: {citation.doi}
                    </span>
                  )}
                  {citation.arxiv && (
                    <span className="bg-white px-2 py-0.5 rounded border border-gray-200">
                      {citation.arxiv}
                    </span>
                  )}
                </div>
              </div>

              <div className="ml-2">
                {citation.status === 'verified' && (
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-sm">
                    ✓
                  </div>
                )}
                {citation.status === 'verifying' && (
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  </div>
                )}
                {citation.status === 'pending' && (
                  <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-500 text-sm">
                    ○
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {verifiedCount === totalCitations && totalCitations > 0 && (
        <div className="mt-4 p-3 bg-green-100 rounded-lg border border-green-300">
          <p className="text-sm font-medium text-green-800 text-center">
            ✓ All citations verified successfully!
          </p>
        </div>
      )}
    </div>
  );
};

export default CitationPanel;
