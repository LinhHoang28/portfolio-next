'use server';

import { after } from 'next/server';
import { z } from 'zod';
import { deliverContactMessage } from '@/lib/contact';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Vui lòng nhập họ tên tối thiểu 2 ký tự.')
    .max(80, 'Họ tên không vượt quá 80 ký tự.'),
  email: z
    .string()
    .trim()
    .email('Email chưa hợp lệ (ví dụ: ten@example.com).')
    .max(120, 'Email quá dài.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Vui lòng nhập chủ đề tối thiểu 3 ký tự.')
    .max(120, 'Chủ đề không vượt quá 120 ký tự.'),
  message: z
    .string()
    .trim()
    .min(10, 'Nội dung tin nhắn cần ít nhất 10 ký tự.')
    .max(2000, 'Nội dung không vượt quá 2000 ký tự.'),
});

export type ContactFormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  errors?: {
    name?: string[];
    email?: string[];
    subject?: string[];
    message?: string[];
  };
  values?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
};

export async function submitContactAction(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot anti-spam: bot tự động điền trường ẩn này sẽ bị bỏ qua im lặng
  const honeypot = String(formData.get('website') ?? '').trim();
  if (honeypot.length > 0) {
    return {
      status: 'success',
      message: 'Đã tiếp nhận thông tin. Cảm ơn bạn!',
    };
  }

  const rawValues = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    subject: String(formData.get('subject') ?? ''),
    message: String(formData.get('message') ?? ''),
  };

  const parsed = contactSchema.safeParse(rawValues);
  if (!parsed.success) {
    const flattened = z.flattenError(parsed.error);
    return {
      status: 'error',
      message: 'Vui lòng kiểm tra lại các trường bị đánh dấu bên dưới.',
      errors: flattened.fieldErrors,
      values: rawValues,
    };
  }

  const payload = {
    ...parsed.data,
    submittedAt: new Date().toISOString(),
  };

  // Thực thi gửi email/webhook/ghi DB ở hậu trường để UI phản hồi ngay lập tức
  after(async () => {
    const result = await deliverContactMessage(payload);
    if (!result.delivered) {
      console.error('[contact:delivery-failed]', result.channel, result.reason);
    }
  });

  return {
    status: 'success',
    message: 'Đã gửi tin nhắn thành công. Mình sẽ phản hồi sớm nhất có thể!',
  };
}
