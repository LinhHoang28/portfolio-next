'use client';

import { useActionState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import {
  submitContactAction,
  type ContactFormState,
} from '@/app/actions/contact';
import { Button } from '@/components/ui/button';

const initialState: ContactFormState = {
  status: 'idle',
};

const inputBaseClass =
  'w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-[invalid=true]:border-destructive';

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      noValidate
      className="mx-auto mt-6 flex max-w-lg flex-col gap-4 rounded-2xl border bg-card p-6 text-left shadow-xs"
    >
      {/* Honeypot chống spam tự động */}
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
            Họ tên
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            defaultValue={state.values?.name ?? ''}
            placeholder="Ví dụ: Nguyễn Văn A"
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
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            defaultValue={state.values?.email ?? ''}
            placeholder="ten@example.com"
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
          Chủ đề
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          defaultValue={state.values?.subject ?? ''}
          placeholder="Ví dụ: Trao đổi về dự án Web / Embedded"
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
          Nội dung
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          defaultValue={state.values?.message ?? ''}
          placeholder="Chia sẻ ngắn gọn nhu cầu hoặc thông tin bạn muốn trao đổi..."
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

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-muted-foreground">
          Xử lý qua Next.js Server Action
        </p>
        <Button type="submit" disabled={isPending} className="cursor-pointer">
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Đang gửi...
            </>
          ) : (
            <>
              <Send className="size-4" />
              Gửi tin nhắn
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
