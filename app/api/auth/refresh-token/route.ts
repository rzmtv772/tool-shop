import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { verifyRefreshToken, signAccessToken, signRefreshToken } from '../../../../lib/jwt';
import { setAuthCookies } from '../../../../lib/auth';

export async function POST(request: Request) {
  const cookieHeader = request.headers.get('cookie') || '';
  const refreshToken = cookieHeader.split(';').find((it) => it.trim().startsWith('refreshToken='))?.split('=')[1];
  if (!refreshToken) {
    return NextResponse.json({ error: 'Refresh token missing' }, { status: 401 });
  }

  try {
    const payload = verifyRefreshToken(refreshToken);
    const session = await prisma.userSession.findFirst({
      where: { userId: payload.sub, refreshToken, expiresAt: { gt: new Date() } },
    });
    if (!session) {
      return NextResponse.json({ error: 'Invalid refresh token' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const accessToken = signAccessToken({ sub: user.id, username: user.username, role: user.role });
    const newRefreshToken = signRefreshToken(user.id);
    await prisma.userSession.update({ where: { id: session.id }, data: { refreshToken: newRefreshToken, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } });
    setAuthCookies(accessToken, newRefreshToken);

    return NextResponse.json({ success: true, accessToken });
  } catch {
    return NextResponse.json({ error: 'Invalid refresh token' }, { status: 401 });
  }
}
