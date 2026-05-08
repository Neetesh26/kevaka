import { Router } from 'express';
import { z } from 'zod';
import { Alert } from '../models/Alert';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

const alertSchema = z.object({
  coinId: z.string().min(1),
  condition: z.enum(['above', 'below']),
  targetPrice: z.number().positive(),
  note: z.string().optional()
});

router.post('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const body = alertSchema.parse(req.body);
    const alert = await Alert.create({
      userId: req.user!.id,
      coinId: body.coinId,
      condition: body.condition,
      targetPrice: body.targetPrice,
      note: body.note
    });
    res.status(201).json(alert);
  } catch (error) {
    next(error);
  }
});

router.get('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const alerts = await Alert.find({ userId: req.user!.id }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    next(error);
  }
});

export { router as alertsRouter };
