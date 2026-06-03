import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

export const hashPassword = async (password: string) => {
  return bcrypt.hash(password, 12);
};

export const verifyPassword = async (password: string, hash: string) => {
  return bcrypt.compare(password, hash);
};

export const normalizeUsername = (value: string) =>
  value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');

export const generateToken = () => uuidv4();

export const buildDeviceInfo = (userAgent: string | null) => {
  return {
    browser: userAgent?.split(')')[0] ?? 'unknown',
    userAgent: userAgent ?? 'unknown',
  };
};
