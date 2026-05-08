/**
 * Usage examples for the logging middleware.
 */

const { Log, initializeLogger, LOG_LEVELS, STACKS, PACKAGES } = require('./logging_middleware');

// 1. Initialize the logger with your authentication token (typically in App.js or main entry point)
// const token = localStorage.getItem('authToken');
// initializeLogger(token);

// 2. Log an information message from a component
Log(STACKS.FRONTEND, LOG_LEVELS.INFO, PACKAGES.COMPONENT, 'User navigated to Dashboard');

// 3. Log an error from an API call
const fetchData = async () => {
  try {
    // API logic here
  } catch (error) {
    Log(STACKS.FRONTEND, LOG_LEVELS.ERROR, PACKAGES.API, `Failed to fetch data: ${error.message}`);
  }
};

// 4. Log a debug message from a state change
Log(STACKS.FRONTEND, LOG_LEVELS.DEBUG, PACKAGES.STATE, 'Theme changed to dark mode');

console.log('Logging middleware examples ready!');
