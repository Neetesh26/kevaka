import pino from 'pino';

const prettyTarget = require.resolve('pino-pretty');

export const logger = pino({
  transport: {
    target: prettyTarget,
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname'
    }
  }
});
