'use server';

import { after } from 'next/server';
import { headers } from 'next/headers';
import { z } from 'zod';
import { defaultLocale, hasLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { deliverContactMessage } from '@/lib/contact';

const MIN_FILL_MS = 2000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 3;

// Lưu vết giới hạn tốc độ theo IP trong bộ nhớ tiến trình (không chia sẻ giữa các serverless instance)
const ipHistory = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const recent = (ipHistory.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHistory.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHistory.set(ip, recent);
  return false;
}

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
  const rawLang = String(formData.get('lang') ?? defaultLocale);
  const lang: Locale = hasLocale(rawLang) ? rawLang : defaultLocale;
  const dict = await getDictionary(lang);

  const rawValues = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    subject: String(formData.get('subject') ?? ''),
    message: String(formData.get('message') ?? ''),
  };

  // Honeypot anti-bot
  const honeypot = String(formData.get('website') ?? '').trim();
  if (honeypot.length > 0) {
    return {
      status: 'success',
      message: dict.contact.honeypotSuccess,
    };
  }

  // Thời gian điền tối thiểu (chống submit tức thì của bot)
  const startedAt = Number(formData.get('startedAt') ?? 0);
  const now = Date.now();
  if (Number.isFinite(startedAt) && startedAt > 0 && now - startedAt < MIN_FILL_MS) {
    return {
      status: 'error',
      message: dict.contact.errTooFast,
      values: rawValues,
    };
  }

  // Giới hạn tốc độ đơn giản theo IP
  const headerStore = await headers();
  const forwarded = headerStore.get('x-forwarded-for');
  const clientIp =
    forwarded?.split(',')[0]?.trim() ||
    headerStore.get('x-real-ip') ||
    'unknown';
  if (isRateLimited(clientIp, now)) {
    return {
      status: 'error',
      message: dict.contact.errRateLimit,
      values: rawValues,
    };
  }

  const contactSchema = z.object({
    name: z
      .string()
      .trim()
      .min(2, dict.contact.errNameMin)
      .max(80, dict.contact.errNameMax),
    email: z
      .string()
      .trim()
      .email(dict.contact.errEmail)
      .max(120, dict.contact.errEmailMax),
    subject: z
      .string()
      .trim()
      .min(3, dict.contact.errSubjectMin)
      .max(120, dict.contact.errSubjectMax),
    message: z
      .string()
      .trim()
      .min(10, dict.contact.errMessageMin)
      .max(2000, dict.contact.errMessageMax),
  });

  const parsed = contactSchema.safeParse(rawValues);
  if (!parsed.success) {
    const flattened = z.flattenError(parsed.error);
    return {
      status: 'error',
      message: dict.contact.errCheckFields,
      errors: flattened.fieldErrors,
      values: rawValues,
    };
  }

  const payload = {
    ...parsed.data,
    submittedAt: new Date(now).toISOString(),
  };

  after(async () => {
    const result = await deliverContactMessage(payload);
    if (!result.delivered) {
      console.error('[contact:delivery-failed]', result.channel, result.reason);
    }
  });

  return {
    status: 'success',
    message: dict.contact.successMessage,
  };
}
