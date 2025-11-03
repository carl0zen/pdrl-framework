import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import logger, { LOG_LEVELS } from '../logger';

describe('Logger', () => {
  let consoleDebugSpy;
  let consoleInfoSpy;
  let consoleWarnSpy;
  let consoleErrorSpy;

  // Save the very first original level before any tests run
  const initialLevel = logger.level;

  beforeEach(() => {
    // Reset to initial level before each test
    logger.level = initialLevel;
    logger.setErrorTracker(null);

    consoleDebugSpy = vi.spyOn(console, 'debug').mockImplementation(() => {});
    consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
    consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    // Restore to initial level
    logger.level = initialLevel;
    logger.setErrorTracker(null);
  });

  describe('Log Levels', () => {
    it('defines correct log levels', () => {
      expect(LOG_LEVELS).toEqual({
        DEBUG: 0,
        INFO: 1,
        WARN: 2,
        ERROR: 3,
        NONE: 4
      });
    });

    it('allows setting log level', () => {
      // First verify we start from a known state
      logger.setLevel('INFO');
      expect(logger.level).toBe(LOG_LEVELS.INFO);

      logger.setLevel('ERROR');
      expect(logger.level).toBe(LOG_LEVELS.ERROR);

      logger.setLevel('DEBUG');
      expect(logger.level).toBe(LOG_LEVELS.DEBUG);
    });

    it('handles invalid log level gracefully', () => {
      logger.setLevel('INVALID');
      expect(logger.level).toBe(LOG_LEVELS.INFO);
    });
  });

  describe('Debug Logging', () => {
    it('logs debug messages when level is DEBUG', () => {
      logger.setLevel('DEBUG');
      logger.debug('Test debug message');

      expect(consoleDebugSpy).toHaveBeenCalled();
      const call = consoleDebugSpy.mock.calls[0];
      expect(call[0]).toContain('Test debug message');
    });

    it('does not log debug when level is INFO', () => {
      logger.setLevel('INFO');
      logger.debug('Test debug message');

      expect(consoleDebugSpy).not.toHaveBeenCalled();
    });

    it('includes context in debug logs', () => {
      logger.setLevel('DEBUG');
      logger.debug('Test message', { key: 'value' });

      expect(consoleDebugSpy).toHaveBeenCalled();
      const call = consoleDebugSpy.mock.calls[0];
      expect(call[0]).toContain('Test message');
      // Context is passed as second argument
      expect(call[1]).toEqual({ key: 'value' });
    });
  });

  describe('Info Logging', () => {
    it('logs info messages when level is INFO', () => {
      logger.setLevel('INFO');
      logger.info('Test info message');

      expect(consoleInfoSpy).toHaveBeenCalled();
    });

    it('does not log info when level is WARN', () => {
      logger.setLevel('WARN');
      logger.info('Test info message');

      expect(consoleInfoSpy).not.toHaveBeenCalled();
    });
  });

  describe('Warn Logging', () => {
    it('logs warn messages when level is WARN', () => {
      logger.setLevel('WARN');
      logger.warn('Test warning');

      expect(consoleWarnSpy).toHaveBeenCalled();
    });

    it('does not log warn when level is ERROR', () => {
      logger.setLevel('ERROR');
      logger.warn('Test warning');

      expect(consoleWarnSpy).not.toHaveBeenCalled();
    });
  });

  describe('Error Logging', () => {
    it('logs error messages when level is ERROR', () => {
      logger.setLevel('ERROR');
      logger.error('Test error');

      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    it('logs error with Error object', () => {
      logger.setLevel('ERROR');
      const error = new Error('Test error');
      logger.error('Error occurred', error);

      expect(consoleErrorSpy).toHaveBeenCalled();
      const call = consoleErrorSpy.mock.calls[0];
      expect(call[0]).toContain('Error occurred');
    });

    it('logs error with context', () => {
      logger.setLevel('ERROR');
      logger.error('Error occurred', null, { userId: 123 });

      expect(consoleErrorSpy).toHaveBeenCalled();
      const call = consoleErrorSpy.mock.calls[0];
      expect(call[0]).toContain('Error occurred');
      // Context is passed as third argument
      expect(call[2]).toEqual({ userId: 123 });
    });

    it('does not log when level is NONE', () => {
      logger.setLevel('NONE');
      logger.error('Test error');

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    });
  });

  describe('Performance Logging', () => {
    it('logs performance metrics', () => {
      logger.setLevel('INFO');
      logger.performance('test_metric', 150);

      expect(consoleInfoSpy).toHaveBeenCalled();
      const call = consoleInfoSpy.mock.calls[0];
      expect(call[0]).toContain('Performance: test_metric = 150ms');
    });

    it('includes context in performance logs', () => {
      logger.setLevel('INFO');
      logger.performance('test_metric', 150, { page: 'home' });

      expect(consoleInfoSpy).toHaveBeenCalled();
      const call = consoleInfoSpy.mock.calls[0];
      expect(call[0]).toContain('Performance: test_metric = 150ms');
      // Context is passed as second argument
      expect(call[1]).toEqual({ page: 'home' });
    });

    it('does not log performance when level is too high', () => {
      logger.setLevel('WARN');
      logger.performance('test_metric', 150);

      expect(consoleInfoSpy).not.toHaveBeenCalled();
    });
  });

  describe('Event Logging', () => {
    it('logs events', () => {
      logger.setLevel('INFO');
      logger.event('button_click', { button: 'submit' });

      expect(consoleInfoSpy).toHaveBeenCalled();
      const call = consoleInfoSpy.mock.calls[0];
      expect(call[0]).toContain('Event: button_click');
      expect(call[1]).toEqual({ button: 'submit' });
    });

    it('does not log events when level is too high', () => {
      logger.setLevel('WARN');
      logger.event('button_click');

      expect(consoleInfoSpy).not.toHaveBeenCalled();
    });
  });

  describe('Error Tracker Integration', () => {
    it('allows setting error tracker', () => {
      const mockTracker = {
        captureException: vi.fn(),
        captureMessage: vi.fn()
      };

      logger.setErrorTracker(mockTracker);
      expect(logger.errorTracker).toBe(mockTracker);
    });

    it('sends errors to error tracker when configured', () => {
      const mockTracker = {
        captureException: vi.fn(),
        captureMessage: vi.fn()
      };

      logger.setErrorTracker(mockTracker);
      logger.setLevel('ERROR');

      const error = new Error('Test error');
      logger.error('Error occurred', error, { context: 'test' });

      expect(mockTracker.captureException).toHaveBeenCalledWith(
        error,
        expect.objectContaining({
          extra: expect.objectContaining({ message: 'Error occurred' })
        })
      );
    });

    it('sends warnings to error tracker when configured', () => {
      const mockTracker = {
        captureMessage: vi.fn()
      };

      logger.setErrorTracker(mockTracker);
      logger.setLevel('WARN');

      logger.warn('Test warning', { context: 'test' });

      expect(mockTracker.captureMessage).toHaveBeenCalledWith(
        'Test warning',
        expect.objectContaining({
          level: 'warning'
        })
      );
    });
  });

  describe('Message Formatting', () => {
    it('includes timestamp in logs', () => {
      logger.setLevel('INFO');
      logger.info('Test message');

      expect(consoleInfoSpy).toHaveBeenCalledWith(
        expect.stringMatching(/\[\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z\]/),
        {}
      );
    });

    it('includes log level in logs', () => {
      logger.setLevel('INFO');
      logger.info('Test message');

      expect(consoleInfoSpy).toHaveBeenCalledWith(
        expect.stringContaining('[INFO]'),
        {}
      );
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined context', () => {
      logger.setLevel('INFO');
      expect(() => {
        logger.info('Test message', undefined);
      }).not.toThrow();
    });

    it('handles null context', () => {
      logger.setLevel('INFO');
      expect(() => {
        logger.info('Test message', null);
      }).not.toThrow();
    });

    it('handles empty string message', () => {
      logger.setLevel('INFO');
      expect(() => {
        logger.info('');
      }).not.toThrow();
    });

    it('handles very long messages', () => {
      logger.setLevel('INFO');
      const longMessage = 'x'.repeat(10000);
      expect(() => {
        logger.info(longMessage);
      }).not.toThrow();
    });

    it('handles circular references in context', () => {
      logger.setLevel('INFO');
      const circular = { a: 1 };
      circular.self = circular;

      expect(() => {
        logger.info('Test', circular);
      }).not.toThrow();
    });
  });
});
