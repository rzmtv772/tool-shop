import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const storeName = String(body.storeName || '').trim();
  const storeSlug = String(body.storeSlug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  const description = String(body.description || '').trim().slice(0, 500);

  if (!storeName || !storeSlug) {
    return NextResponse.json({ error: 'Store name and slug are required' }, { status: 400 });
  }

  const existing = await prisma.vendor.findUnique({ where: { storeSlug } });
  if (existing) {
    return NextResponse.json({ error: 'Store slug already taken' }, { status: 409 });
  }

  const vendor = await prisma.vendor.create({
    data: {
      userId: user.id,
      storeName,
      storeSlug,
      description,
      approvalStatus: 'PENDING',
    },
  });

  return NextResponse.json({ vendor });
}
