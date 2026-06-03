import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { generateToken } from '../../../../lib/utils';
import { sendVerificationEmail } from '../../../../lib/email';

export async function POST(request: Request) {
  const body = await request.json();
  const email = String(body.email || '').trim().toLowerCase();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return NextResponse.json({ success: true });
  }

  const token = generateToken();
  await prisma.passwordReset.create({
    data: {
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    },
  });

  await sendVerificationEmail(email, token);
  return NextResponse.json({ success: true });
}
