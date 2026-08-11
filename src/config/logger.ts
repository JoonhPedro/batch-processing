import pino, { LoggerOptions } from 'pino';

const pinoOptions: LoggerOptions = {
  formatters: {
    level: (label) => ({ level: label.toUpperCase() }),
  },
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'dd/mm/yyyy HH:MM:ss',
      ignore: 'pid,hostname',
    },
  },
};

export const logger = pino({
  ...pinoOptions,
  level: 'info',
});
