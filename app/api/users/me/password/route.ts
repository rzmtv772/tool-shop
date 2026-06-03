import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../../lib/auth';
import { verifyPassword, hashPassword } from '../../../../../lib/utils';
import { prisma } from '../../../../../lib/db';

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const currentPassword = String(body.currentPassword || '');
  const newPassword = String(body.newPassword || '');

  const currentUser = await prisma.user.findUnique({ where: { id: user.id } });
  if (!currentUser?.passwordHash || !(await verifyPassword(currentPassword, currentUser.passwordHash))) {
    return NextResponse.json({ error: 'Current password invalid' }, { status: 401 });
  }
  if (newPassword.length < 8 || !/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
    return NextResponse.json({ error: 'Password requirements not met' }, { status: 400 });
  }

  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(newPassword) } });
  return NextResponse.json({ success: true });
}
