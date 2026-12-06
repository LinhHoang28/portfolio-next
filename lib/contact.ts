export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
};

export type DeliveryResult =
  | { delivered: true; channel: 'webhook' | 'resend' | 'stub' }
  | { delivered: false; channel: 'webhook' | 'resend'; reason: string };

export function isContactDeliveryConfigured(): boolean {
  const hasWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());
  const hasResend = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      (process.env.CONTACT_TO?.trim() || process.env.CONTACT_TO_EMAIL?.trim()),
  );
  return hasWebhook || hasResend;
}

export async function deliverContactMessage(
  payload: ContactPayload,
): Promise<DeliveryResult> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `**Liên hệ mới từ Portfolio**\n• Tên: ${payload.name}\n• Email: ${payload.email}\n• Chủ đề: ${payload.subject}\n• Nội dung:\n${payload.message}`,
          ...payload,
        }),
      });
      if (!res.ok) {
        return { delivered: false, channel: 'webhook', reason: `HTTP ${res.status}` };
      }
      return { delivered: true, channel: 'webhook' };
    } catch (err) {
      return {
        delivered: false,
        channel: 'webhook',
        reason: err instanceof Error ? err.message : 'Network error',
      };
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.CONTACT_TO?.trim() ?? process.env.CONTACT_TO_EMAIL?.trim();
  if (resendKey && toEmail) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM?.trim() ??
            process.env.CONTACT_FROM_EMAIL?.trim() ??
            'Portfolio <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: payload.email,
          subject: `[Portfolio] ${payload.subject}`,
          text: `Người gửi: ${payload.name} (${payload.email})\nThời gian: ${payload.submittedAt}\n\n${payload.message}`,
        }),
      });
      if (!res.ok) {
        return { delivered: false, channel: 'resend', reason: `HTTP ${res.status}` };
      }
      return { delivered: true, channel: 'resend' };
    } catch (err) {
      return {
        delivered: false,
        channel: 'resend',
        reason: err instanceof Error ? err.message : 'Network error',
      };
    }
  }

  console.info('[contact:stub]', {
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    submittedAt: payload.submittedAt,
  });
  return { delivered: true, channel: 'stub' };
}
