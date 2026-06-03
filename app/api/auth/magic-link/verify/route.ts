import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { signAccessToken, signRefreshToken } from '../../../../../lib/jwt';
import { createSession, setAuthCookies } from '../../../../../lib/auth';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get('token');
  if (!token) return NextResponse.json({ error: 'Token required' }, { status: 400 });

  const record = await prisma.emailVerification.findUnique({ where: { token } });
  if (!record || record.expiresAt < new Date() || record.type !== 'MAGIC_LINK') {
    return NextResponse.json({ error: 'Invalid magic link' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: record.userId } });
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const accessToken = signAccessToken({ sub: user.id, username: user.username, role: user.role });
  const refreshToken = signRefreshToken(user.id);
  await createSession(user.id, refreshToken, request);
  setAuthCookies(accessToken, refreshToken);
  await prisma.emailVerification.deleteMany({ where: { userId: user.id, type: 'MAGIC_LINK' } });

  return NextResponse.redirect(new URL('/dashboard', request.url));
}
