import { NextFunction, Request, Response } from 'express';
import { HttpError } from 'http-errors';
import { logger } from '../utils/logger';

export function errorHandler(err: Error | HttpError, _req: Request, res: Response, _next: NextFunction) {
  logger.error({ err }, 'Request error');
  const status = 'status' in err ? err.status : 500;
  const message = err.message || 'Internal server error';
  res.status(typeof status === 'number' ? status : 500).json({ error: message });
}
