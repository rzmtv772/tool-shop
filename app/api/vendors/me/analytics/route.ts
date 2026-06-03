import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../../lib/auth';
import { prisma } from '../../../../../lib/db';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const vendor = await prisma.vendor.findUnique({ where: { userId: user.id } });
  if (!vendor) return NextResponse.json({ error: 'Vendor not found' }, { status: 404 });
  return NextResponse.json({ analytics: { totalEarnings: vendor.totalEarnings, totalDownloads: vendor.totalDownloads, totalProducts: vendor.totalProducts } });
}
