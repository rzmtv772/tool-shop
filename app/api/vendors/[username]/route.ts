import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';

export async function GET(request: Request, { params }: { params: { username: string } }) {
  const vendor = await prisma.vendor.findFirst({
    where: { user: { username: params.username }, approvalStatus: 'APPROVED' },
    include: { user: { select: { username: true, avatar: true } } },
  });
  if (!vendor) return NextResponse.json({ error: 'Store not found' }, { status: 404 });
  return NextResponse.json({ vendor });
}
