import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth';
import { prisma } from '../../../../lib/db';
import { hashPassword, normalizeUsername } from '../../../../lib/utils';
import { verifyPassword } from '../../../../lib/utils';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const update: any = {};
  if (body.bio) update.bio = String(body.bio).slice(0, 140);
  if (body.location) update.location = String(body.location).slice(0, 80);
  if (body.website) update.website = String(body.website).slice(0, 120);
  if (body.avatar) update.avatar = String(body.avatar);
  if (body.username) {
    const username = normalizeUsername(String(body.username));
    if (username.length < 3 || username.length > 39) {
      return NextResponse.json({ error: 'Invalid username' }, { status: 400 });
    }
    update.username = username;
  }

  const updatedUser = await prisma.user.update({ where: { id: user.id }, data: update });
  return NextResponse.json({ user: updatedUser });
}
