import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get('token');
  if (!token) return NextResponse.json({ error: 'Token required' }, { status: 400 });

  const record = await prisma.emailVerification.findUnique({ where: { token } });
  if (!record || record.expiresAt < new Date()) {
    return NextResponse.json({ error: 'Token expired or invalid' }, { status: 400 });
  }

  await prisma.user.update({ where: { id: record.userId }, data: { emailVerified: new Date() } });
  await prisma.emailVerification.deleteMany({ where: { userId: record.userId, type: 'EMAIL_VERIFY' } });
  return NextResponse.redirect(new URL('/dashboard', request.url));
}
