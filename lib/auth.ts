import { cookies } from 'next/headers';
import { prisma } from './db';
import { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken } from './jwt';
import { buildDeviceInfo } from './utils';

export async function createSession(userId: string, refreshToken: string, req: Request) {
  const deviceInfo = buildDeviceInfo(req.headers.get('user-agent'));
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  return prisma.userSession.create({
    data: {
      userId,
      refreshToken,
      deviceInfo,
      ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('host') || undefined,
      expiresAt,
    },
  });
}

export function setAuthCookies(accessToken: string, refreshToken: string) {
  const cookieStore = cookies();
  cookieStore.set('accessToken', accessToken, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 15,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
  cookieStore.set('refreshToken', refreshToken, {
    httpOnly: true,
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
}

export function clearAuthCookies() {
  const cookieStore = cookies();
  cookieStore.set('accessToken', '', { httpOnly: true, path: '/', maxAge: 0 });
  cookieStore.set('refreshToken', '', { httpOnly: true, path: '/', maxAge: 0 });
}

export async function getCurrentUser() {
  const cookieStore = cookies();
  const token = cookieStore.get('accessToken')?.value;
  if (!token) return null;
  try {
    const payload = verifyAccessToken(token);
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: {
        id: true,
        username: true,
        email: true,
        emailVerified: true,
        avatar: true,
        bio: true,
        location: true,
        website: true,
        role: true,
        twoFactorEnabled: true,
      },
    });
    return user;
  } catch (error) {
    return null;
  }
}

export async function refreshSession(token: string) {
  const decoded = verifyRefreshToken(token);
  const session = await prisma.userSession.findFirst({
    where: { userId: decoded.sub, refreshToken: token, expiresAt: { gt: new Date() } },
  });
  if (!session) return null;
  const user = await prisma.user.findUnique({ where: { id: decoded.sub } });
  if (!user) return null;
  const accessToken = signAccessToken({ sub: user.id, username: user.username, role: user.role });
  return { user, accessToken };
}
