import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../../lib/auth';
import { prisma } from '../../../../../lib/db';
import { generateToken } from '../../../../../lib/utils';
import { sendVerificationEmail } from '../../../../../lib/email';

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const email = String(body.email || '').trim().toLowerCase();
  if (!email) return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing && existing.id !== user.id) return NextResponse.json({ error: 'Email already in use' }, { status: 409 });

  await prisma.user.update({ where: { id: user.id }, data: { email, emailVerified: null } });
  const token = generateToken();
  await prisma.emailVerification.create({
    data: { userId: user.id, token, type: 'EMAIL_VERIFY', expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) },
  });
  await sendVerificationEmail(email, token);
  return NextResponse.json({ success: true });
}
