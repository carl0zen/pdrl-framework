import React, { useState, useEffect, useRef } from 'react';
import ControlPanel from './components/ControlPanel';
import Pipeline from './components/Pipeline';
import AgentCard from './components/AgentCard';
import QualityGate from './components/QualityGate';
import CitationPanel from './components/CitationPanel';
import MetricsDashboard from './components/MetricsDashboard';
import JSONContractViewer from './components/JSONContractViewer';
import { PDRLSimulator } from './utils/simulator';
import { stages, sampleCitations } from './data/demoScenario';
import { qualityGates } from './data/agentInfo';
import './App.css';

function App() {
  // Simulation state
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Agent states
  const [agentStates, setAgentStates] = useState({
    author: { status: 'idle', progress: 0, currentTask: null, output: null },
    peer_review_auditor: { status: 'idle', progress: 0, currentTask: null, output: null },
    implementation_builder: { status: 'idle', progress: 0, currentTask: null, output: null },
    implementation_auditor: { status: 'idle', progress: 0, currentTask: null, output: null }
  });

  // Quality gate states
  const [gateStates, setGateStates] = useState(
    qualityGates.reduce((acc, gate) => {
      acc[gate.id] = { status: 'pending', score: null };
      return acc;
    }, {})
  );

  // Citation states
  const [citationStates, setCitationStates] = useState(
    sampleCitations.map((c) => ({ ...c, status: 'pending' }))
  );

  // Current contract/output
  const [currentContract, setCurrentContract] = useState(null);

  // Metrics
  const [metrics, setMetrics] = useState({
    citationsVerified: '0/32',
    citationRate: '0%',
    qualityGatesPassed: '0/6',
    gatePassRate: '0%',
    finalScore: '--',
    timeSaved: null,
    realWorldTime: null,
    manualTime: null
  });

  const simulatorRef = useRef(null);

  // Initialize simulator
  useEffect(() => {
    simulatorRef.current = new PDRLSimulator();

    // Register callbacks
    simulatorRef.current.on('stageStart', (data) => {
      setCurrentStage(data.stageId - 1);

      // Update agent state to active
      setAgentStates((prev) => ({
        ...prev,
        [data.agent]: {
          ...prev[data.agent],
          status: 'active',
          progress: 0,
          currentTask: data.stageName,
          output: null
        }
      }));

      setCurrentContract({
        stage: data.stageName,
        agent: data.agent,
        input: data.input,
        timestamp: new Date().toISOString()
      });
    });

    simulatorRef.current.on('stageProgress', (data) => {
      setAgentStates((prev) => ({
        ...prev,
        [stages[data.stageId - 1].agent]: {
          ...prev[stages[data.stageId - 1].agent],
          progress: data.progress
        }
      }));
    });

    simulatorRef.current.on('stageComplete', (data) => {
      setAgentStates((prev) => ({
        ...prev,
        [data.agent]: {
          ...prev[data.agent],
          status: 'completed',
          progress: 100,
          output: data.output
        }
      }));

      setCurrentContract({
        stage: data.stageName,
        agent: data.agent,
        output: data.output,
        timestamp: new Date().toISOString()
      });
    });

    simulatorRef.current.on('gateCheck', (data) => {
      setGateStates((prev) => {
        const newGateStates = {
          ...prev,
          [data.gateId]: {
            status: data.status,
            score: data.score
          }
        };

        // Update metrics using the new state
        const passedGates = Object.values(newGateStates).filter((g) => g.status === 'pass').length;

        setMetrics((prevMetrics) => ({
          ...prevMetrics,
          qualityGatesPassed: `${passedGates}/6`,
          gatePassRate: `${Math.round((passedGates / 6) * 100)}%`
        }));

        return newGateStates;
      });
    });

    simulatorRef.current.on('citationVerify', (data) => {
      setCitationStates((prev) => {
        const newStates = [...prev];
        newStates[data.index] = data.citation;
        return newStates;
      });

      // Update metrics
      const verified = data.index + 1;
      setMetrics((prev) => ({
        ...prev,
        citationsVerified: `${verified}/32`,
        citationRate: `${Math.round((verified / 32) * 100)}%`
      }));
    });

    simulatorRef.current.on('complete', () => {
      setIsComplete(true);
      setIsRunning(false);

      // Reset all agent states to idle
      setAgentStates((prev) => {
        const newStates = {};
        Object.keys(prev).forEach((key) => {
          newStates[key] = { ...prev[key], status: 'idle' };
        });
        return newStates;
      });

      // Set final metrics
      setMetrics({
        citationsVerified: '32/32',
        citationRate: '100%',
        qualityGatesPassed: '6/6',
        gatePassRate: '100%',
        finalScore: '92/100',
        timeSaved: '60%',
        realWorldTime: '4.2 weeks',
        manualTime: '12 weeks'
      });
    });

    return () => {
      if (simulatorRef.current) {
        simulatorRef.current.stop();
      }
    };
  }, []);

  // Timer for elapsed time
  useEffect(() => {
    let interval;
    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setElapsedTime(Date.now() - startTime);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning, isPaused, startTime]);

  const handleStart = () => {
    if (!isRunning) {
      setStartTime(Date.now());
      setIsRunning(true);
      setIsPaused(false);
      simulatorRef.current.start();
    } else if (isPaused) {
      setIsPaused(false);
      simulatorRef.current.resume();
    }
  };

  const handlePause = () => {
    setIsPaused(true);
    simulatorRef.current.pause();
  };

  const handleReset = () => {
    simulatorRef.current.stop();
    setIsRunning(false);
    setIsPaused(false);
    setIsComplete(false);
    setCurrentStage(0);
    setStartTime(null);
    setElapsedTime(0);

    // Reset agent states
    setAgentStates({
      author: { status: 'idle', progress: 0, currentTask: null, output: null },
      peer_review_auditor: { status: 'idle', progress: 0, currentTask: null, output: null },
      implementation_builder: { status: 'idle', progress: 0, currentTask: null, output: null },
      implementation_auditor: { status: 'idle', progress: 0, currentTask: null, output: null }
    });

    // Reset gate states
    setGateStates(
      qualityGates.reduce((acc, gate) => {
        acc[gate.id] = { status: 'pending', score: null };
        return acc;
      }, {})
    );

    // Reset citations
    setCitationStates(sampleCitations.map((c) => ({ ...c, status: 'pending' })));

    // Reset metrics
    setMetrics({
      citationsVerified: '0/32',
      citationRate: '0%',
      qualityGatesPassed: '0/6',
      gatePassRate: '0%',
      finalScore: '--',
      timeSaved: null,
      realWorldTime: null,
      manualTime: null
    });

    setCurrentContract(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Control Panel */}
        <ControlPanel
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          isRunning={isRunning}
          isPaused={isPaused}
          isComplete={isComplete}
        />

        {/* Pipeline Visualization */}
        <div className="mt-6">
          <Pipeline currentStage={currentStage} stages={stages} />
        </div>

        {/* Main Content Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Agent Cards */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Agent Status</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AgentCard
                agentId="author"
                status={agentStates.author.status}
                progress={agentStates.author.progress}
                currentTask={agentStates.author.currentTask}
                output={agentStates.author.output}
              />

              <AgentCard
                agentId="peer_review_auditor"
                status={agentStates.peer_review_auditor.status}
                progress={agentStates.peer_review_auditor.progress}
                currentTask={agentStates.peer_review_auditor.currentTask}
                output={agentStates.peer_review_auditor.output}
              />

              <AgentCard
                agentId="implementation_builder"
                status={agentStates.implementation_builder.status}
                progress={agentStates.implementation_builder.progress}
                currentTask={agentStates.implementation_builder.currentTask}
                output={agentStates.implementation_builder.output}
              />

              <AgentCard
                agentId="implementation_auditor"
                status={agentStates.implementation_auditor.status}
                progress={agentStates.implementation_auditor.progress}
                currentTask={agentStates.implementation_auditor.currentTask}
                output={agentStates.implementation_auditor.output}
              />
            </div>

            {/* JSON Contract Viewer */}
            <div className="mt-6">
              <JSONContractViewer
                contract={currentContract}
                title="Agent Communication Contract"
              />
            </div>
          </div>

          {/* Right Column: Gates, Citations, Metrics */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Quality Gates</h2>

            <div className="space-y-3">
              {qualityGates.map((gate) => (
                <QualityGate
                  key={gate.id}
                  gate={gate}
                  status={gateStates[gate.id]?.status || 'pending'}
                  score={gateStates[gate.id]?.score}
                  expanded={false}
                />
              ))}
            </div>

            <div className="mt-6">
              <CitationPanel
                citations={citationStates}
                totalCitations={32}
                isActive={currentStage === 1}
              />
            </div>

            <div className="mt-6">
              <MetricsDashboard metrics={metrics} elapsedTime={elapsedTime} />
            </div>
          </div>
        </div>

        {/* Completion Message */}
        {isComplete && (
          <div className="mt-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg p-6 text-white shadow-xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-2">
                Demo Complete!
              </h2>
              <p className="text-lg mb-4">
                PDRL Framework successfully completed all 5 stages with 6/6 quality gates passed
              </p>
              <div className="flex justify-center gap-8 text-sm">
                <div>
                  <div className="text-2xl font-bold">92/100</div>
                  <div>Final Score</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">100%</div>
                  <div>Citations Verified</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">60%</div>
                  <div>Time Saved</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            PDRL Framework Demo - Multi-Agent Orchestration for Reproducible AI-Assisted Research
          </p>
          <p className="mt-1">
            This demo simulates a 28-day research pipeline compressed into 15 seconds
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
