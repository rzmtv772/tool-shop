import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/db';

export async function GET(request: Request, { params }: { params: { username: string } }) {
  const user = await prisma.user.findUnique({
    where: { username: params.username },
    select: {
      id: true,
      username: true,
      avatar: true,
      bio: true,
      location: true,
      website: true,
      role: true,
      createdAt: true,
    },
  });
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
  return NextResponse.json({ user, stats: { followers: 0, following: 0, products: 0, downloads: 0 } });
}
