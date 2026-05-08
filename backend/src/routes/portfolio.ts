import { Router } from 'express';
import { z } from 'zod';
import { Position } from '../models/Position';
import { PriceSnapshot } from '../models/PriceSnapshot';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

const positionSchema = z.object({
  coinId: z.string().min(1),
  quantity: z.number().positive(),
  purchasePrice: z.number().positive()
});

router.post('/positions', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const body = positionSchema.parse(req.body);
    const position = await Position.create({ userId: req.user!.id, ...body });
    res.status(201).json(position);
  } catch (error) {
    next(error);
  }
});

router.get('/', requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const positions = await Position.find({ userId: req.user!.id });
    const coinIds = positions.map((p) => p.coinId);
    const prices = await PriceSnapshot.find({ coinId: { $in: coinIds } });
    const portfolio = positions.map((position) => {
      const price = prices.find((item) => item.coinId === position.coinId)?.price ?? 0;
      const totalValue = position.quantity * price;
      return {
        _id: position._id,
        userId: position.userId,
        coinId: position.coinId,
        quantity: position.quantity,
        purchasePrice: position.purchasePrice,
        currentPrice: price,
        totalValue,
        pnl: totalValue - position.quantity * position.purchasePrice,
        createdAt: position.createdAt,
        updatedAt: position.updatedAt
      };
    });
    const totalValue = portfolio.reduce((sum, position) => sum + position.totalValue, 0);
    const totalCost = portfolio.reduce((sum, position) => sum + position.quantity * position.purchasePrice, 0);
    res.json({ totalValue, totalCost, positions: portfolio });
  } catch (error) {
    next(error);
  }
});

export { router as portfolioRouter };
