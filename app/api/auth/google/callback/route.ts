import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { signAccessToken, signRefreshToken } from '../../../../../lib/jwt';
import { createSession, setAuthCookies } from '../../../../../lib/auth';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  if (!code) return NextResponse.json({ error: 'Code missing' }, { status: 400 });

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID || '',
      client_secret: process.env.GOOGLE_CLIENT_SECRET || '',
      code,
      grant_type: 'authorization_code',
      redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/google/callback`,
    }),
  });

  const tokenData = await tokenRes.json();
  const accessToken = tokenData.access_token;
  if (!accessToken) return NextResponse.json({ error: 'Google token exchange failed' }, { status: 400 });

  const profileRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const profile = await profileRes.json();
  const email = String(profile.email).toLowerCase();
  if (!email) {
    return NextResponse.json({ error: 'Google email unavailable' }, { status: 400 });
  }

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        username: String(profile.name || email.split('@')[0]).toLowerCase().replace(/[^a-z0-9-]/g, '') || `user-${Date.now()}`,
        emailVerified: new Date(),
        avatar: String(profile.picture || ''),
      },
    });
  }

  await prisma.oAuthAccount.upsert({
    where: { providerUserId: String(profile.id) },
    create: {
      userId: user.id,
      provider: 'GOOGLE',
      providerUserId: String(profile.id),
      accessToken,
    },
    update: {
      accessToken,
    },
  });

  const jwtAccess = signAccessToken({ sub: user.id, username: user.username, role: user.role });
  const refreshToken = signRefreshToken(user.id);
  await createSession(user.id, refreshToken, request);
  setAuthCookies(jwtAccess, refreshToken);
  await prisma.user.update({ where: { id: user.id }, data: { lastLogin: new Date() } });

  return NextResponse.redirect(new URL('/dashboard', request.url));
}
