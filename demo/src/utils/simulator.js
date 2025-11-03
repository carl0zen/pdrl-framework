/**
 * PDRL Simulation Engine
 * Orchestrates the demo flow with realistic timing and state updates
 */

import { stages, sampleCitations } from '../data/demoScenario';
import logger from './logger';

/**
 * Simulate a delay (async sleep)
 */
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Main simulation orchestrator
 * Yields state updates at each step for real-time UI updates
 */
export class PDRLSimulator {
  constructor() {
    this.currentStage = 0;
    this.isRunning = false;
    this.isPaused = false;
    this.callbacks = {
      onStageStart: null,
      onStageProgress: null,
      onStageComplete: null,
      onGateCheck: null,
      onCitationVerify: null,
      onComplete: null
    };
  }

  /**
   * Register event callbacks
   */
  on(event, callback) {
    const eventName = `on${event.charAt(0).toUpperCase()}${event.slice(1)}`;
    if (Object.prototype.hasOwnProperty.call(this.callbacks, eventName)) {
      this.callbacks[eventName] = callback;
    }
  }

  /**
   * Start the simulation
   */
  async start() {
    logger.info('PDRL Simulation started', { totalStages: stages.length });
    logger.event('simulation_start', { stages: stages.length });
    const startTime = performance.now();

    this.isRunning = true;
    this.isPaused = false;
    this.currentStage = 0;

    try {
      for (let i = 0; i < stages.length; i++) {
        if (!this.isRunning) {
          logger.warn('Simulation stopped by user', { completedStages: i });
          break;
        }

        while (this.isPaused) {
          await delay(100);
        }

        await this.runStage(stages[i], i);
      }

      if (this.isRunning) {
        const duration = performance.now() - startTime;
        logger.performance('simulation_complete', duration, { stages: stages.length });
        logger.event('simulation_complete', { duration, stages: stages.length });

        this.callbacks.onComplete?.({
          totalStages: stages.length,
          allGatesPassed: true
        });
      }
    } catch (error) {
      logger.error('Simulation error', error, { currentStage: this.currentStage });
      throw error;
    } finally {
      this.isRunning = false;
    }
  }

  /**
   * Run a single stage of the pipeline
   */
  async runStage(stage, index) {
    this.currentStage = index;

    // Stage start
    this.callbacks.onStageStart?.({
      stageId: stage.id,
      stageName: stage.name,
      agent: stage.agent,
      input: stage.input
    });

    // Simulate agent processing with progress updates
    const progressSteps = 10;
    const stepDuration = stage.duration / progressSteps;

    for (let step = 0; step < progressSteps; step++) {
      if (!this.isRunning) return;

      await delay(stepDuration);

      this.callbacks.onStageProgress?.({
        stageId: stage.id,
        progress: ((step + 1) / progressSteps) * 100
      });
    }

    // Special handling for citation verification stage
    if (stage.id === 2) {
      await this.simulateCitationVerification();
    }

    // Stage complete
    this.callbacks.onStageComplete?.({
      stageId: stage.id,
      stageName: stage.name,
      agent: stage.agent,
      output: stage.output
    });

    // Small delay before gate check
    await delay(300);

    // Quality gate check(s)
    const gates = Array.isArray(stage.gate) ? stage.gate : [stage.gate];
    for (const gate of gates) {
      await this.checkQualityGate(gate);
    }
  }

  /**
   * Simulate citation verification with individual citation checks
   */
  async simulateCitationVerification() {
    for (let i = 0; i < sampleCitations.length; i++) {
      if (!this.isRunning) return;

      const citation = { ...sampleCitations[i] };

      // Simulate API call delay
      await delay(400);

      citation.status = "verified";

      this.callbacks.onCitationVerify?.({
        citation,
        index: i,
        total: sampleCitations.length
      });
    }
  }

  /**
   * Check a quality gate
   */
  async checkQualityGate(gate) {
    // Simulate gate evaluation
    await delay(500);

    this.callbacks.onGateCheck?.({
      gateId: gate.id,
      gateName: gate.name,
      criteria: gate.criteria,
      score: gate.score,
      threshold: gate.threshold,
      status: gate.status,
      details: gate.details
    });
  }

  /**
   * Pause the simulation
   */
  pause() {
    this.isPaused = true;
  }

  /**
   * Resume the simulation
   */
  resume() {
    this.isPaused = false;
  }

  /**
   * Stop/reset the simulation
   */
  stop() {
    this.isRunning = false;
    this.isPaused = false;
    this.currentStage = 0;
  }

  /**
   * Get current status
   */
  getStatus() {
    return {
      isRunning: this.isRunning,
      isPaused: this.isPaused,
      currentStage: this.currentStage,
      totalStages: stages.length
    };
  }
}

/**
 * Format time for display
 */
export const formatDuration = (ms) => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  } else {
    return `${seconds}s`;
  }
};

/**
 * Calculate elapsed time
 */
export const getElapsedTime = (startTime) => {
  return Date.now() - startTime;
};
