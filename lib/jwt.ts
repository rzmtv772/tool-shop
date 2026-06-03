import jwt from 'jsonwebtoken';

const accessSecret = process.env.JWT_SECRET || 'access-secret';
const refreshSecret = process.env.REFRESH_TOKEN_SECRET || 'refresh-secret';

export type AccessTokenPayload = {
  sub: string;
  username: string;
  role: string;
};

export function signAccessToken(payload: AccessTokenPayload) {
  return jwt.sign(payload, accessSecret, { expiresIn: '15m' });
}

export function signRefreshToken(userId: string) {
  return jwt.sign({ sub: userId }, refreshSecret, { expiresIn: '7d' });
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, accessSecret) as AccessTokenPayload;
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, refreshSecret) as { sub: string };
}
