import log from 'loglevel';

// Set the default logging level

log.setLevel('info');

export const logger = {
  info: (message: string, data?: any) => {
    const timestamp = new Date().toISOString();
    if (data) {
      log.info(`[INFO] ${timestamp} - ${message}`, data);
    } else {
      log.info(`[INFO] ${timestamp} - ${message}`);
    }
  },
  error: (message: string, error?: any) => {
    const timestamp = new Date().toISOString();
    if (error) {
      log.error(`[ERROR] ${timestamp} - ${message}`, error);
    } else {
      log.error(`[ERROR] ${timestamp} - ${message}`);
    }
  },
  warn: (message: string, data?: any) => {
    const timestamp = new Date().toISOString();
    if (data) {
      log.warn(`[WARN] ${timestamp} - ${message}`, data);
    } else {
      log.warn(`[WARN] ${timestamp} - ${message}`);
    }
  }
};

