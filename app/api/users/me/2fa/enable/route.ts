import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../../../lib/auth';
import { prisma } from '../../../../../../lib/db';
import speakeasy from 'speakeasy';

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const token = String(body.token || '');
  const secret = String(body.secret || '');
  if (!secret || !token) return NextResponse.json({ error: 'Missing 2FA data' }, { status: 400 });

  const verified = speakeasy.totp.verify({ secret, encoding: 'base32', token, window: 1 });
  if (!verified) return NextResponse.json({ error: 'Invalid authentication code' }, { status: 400 });

  await prisma.user.update({ where: { id: user.id }, data: { twoFactorEnabled: true, twoFactorSecret: secret } });
  return NextResponse.json({ success: true });
}
