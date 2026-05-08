const axios = require('axios');

let authToken = '';

/**
 * Initialize the logger with the authentication token.
 * @param {string} token - The Bearer token for authorization.
 */
const initializeLogger = (token) => {
  authToken = token;
};

/**
 * Sends a log entry to the evaluation service.
 * @param {string} stack - The stack where the log originates (e.g., "frontend").
 * @param {string} level - The log level ("debug", "info", "warn", "error", "fatal").
 * @param {string} package_name - The package name ("api", "component", "hook", "page", "state", "style").
 * @param {string} message - The log message.
 */
const Log = async (stack, level, package_name, message) => {
  await axios.post('http://4.224.186.213/evaluation-service/logs', {
    stack: stack,
    level: level,
    package: package_name,
    message: message
  }, {
    headers: {
      Authorization: `Bearer ${authToken}`
    }
  });
};

module.exports = { Log, initializeLogger };
