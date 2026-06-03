import { NextResponse } from 'next/server';
import { prisma } from '../../../../../../lib/db';
import { getCurrentUser } from '../../../../../../lib/auth';
import { sendVendorStatusEmail } from '../../../../../../lib/email';

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const vendor = await prisma.vendor.update({
    where: { id: params.id },
    data: { approvalStatus: 'APPROVED', verified: true, verificationDate: new Date() },
    include: { user: true },
  });
  await sendVendorStatusEmail(vendor.user.email, true);
  return NextResponse.json({ vendor });
}
