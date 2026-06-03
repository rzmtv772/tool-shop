import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/db';
import { getCurrentUser } from '../../../../../lib/auth';

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  await prisma.user.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
