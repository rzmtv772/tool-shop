import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { getCurrentUser, clearAuthCookies } from '../../../../lib/auth';

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await prisma.userSession.deleteMany({ where: { userId: user.id } });
  clearAuthCookies();
  return NextResponse.json({ success: true });
}
