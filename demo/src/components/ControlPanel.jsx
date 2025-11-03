import React from 'react';

/**
 * ControlPanel Component
 * Main control interface for starting, pausing, and resetting the demo
 */
const ControlPanel = ({ onStart, onPause, onReset, isRunning, isPaused, isComplete }) => {
  const handleKeyDown = (e, action) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <header className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white" role="banner">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            PDRL Framework Demo
          </h1>
          <p className="text-blue-100 text-sm">
            Interactive demonstration of AI-assisted research pipeline with multi-agent orchestration
          </p>
        </div>

        <div className="flex items-center gap-3" role="group" aria-label="Demo controls">
          {!isRunning && !isComplete && (
            <button
              onClick={onStart}
              onKeyDown={(e) => handleKeyDown(e, onStart)}
              className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-colors shadow-lg flex items-center gap-2"
              aria-label="Start demo simulation"
              tabIndex={0}
            >
              <span aria-hidden="true">▶</span>
              <span>Start Demo</span>
            </button>
          )}

          {isRunning && !isPaused && (
            <button
              onClick={onPause}
              onKeyDown={(e) => handleKeyDown(e, onPause)}
              className="px-6 py-3 bg-yellow-400 text-gray-900 rounded-lg font-semibold hover:bg-yellow-300 focus:outline-none focus:ring-4 focus:ring-yellow-300 transition-colors shadow-lg flex items-center gap-2"
              aria-label="Pause demo simulation"
              tabIndex={0}
            >
              <span aria-hidden="true">⏸</span>
              <span>Pause</span>
            </button>
          )}

          {isRunning && isPaused && (
            <button
              onClick={onStart}
              onKeyDown={(e) => handleKeyDown(e, onStart)}
              className="px-6 py-3 bg-green-400 text-gray-900 rounded-lg font-semibold hover:bg-green-300 focus:outline-none focus:ring-4 focus:ring-green-300 transition-colors shadow-lg flex items-center gap-2"
              aria-label="Resume demo simulation"
              tabIndex={0}
            >
              <span aria-hidden="true">▶</span>
              <span>Resume</span>
            </button>
          )}

          {(isRunning || isComplete) && (
            <button
              onClick={onReset}
              onKeyDown={(e) => handleKeyDown(e, onReset)}
              className="px-6 py-3 bg-white bg-opacity-20 backdrop-blur text-white rounded-lg font-semibold hover:bg-opacity-30 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50 transition-colors shadow-lg flex items-center gap-2"
              aria-label="Reset demo simulation"
              tabIndex={0}
            >
              <span aria-hidden="true">↻</span>
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Status Indicators */}
      <div className="mt-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${
              isRunning && !isPaused ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
            }`}
            role="status"
            aria-label={isComplete
              ? 'Demo completed'
              : isRunning && !isPaused
              ? 'Demo running'
              : isPaused
              ? 'Demo paused'
              : 'Demo ready'}
          />
          <span className="text-blue-100" aria-live="polite">
            {isComplete
              ? 'Completed'
              : isRunning && !isPaused
              ? 'Running'
              : isPaused
              ? 'Paused'
              : 'Ready'}
          </span>
        </div>

        {isComplete && (
          <div className="flex items-center gap-2 bg-green-500 px-3 py-1 rounded-full" role="status" aria-live="polite">
            <span aria-hidden="true">✓</span>
            <span className="font-semibold">All quality gates passed!</span>
          </div>
        )}
      </div>
    </header>
  );
};

export default ControlPanel;
