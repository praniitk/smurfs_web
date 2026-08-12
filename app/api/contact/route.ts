import { NextResponse } from 'next/server';

// Stub handler: currently just validates + logs.
// To make this actually deliver messages, pick one:
//   1) Email provider (recommended): Resend or SendGrid — send an email
//      to yourself with the form fields.
//   2) Supabase: insert the message into a `contact_messages` table and
//      check it from a dashboard.
// Either integration is a few lines here; the form component doesn't
// need to change.

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    // TODO: replace with real delivery, e.g.:
    // await resend.emails.send({
    //   from: 'console@yourdomain.com',
    //   to: 'you@yourdomain.com',
    //   subject: `New message from ${name}`,
    //   text: message
    // });

    console.log('Contact form submission:', { name, email, message });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
