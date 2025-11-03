/**
 * Logger Utility
 * Centralized logging with different levels and optional error tracking integration
 */

const LOG_LEVELS = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
  NONE: 4
};

class Logger {
  constructor() {
    this.level = import.meta.env.MODE === 'production' ? LOG_LEVELS.WARN : LOG_LEVELS.DEBUG;
    this.errorTracker = null;
  }

  /**
   * Configure error tracking service (e.g., Sentry)
   * @param {Object} tracker - Error tracking service instance
   */
  setErrorTracker(tracker) {
    this.errorTracker = tracker;
  }

  /**
   * Set minimum log level
   * @param {string} level - 'DEBUG', 'INFO', 'WARN', 'ERROR', or 'NONE'
   */
  setLevel(level) {
    this.level = LOG_LEVELS[level] !== undefined ? LOG_LEVELS[level] : LOG_LEVELS.INFO;
  }

  /**
   * Format log message with timestamp and context
   */
  _format(level, message, context = {}) {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level}]`;
    return `${prefix} ${message}`;
  }

  /**
   * Debug level logging
   */
  debug(message, context = {}) {
    if (this.level <= LOG_LEVELS.DEBUG) {
      const formatted = this._format('DEBUG', message, context);
      console.debug(formatted, context);
    }
  }

  /**
   * Info level logging
   */
  info(message, context = {}) {
    if (this.level <= LOG_LEVELS.INFO) {
      const formatted = this._format('INFO', message, context);
      console.info(formatted, context);
    }
  }

  /**
   * Warning level logging
   */
  warn(message, context = {}) {
    if (this.level <= LOG_LEVELS.WARN) {
      const formatted = this._format('WARN', message, context);
      console.warn(formatted, context);

      // Track warnings in error tracking service
      if (this.errorTracker && this.errorTracker.captureMessage) {
        this.errorTracker.captureMessage(message, {
          level: 'warning',
          extra: context
        });
      }
    }
  }

  /**
   * Error level logging
   */
  error(message, error = null, context = {}) {
    if (this.level <= LOG_LEVELS.ERROR) {
      const formatted = this._format('ERROR', message, context);
      console.error(formatted, error, context);

      // Track errors in error tracking service
      if (this.errorTracker) {
        if (error instanceof Error && this.errorTracker.captureException) {
          this.errorTracker.captureException(error, {
            extra: { message, ...context }
          });
        } else if (this.errorTracker.captureMessage) {
          this.errorTracker.captureMessage(message, {
            level: 'error',
            extra: context
          });
        }
      }
    }
  }

  /**
   * Log performance metrics
   */
  performance(metric, value, context = {}) {
    if (this.level <= LOG_LEVELS.INFO) {
      this.info(`Performance: ${metric} = ${value}ms`, context);

      // Send to analytics if configured
      if (window.gtag) {
        window.gtag('event', 'timing_complete', {
          name: metric,
          value: value,
          event_category: 'performance',
          ...context
        });
      }
    }
  }

  /**
   * Log user events
   */
  event(eventName, properties = {}) {
    if (this.level <= LOG_LEVELS.INFO) {
      this.info(`Event: ${eventName}`, properties);

      // Send to analytics if configured
      if (window.gtag) {
        window.gtag('event', eventName, properties);
      }

      // Send to custom analytics
      if (window.plausible) {
        window.plausible(eventName, { props: properties });
      }
    }
  }
}

// Singleton instance
const logger = new Logger();

export default logger;
export { LOG_LEVELS };
