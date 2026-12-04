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

/**
 * Adapter gửi tin nhắn liên hệ chạy ở hậu trường (qua `after()`).
 * Hỗ trợ sẵn Webhook (Discord/Slack/Telegram/API riêng) hoặc Resend API qua biến môi trường.
 * Khi bạn kết nối Database hoặc dịch vụ email sau này, chỉ cần cập nhật hàm này.
 */
export async function deliverContactMessage(
  payload: ContactPayload,
): Promise<DeliveryResult> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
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

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  if (resendKey && toEmail) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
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

  // Chế độ chờ cấu hình (khi chưa gắn Database / Webhook / Resend API Key)
  console.info('[contact:stub]', {
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    submittedAt: payload.submittedAt,
  });
  return { delivered: true, channel: 'stub' };
}
