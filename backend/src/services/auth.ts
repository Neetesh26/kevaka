import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export async function registerUser(email: string, password: string) {
  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ email, password: hashed });
  return user;
}

export async function authenticateUser(email: string, password: string) {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return null;
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return null;
  const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, {
    expiresIn: '8h'
  });
  return { token, user: { id: user._id, email: user.email, role: user.role } };
}
