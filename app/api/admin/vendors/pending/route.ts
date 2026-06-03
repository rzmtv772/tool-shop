import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { getCurrentUser } from '../../../../../lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const pending = await prisma.vendor.findMany({ where: { approvalStatus: 'PENDING' }, include: { user: { select: { username: true, email: true } } } });
  return NextResponse.json({ pending });
}
