/**
 * Sentry Error Tracking Configuration
 * Initializes Sentry for production error monitoring
 */

/**
 * Initialize Sentry error tracking
 * Only runs in production mode
 */
export const initSentry = () => {
  // Only initialize in production
  if (import.meta.env.MODE !== 'production') {
    console.log('[Sentry] Skipping initialization in development mode');
    return;
  }

  // Check if Sentry SDK is loaded
  if (!window.Sentry) {
    console.warn('[Sentry] SDK not loaded. Add Sentry script tag to index.html for production error tracking.');
    return;
  }

  try {
    window.Sentry.init({
      dsn: import.meta.env.VITE_SENTRY_DSN || '', // Set via environment variable
      environment: import.meta.env.MODE,
      tracesSampleRate: 1.0, // Capture 100% of transactions for performance monitoring

      // Only send errors in production
      beforeSend(event) {
        if (import.meta.env.MODE !== 'production') {
          return null;
        }
        return event;
      },

      // Filter out known non-critical errors
      ignoreErrors: [
        'ResizeObserver loop limit exceeded',
        'Non-Error promise rejection captured',
      ],

      // Performance monitoring
      integrations: [
        new window.Sentry.BrowserTracing({
          tracingOrigins: ['localhost', /^\//],
        }),
      ],
    });

    // Set up logger integration
    if (window.logger) {
      window.logger.setErrorTracker(window.Sentry);
    }

    console.log('[Sentry] Initialized successfully');
  } catch (error) {
    console.error('[Sentry] Failed to initialize:', error);
  }
};

export default initSentry;
