import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth';
import mongoose from 'mongoose';

const router = Router();

router.get('/health', requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const db = mongoose.connection.readyState === 1;
    res.json({ status: 'ok', database: db });
  } catch (error) {
    next(error);
  }
});

export { router as adminRouter };
