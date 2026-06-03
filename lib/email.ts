import { Resend } from 'resend';

const resend = new Resend(process.env.SENDGRID_API_KEY || '');
const fromAddress = process.env.EMAIL_FROM || 'no-reply@toolme.app';

export async function sendVerificationEmail(email: string, token: string) {
  const url = `${process.env.NEXTAUTH_URL}/api/auth/verify-email?token=${encodeURIComponent(token)}`;
  await resend.emails.send({
    from: fromAddress,
    to: email,
    subject: 'Verify your ToolMe email',
    html: `<p>Click <a href="${url}">here</a> to verify your email. This link expires in 24 hours.</p>`,
  });
}

export async function sendMagicLink(email: string, token: string) {
  const url = `${process.env.NEXTAUTH_URL}/api/auth/magic-link/verify?token=${encodeURIComponent(token)}`;
  await resend.emails.send({
    from: fromAddress,
    to: email,
    subject: 'Your ToolMe magic sign-in link',
    html: `<p>Click <a href="${url}">Sign in to ToolMe</a>. The link expires in 15 minutes.</p>`,
  });
}

export async function sendVendorStatusEmail(email: string, approved: boolean, reason?: string) {
  const subject = approved ? 'Vendor application approved' : 'Vendor application update';
  const body = approved
    ? '<p>Your vendor application is approved and your store is now live.</p>'
    : `<p>Your vendor application was rejected.</p><p>Reason: ${reason || 'Review required.'}</p>`;

  await resend.emails.send({
    from: fromAddress,
    to: email,
    subject,
    html: body,
  });
}
