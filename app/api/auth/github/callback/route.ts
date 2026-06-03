import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { signAccessToken, signRefreshToken } from '../../../../../lib/jwt';
import { createSession, setAuthCookies } from '../../../../../lib/auth';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  if (!code) return NextResponse.json({ error: 'Code missing' }, { status: 400 });

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const tokenData = await tokenRes.json();
  const accessToken = tokenData.access_token;
  if (!accessToken) return NextResponse.json({ error: 'GitHub token exchange failed' }, { status: 400 });

  const profileRes = await fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' },
  });
  const profile = await profileRes.json();
  const emailRes = await fetch('https://api.github.com/user/emails', {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' },
  });
  const emails = await emailRes.json();
  const publicEmail = emails?.find((item: any) => item.primary)?.email || profile.email;
  if (!publicEmail) {
    return NextResponse.json({ error: 'GitHub email is unavailable' }, { status: 400 });
  }

  const username = String(profile.login).toLowerCase();
  let user = await prisma.user.findUnique({ where: { email: publicEmail } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: publicEmail,
        username,
        emailVerified: new Date(),
        avatar: profile.avatar_url,
      },
    });
  }

  await prisma.oAuthAccount.upsert({
    where: { providerUserId: String(profile.id) },
    create: {
      userId: user.id,
      provider: 'GITHUB',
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
