import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { verifyPassword } from '../../../../lib/utils';
import { signAccessToken, signRefreshToken } from '../../../../lib/jwt';
import { createSession, setAuthCookies } from '../../../../lib/auth';
import { generateToken } from '../../../../lib/utils';

export async function POST(request: Request) {
  const body = await request.json();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordHash) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const accessToken = signAccessToken({ sub: user.id, username: user.username, role: user.role });
  const refreshToken = signRefreshToken(user.id);

  await createSession(user.id, refreshToken, request);
  setAuthCookies(accessToken, refreshToken);
  await prisma.user.update({ where: { id: user.id }, data: { lastLogin: new Date() } });

  return NextResponse.json({ success: true, accessToken, user: { username: user.username, role: user.role } });
}
