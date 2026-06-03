import { NextResponse } from 'next/server';

export async function GET() {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const redirectUri = `${process.env.NEXTAUTH_URL}/api/auth/github/callback`;
  const params = new URLSearchParams({
    client_id: clientId || '',
    scope: 'read:user user:email',
    redirect_uri: redirectUri,
  });
  return NextResponse.redirect(`https://github.com/login/oauth/authorize?${params.toString()}`);
}
