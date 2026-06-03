import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const vendor = await prisma.vendor.findUnique({ where: { userId: user.id } });
  return NextResponse.json({ vendor });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  const update: any = {};
  if (body.storeName) update.storeName = String(body.storeName).slice(0, 120);
  if (body.description) update.description = String(body.description).slice(0, 500);
  if (body.banner) update.banner = String(body.banner);
  if (body.verified !== undefined) update.verified = Boolean(body.verified);
  const vendor = await prisma.vendor.update({ where: { userId: user.id }, data: update });
  return NextResponse.json({ vendor });
}
