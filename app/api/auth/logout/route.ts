import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';
import { clearAuthCookies } from '../../../../lib/auth';

export async function POST(request: Request) {
  const cookieHeader = request.headers.get('cookie') || '';
  const refreshToken = cookieHeader.split(';').find((it) => it.trim().startsWith('refreshToken='))?.split('=')[1];
  if (refreshToken) {
    await prisma.userSession.deleteMany({ where: { refreshToken } });
  }
  clearAuthCookies();
  return NextResponse.json({ success: true });
}
