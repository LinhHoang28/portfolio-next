'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import {
  submitContactAction,
  type ContactFormState,
} from '@/app/actions/contact';
import { useI18n } from '@/i18n/dictionary-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const initialState: ContactFormState = {
  status: 'idle',
};

const inputBaseClass =
  'w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground/70 focus-visible:border-blue-500/60 focus-visible:ring-2 focus-visible:ring-blue-500/50 aria-[invalid=true]:border-destructive';

function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-destructive">
      *
    </span>
  );
}

export function ContactForm({
  fallbackMailtoEmail = null,
  className,
}: {
  fallbackMailtoEmail?: string | null;
  className?: string;
}) {
  const { lang, t } = useI18n();
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    initialState,
  );
  const startedAtRef = useRef<HTMLInputElement | null>(null);
  const [draft, setDraft] = useState({
    name: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    if (startedAtRef.current && !startedAtRef.current.value) {
      startedAtRef.current.value = String(Date.now());
    }
  }, []);

  if (fallbackMailtoEmail) {
    const mailtoHref = `mailto:${fallbackMailtoEmail}?subject=${encodeURIComponent(
      draft.subject || '[Portfolio] Contact',
    )}&body=${encodeURIComponent(
      `${draft.name ? `${draft.name}\n\n` : ''}${draft.message}`,
    )}`;

    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!e.currentTarget.reportValidity()) return;
          window.location.href = mailtoHref;
        }}
        className={cn(
          'mx-auto mt-6 flex max-w-lg flex-col gap-4 rounded-2xl border bg-card p-6 text-left shadow-xs',
          className,
        )}
      >
        <div>
          <label htmlFor="mailto-name" className="mb-1.5 block text-sm font-medium">
            {t('contact', 'nameLabel')}
            <RequiredMark />
          </label>
          <input
            id="mailto-name"
            type="text"
            required
            aria-required="true"
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            placeholder={t('contact', 'namePlaceholder')}
            className={inputBaseClass}
          />
        </div>
        <div>
          <label htmlFor="mailto-subject" className="mb-1.5 block text-sm font-medium">
            {t('contact', 'subjectLabel')}
            <RequiredMark />
          </label>
          <input
            id="mailto-subject"
            type="text"
            required
            aria-required="true"
            value={draft.subject}
            onChange={(e) => setDraft((d) => ({ ...d, subject: e.target.value }))}
            placeholder={t('contact', 'subjectPlaceholder')}
            className={inputBaseClass}
          />
        </div>
        <div>
          <label htmlFor="mailto-message" className="mb-1.5 block text-sm font-medium">
            {t('contact', 'messageLabel')}
            <RequiredMark />
          </label>
          <textarea
            id="mailto-message"
            rows={4}
            required
            aria-required="true"
            value={draft.message}
            onChange={(e) => setDraft((d) => ({ ...d, message: e.target.value }))}
            placeholder={t('contact', 'messagePlaceholder')}
            className={`${inputBaseClass} resize-y`}
          />
        </div>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-muted-foreground">
            {t('contact', 'requiredLegend')}
          </p>
          <Button
            type="submit"
            className="h-11 w-full cursor-pointer justify-center sm:w-auto sm:min-w-[210px]"
          >
            <Mail className="size-4" />
            {t('contact', 'mailtoFallback')}
          </Button>
        </div>
      </form>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      className={cn(
        'mx-auto mt-6 flex max-w-lg flex-col gap-4 rounded-2xl border bg-card p-6 text-left shadow-xs',
        className,
      )}
    >
      <input type="hidden" name="lang" value={lang} />
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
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
            defaultValue={state.values?.name ?? ''}
            placeholder={t('contact', 'namePlaceholder')}
            aria-invalid={Boolean(state.errors?.name)}
            aria-describedby={state.errors?.name ? 'name-error' : undefined}
            className={inputBaseClass}
          />
          {state.errors?.name?.[0] && (
            <p id="name-error" className="mt-1 text-xs text-destructive" role="alert">
              {state.errors.name[0]}
            </p>
          )}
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
            defaultValue={state.values?.email ?? ''}
            placeholder={t('contact', 'emailPlaceholder')}
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={state.errors?.email ? 'email-error' : undefined}
            className={inputBaseClass}
          />
          {state.errors?.email?.[0] && (
            <p id="email-error" className="mt-1 text-xs text-destructive" role="alert">
              {state.errors.email[0]}
            </p>
          )}
        </div>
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
          defaultValue={state.values?.subject ?? ''}
          placeholder={t('contact', 'subjectPlaceholder')}
          aria-invalid={Boolean(state.errors?.subject)}
          aria-describedby={state.errors?.subject ? 'subject-error' : undefined}
          className={inputBaseClass}
        />
        {state.errors?.subject?.[0] && (
          <p id="subject-error" className="mt-1 text-xs text-destructive" role="alert">
            {state.errors.subject[0]}
          </p>
        )}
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
          defaultValue={state.values?.message ?? ''}
          placeholder={t('contact', 'messagePlaceholder')}
          aria-invalid={Boolean(state.errors?.message)}
          aria-describedby={state.errors?.message ? 'message-error' : undefined}
          className={`${inputBaseClass} resize-y`}
        />
        {state.errors?.message?.[0] && (
          <p id="message-error" className="mt-1 text-xs text-destructive" role="alert">
            {state.errors.message[0]}
          </p>
        )}
      </div>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-muted-foreground">
          {t('contact', 'requiredLegend')}
        </p>
        <Button
          type="submit"
          disabled={isPending}
          className="h-11 w-full cursor-pointer justify-center sm:w-auto sm:min-w-[210px]"
        >
          {isPending ? (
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

      {state.status !== 'idle' && state.message && (
        <div
          aria-live="polite"
          className={
            state.status === 'success'
              ? 'flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-400'
              : 'rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive'
          }
        >
          {state.status === 'success' && <CheckCircle2 className="size-4 shrink-0" />}
          <span>{state.message}</span>
        </div>
      )}
    </form>
  );
}
