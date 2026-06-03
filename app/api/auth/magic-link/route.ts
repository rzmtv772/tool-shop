import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { generateToken, normalizeUsername } from '../../../../lib/utils';
import { sendMagicLink } from '../../../../lib/email';

export async function POST(request: Request) {
  const body = await request.json();
  const email = String(body.email || '').trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const baseUsername = normalizeUsername(email.split('@')[0]);
    const username = baseUsername.length >= 3 ? baseUsername : `user-${Math.floor(Math.random() * 10000)}`;
    user = await prisma.user.create({ data: { email, username } });
  }

  const token = generateToken();
  await prisma.emailVerification.create({
    data: {
      userId: user.id,
      token,
      type: 'MAGIC_LINK',
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    },
  });

  await sendMagicLink(email, token);
  return NextResponse.json({ success: true });
}
