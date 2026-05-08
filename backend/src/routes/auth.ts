import { Router } from 'express';
import { z } from 'zod';
import createError from 'http-errors';
import { registerUser, authenticateUser } from '../services/auth';

const router = Router();

const registerSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

router.post('/register', async (req, res, next) => {
  try {
    const body = registerSchema.parse(req.body);
    const existing = await registerUser(body.email, body.password).catch((err: any) => {
      if (err?.code === 11000) throw createError(409, 'Email already exists');
      throw err;
    });
    res.status(201).json({ id: existing._id, email: existing.email });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const body = loginSchema.parse(req.body);
    const result = await authenticateUser(body.email, body.password);
    if (!result) throw createError(401, 'Invalid credentials');
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export { router as authRouter };
