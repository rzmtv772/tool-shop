import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { getCurrentUser } from '../../../../lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const users = await prisma.user.findMany({ select: { id: true, username: true, email: true, role: true, createdAt: true } });
  return NextResponse.json({ users });
}
