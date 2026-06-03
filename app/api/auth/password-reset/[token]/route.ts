import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { hashPassword } from '../../../../../lib/utils';

export async function PATCH(request: Request, { params }: { params: { token: string } }) {
  const body = await request.json();
  const password = String(body.password || '');
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    return NextResponse.json({ error: 'Password requirements not met' }, { status: 400 });
  }

  const record = await prisma.passwordReset.findUnique({ where: { token: params.token } });
  if (!record || record.expiresAt < new Date()) {
    return NextResponse.json({ error: 'Invalid or expired reset token' }, { status: 400 });
  }

  const passwordHash = await hashPassword(password);
  await prisma.user.update({ where: { id: record.userId }, data: { passwordHash } });
  await prisma.passwordReset.deleteMany({ where: { userId: record.userId } });
  return NextResponse.json({ success: true });
}
