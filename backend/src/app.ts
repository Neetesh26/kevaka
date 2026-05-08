import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import createError from 'http-errors';
import { authRouter } from './routes/auth';
import { pricesRouter } from './routes/prices';
import { alertsRouter } from './routes/alerts';
import { portfolioRouter } from './routes/portfolio';
import { adminRouter } from './routes/admin';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));

app.use('/api/auth', authRouter);
app.use('/api/prices', pricesRouter);
app.use('/api/alerts', alertsRouter);
app.use('/api/portfolio', portfolioRouter);
app.use('/api/admin', adminRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.use((_req, _res, next) => next(createError(404, 'Not found')));
app.use(errorHandler);

export { app };
