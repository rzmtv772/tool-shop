import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../../lib/auth';
import { prisma } from '../../../../../lib/db';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const payout = await prisma.vendorPayout.findFirst({ where: { vendor: { userId: user.id } } });
  return NextResponse.json({ payout: payout ?? { totalEarnings: 0, totalWithdrawn: 0 } });
}
