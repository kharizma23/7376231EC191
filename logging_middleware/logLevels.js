/**
 * Constants for log levels.
 */
const LOG_LEVELS = {
  DEBUG: 'debug',
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error',
  FATAL: 'fatal'
};

/**
 * Constants for the stack/environment.
 */
const STACKS = {
  FRONTEND: 'frontend',
  BACKEND: 'backend'
};

/**
 * Constants for the package/category of the log.
 */
const PACKAGES = {
  API: 'api',
  COMPONENT: 'component',
  HOOK: 'hook',
  PAGE: 'page',
  STATE: 'state',
  STYLE: 'style'
};

module.exports = { LOG_LEVELS, STACKS, PACKAGES };
