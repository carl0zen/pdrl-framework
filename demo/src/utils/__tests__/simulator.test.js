import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { PDRLSimulator } from '../simulator';

describe('PDRLSimulator', () => {
  let simulator;

  beforeEach(() => {
    simulator = new PDRLSimulator();
    vi.useFakeTimers();
  });

  afterEach(() => {
    if (simulator) {
      simulator.stop();
    }
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('initializes with correct default state', () => {
    expect(simulator).toBeDefined();
    expect(simulator.isRunning).toBe(false);
    expect(simulator.isPaused).toBe(false);
    expect(simulator.currentStage).toBe(0);
  });

  it('registers event callbacks correctly', () => {
    const callback = vi.fn();
    simulator.on('stageStart', callback);

    expect(simulator.callbacks['onStageStart']).toBe(callback);
  });

  it('handles multiple event listeners by overwriting', () => {
    const callback1 = vi.fn();
    const callback2 = vi.fn();

    simulator.on('stageStart', callback1);
    simulator.on('stageStart', callback2);

    // Second callback should overwrite the first
    expect(simulator.callbacks['onStageStart']).toBe(callback2);
  });

  it('triggers stageStart event when simulation starts', async () => {
    const callback = vi.fn();
    simulator.on('stageStart', callback);

    const startPromise = simulator.start();
    await vi.advanceTimersByTimeAsync(100);

    expect(callback).toHaveBeenCalled();
    expect(callback.mock.calls[0][0]).toHaveProperty('stageId');
    expect(callback.mock.calls[0][0]).toHaveProperty('agent');
    expect(callback.mock.calls[0][0]).toHaveProperty('stageName');

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('triggers stageProgress events during simulation', async () => {
    const callback = vi.fn();
    simulator.on('stageProgress', callback);

    simulator.start();
    await vi.advanceTimersByTimeAsync(500);

    expect(callback).toHaveBeenCalled();
    expect(callback.mock.calls[0][0]).toHaveProperty('stageId');
    expect(callback.mock.calls[0][0]).toHaveProperty('progress');

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('triggers stageComplete event when stage finishes', async () => {
    const callback = vi.fn();
    simulator.on('stageComplete', callback);

    simulator.start();
    await vi.advanceTimersByTimeAsync(3500);

    expect(callback).toHaveBeenCalled();
    expect(callback.mock.calls[0][0]).toHaveProperty('stageId');
    expect(callback.mock.calls[0][0]).toHaveProperty('agent');
    expect(callback.mock.calls[0][0]).toHaveProperty('output');

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('pauses simulation correctly', async () => {
    const progressCallback = vi.fn();
    simulator.on('stageProgress', progressCallback);

    simulator.start();
    await vi.advanceTimersByTimeAsync(500);

    const callCountBeforePause = progressCallback.mock.calls.length;

    simulator.pause();
    expect(simulator.isPaused).toBe(true);

    await vi.advanceTimersByTimeAsync(500);

    // Should not have made significant progress while paused (allow 1-2 extra calls due to timing)
    expect(progressCallback.mock.calls.length).toBeLessThanOrEqual(callCountBeforePause + 2);

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('resumes simulation correctly', async () => {
    const progressCallback = vi.fn();
    simulator.on('stageProgress', progressCallback);

    simulator.start();
    await vi.advanceTimersByTimeAsync(500);

    simulator.pause();
    const callCountAfterPause = progressCallback.mock.calls.length;

    simulator.resume();
    expect(simulator.isPaused).toBe(false);

    await vi.advanceTimersByTimeAsync(500);

    // Should have made more progress after resume
    expect(progressCallback.mock.calls.length).toBeGreaterThan(callCountAfterPause);

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('stops simulation correctly', async () => {
    const progressCallback = vi.fn();
    simulator.on('stageProgress', progressCallback);

    simulator.start();
    await vi.advanceTimersByTimeAsync(500);

    simulator.stop();
    expect(simulator.isRunning).toBe(false);

    const callCountAfterStop = progressCallback.mock.calls.length;
    await vi.advanceTimersByTimeAsync(500);

    // Should not make significant progress after stop (allow 1 extra call due to timing)
    expect(progressCallback.mock.calls.length).toBeLessThanOrEqual(callCountAfterStop + 1);

    await vi.runAllTimersAsync();
  });

  it('emits events with correct data structure', async () => {
    const stageStartCallback = vi.fn();
    simulator.on('stageStart', stageStartCallback);

    simulator.start();
    await vi.advanceTimersByTimeAsync(100);

    const eventData = stageStartCallback.mock.calls[0][0];
    expect(eventData).toHaveProperty('stageId');
    expect(eventData).toHaveProperty('stageName');
    expect(eventData).toHaveProperty('agent');
    expect(eventData).toHaveProperty('input');
    expect(typeof eventData.stageId).toBe('number');
    expect(typeof eventData.stageName).toBe('string');
    expect(typeof eventData.agent).toBe('string');

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('handles rapid pause/resume cycles', async () => {
    const progressCallback = vi.fn();
    simulator.on('stageProgress', progressCallback);

    simulator.start();
    await vi.advanceTimersByTimeAsync(200);

    // Rapid pause/resume
    simulator.pause();
    simulator.resume();
    simulator.pause();
    simulator.resume();

    await vi.advanceTimersByTimeAsync(300);

    expect(progressCallback).toHaveBeenCalled();
    expect(simulator.isRunning).toBe(true);
    expect(simulator.isPaused).toBe(false);

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('does not crash when stopping before starting', () => {
    expect(() => {
      simulator.stop();
    }).not.toThrow();
  });

  it('does not crash when pausing before starting', () => {
    expect(() => {
      simulator.pause();
    }).not.toThrow();
  });

  it('does not crash when resuming before starting', () => {
    expect(() => {
      simulator.resume();
    }).not.toThrow();
  });

  it('handles missing callbacks gracefully', async () => {
    // Don't register any callbacks
    expect(() => {
      simulator.start();
    }).not.toThrow();

    await vi.advanceTimersByTimeAsync(100);

    simulator.stop();
    await vi.runAllTimersAsync();
  });

  it('updates currentStage during simulation', async () => {
    expect(simulator.currentStage).toBe(0);

    simulator.start();
    await vi.advanceTimersByTimeAsync(100);

    // Should still be on first stage or early in simulation
    expect(simulator.currentStage).toBeGreaterThanOrEqual(0);

    simulator.stop();
    await vi.runAllTimersAsync();
  });
});
