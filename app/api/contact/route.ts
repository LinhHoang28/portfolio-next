import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getDictionary } from '@/i18n/get-dictionary';

// Next.js 16 with cacheComponents runs Route Handlers on the Node.js runtime by default.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload.' },
      { status: 400 },
    );
  }

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    );
  }

  const body = raw as Record<string, unknown>;
  const lang = body.lang === 'en' ? 'en' : 'vi';
  const dict = await getDictionary(lang);

  const website = typeof body.website === 'string' ? body.website.trim() : '';
  if (website.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 1) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errNameMin },
      { status: 400 },
    );
  }
  if (name.length > 80) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errNameMax },
      { status: 400 },
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errEmail },
      { status: 400 },
    );
  }
  if (email.length > 120) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errEmailMax },
      { status: 400 },
    );
  }
  if (subject.length < 1) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errSubjectMin },
      { status: 400 },
    );
  }
  if (subject.length > 120) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errSubjectMax },
      { status: 400 },
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errMessageMin },
      { status: 400 },
    );
  }
  if (message.length > 2000) {
    return NextResponse.json(
      { ok: false, error: dict.contact.errMessageMax },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || process.env.CONTACT_TO?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    process.env.CONTACT_FROM?.trim() ||
    'onboarding@resend.dev';

  if (!apiKey || !toEmail) {
    console.error('[contact:missing-env]');
    return NextResponse.json(
      { ok: false, error: dict.contact.errSendFailed },
      { status: 500 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error('[contact:resend-error]', error.name);
      return NextResponse.json(
        { ok: false, error: dict.contact.errSendFailed },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error(
      '[contact:send-exception]',
      err instanceof Error ? err.name : 'UnknownError',
    );
    return NextResponse.json(
      { ok: false, error: dict.contact.errSendFailed },
      { status: 502 },
    );
  }
}
