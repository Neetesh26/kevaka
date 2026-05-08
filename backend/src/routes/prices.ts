import { Router } from 'express';
import { PriceSnapshot } from '../models/PriceSnapshot';
import { PriceHistory } from '../models/PriceHistory';
import { getCache } from '../utils/redis';
import { requireAuth } from '../middleware/auth';

const router = Router();

  router.get('/live', requireAuth, async (_req, _res, next) => {
    try {
      const cached = await getCache('latest:snapshot');
      if (cached) {
        return _res.json(JSON.parse(cached));
      }
      const snapshots = await PriceSnapshot.find().sort({ fetchedAt: -1 }).limit(10);
      return _res.json(snapshots);
    } catch (error) {
      next(error);
      return error
    }
  });

router.get('/history/:coinId', requireAuth, async (req, res, next) => {
  try {
    const coinId = req.params.coinId;
    const history = await PriceHistory.find({ coinId })
      .sort({ createdAt: 1 })
      .limit(200);
    res.json(history);
  } catch (error) {
    next(error);
  }
});

export { router as pricesRouter };
