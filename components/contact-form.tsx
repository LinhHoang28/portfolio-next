'use client';

import { useState, type FormEvent } from 'react';
import { Loader2, Send } from 'lucide-react';
import { useI18n } from '@/i18n/dictionary-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';
type FieldName = 'name' | 'email' | 'subject' | 'message';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBaseClass =
  'w-full rounded-md border border-input/75 bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus-visible:border-tech-accent focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive';

function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-destructive">
      *
    </span>
  );
}

const emptyValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactForm({
  className,
}: {
  className?: string;
}) {
  const { lang, t } = useI18n();
  const [values, setValues] = useState(emptyValues);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [invalidField, setInvalidField] = useState<FieldName | null>(null);

  function validateClient(): { field: FieldName; error: string } | null {
    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    if (name.length < 1) return { field: 'name', error: t('contact', 'errNameMin') };
    if (name.length > 80) return { field: 'name', error: t('contact', 'errNameMax') };
    if (!EMAIL_RE.test(email)) return { field: 'email', error: t('contact', 'errEmail') };
    if (email.length > 120) return { field: 'email', error: t('contact', 'errEmailMax') };
    if (subject.length < 1) return { field: 'subject', error: t('contact', 'errSubjectMin') };
    if (subject.length > 120) return { field: 'subject', error: t('contact', 'errSubjectMax') };
    if (message.length < 10) return { field: 'message', error: t('contact', 'errMessageMin') };
    if (message.length > 2000) return { field: 'message', error: t('contact', 'errMessageMax') };
    return null;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;

    // Honeypot filled by bot: forward to /api/contact so server honeypot returns 200 without sending
    if (values.website.trim().length > 0) {
      setInvalidField(null);
      setStatus('sending');
      setStatusMessage(t('contact', 'sending'));
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...values, lang }),
        });
      } catch {
        // Ignore network errors for honeypot submissions
      }
      setStatus('success');
      setStatusMessage(t('contact', 'successMessage'));
      setValues(emptyValues);
      return;
    }

    const validationError = validateClient();
    if (validationError) {
      setInvalidField(validationError.field);
      setStatus('error');
      setStatusMessage(validationError.error);
      return;
    }

    setInvalidField(null);
    setStatus('sending');
    setStatusMessage(t('contact', 'sending'));

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          website: values.website,
          lang,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!res.ok || !data?.ok) {
        setStatus('error');
        setStatusMessage(data?.error || t('contact', 'errSendFailed'));
        return;
      }

      setStatus('success');
      setStatusMessage(t('contact', 'successMessage'));
      setValues(emptyValues);
    } catch {
      setStatus('error');
      setStatusMessage(t('contact', 'errSendFailed'));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        'mx-auto mt-6 flex max-w-lg flex-col gap-4 rounded-lg border border-border bg-card p-5 text-left sm:p-6',
        className,
      )}
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
          {t('contact', 'nameLabel')}
          <RequiredMark />
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          aria-required="true"
          autoComplete="name"
          aria-invalid={invalidField === 'name'}
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          placeholder={t('contact', 'namePlaceholder')}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
          {t('contact', 'emailLabel')}
          <RequiredMark />
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          aria-required="true"
          autoComplete="email"
          aria-invalid={invalidField === 'email'}
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          placeholder={t('contact', 'emailPlaceholder')}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium">
          {t('contact', 'subjectLabel')}
          <RequiredMark />
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          aria-required="true"
          autoComplete="off"
          aria-invalid={invalidField === 'subject'}
          value={values.subject}
          onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
          placeholder={t('contact', 'subjectPlaceholder')}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
          {t('contact', 'messageLabel')}
          <RequiredMark />
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          aria-required="true"
          autoComplete="off"
          aria-invalid={invalidField === 'message'}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          placeholder={t('contact', 'messagePlaceholder')}
          className={`${inputBaseClass} resize-y`}
        />
      </div>

      <div className="mt-2 flex justify-end">
        <Button
          type="submit"
          disabled={status === 'sending'}
          className="h-11 w-full cursor-pointer justify-center sm:w-auto sm:min-w-[210px]"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              {t('contact', 'sending')}
            </>
          ) : (
            <>
              <Send className="size-4" />
              {t('contact', 'submit')}
            </>
          )}
        </Button>
      </div>

      <p
        aria-live="polite"
        className={cn(
          'min-h-[1.25rem] text-sm',
          status === 'idle' && 'sr-only',
          status === 'sending' && 'text-muted-foreground',
          status === 'success' && 'font-medium text-emerald-700 dark:text-emerald-400',
          status === 'error' && 'text-destructive',
        )}
      >
        {status === 'idle' ? '' : statusMessage}
      </p>
    </form>
  );
}
