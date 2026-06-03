import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { hashPassword, normalizeUsername, generateToken } from '../../../../lib/utils';
import { sendVerificationEmail } from '../../../../lib/email';

export async function POST(request: Request) {
  const body = await request.json();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const rawUsername = String(body.username || '');
  const username = normalizeUsername(rawUsername);

  if (!email || !password || password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    return NextResponse.json({ error: 'Invalid registration payload' }, { status: 400 });
  }
  if (username.length < 3 || username.length > 39) {
    return NextResponse.json({ error: 'Username must be 3-39 characters and alphanumeric or hyphen' }, { status: 400 });
  }

  const existingEmail = await prisma.user.findUnique({ where: { email } });
  if (existingEmail) {
    return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
  }
  const existingUsername = await prisma.user.findUnique({ where: { username } });
  if (existingUsername) {
    return NextResponse.json({ error: 'Username not available' }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({
    data: {
      username,
      email,
      passwordHash,
    },
  });

  const token = generateToken();
  await prisma.emailVerification.create({
    data: {
      userId: user.id,
      token,
      type: 'EMAIL_VERIFY',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  await sendVerificationEmail(email, token);

  return NextResponse.json({ success: true, user: { id: user.id, username: user.username } });
}
