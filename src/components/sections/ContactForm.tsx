import { useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { sendContactMessage, validateContactForm, type ContactFormErrors, type ContactFormValues } from '@/lib/contact';

const EMPTY_VALUES: ContactFormValues = { name: '', email: '', subject: '', message: '', website: '' };

const INPUT_CLASS =
  'w-full rounded-2xl border border-ivory-300 bg-white/70 px-4 py-3 text-base text-charcoal-400 placeholder:text-charcoal-300/50 transition-colors focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-300/50 dark:border-charcoal-100 dark:bg-charcoal-200/60 dark:text-ivory-50 dark:placeholder:text-ivory-200/40 dark:focus:border-lavender-400 dark:focus:ring-lavender-500/40';

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-charcoal-400 dark:text-ivory-100">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

type SubmitState = { status: 'idle' } | { status: 'sending' } | { status: 'success' } | { status: 'error'; message: string };

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submit, setSubmit] = useState<SubmitState>({ status: 'idle' });

  const sending = submit.status === 'sending';

  const updateField = (field: keyof ContactFormValues) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (field !== 'website' && errors[field as keyof ContactFormErrors]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.values(validation).some(Boolean)) return;

    setSubmit({ status: 'sending' });
    try {
      await sendContactMessage(values);
      setValues(EMPTY_VALUES);
      setSubmit({ status: 'success' });
    } catch (err) {
      setSubmit({ status: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' });
    }
  };

  if (submit.status === 'success') {
    return (
      <div role="status" className="card flex flex-col items-start gap-4 p-7 sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-500 dark:bg-sage-500/15 dark:text-sage-300">
          <CheckCircle2 size={22} aria-hidden="true" />
        </span>
        <h3 className="font-serif text-2xl font-semibold text-charcoal-400 dark:text-ivory-50">Thank you, your message is on its way.</h3>
        <p className="text-sm leading-relaxed text-charcoal-300/80 dark:text-ivory-200/70">
          I read every message and will reply by email as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setSubmit({ status: 'idle' })}
          className="rounded-full border border-ivory-300 bg-white/60 px-5 py-2.5 text-sm font-medium text-charcoal-300 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-100 dark:bg-charcoal-200/60 dark:text-ivory-100 dark:hover:border-lavender-400/60 dark:hover:text-lavender-200"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="card p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={updateField('name')}
            disabled={sending}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={INPUT_CLASS}
          />
        </Field>
        <Field id="contact-email" label="Email" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={updateField('email')}
            disabled={sending}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={INPUT_CLASS}
          />
        </Field>
        <Field id="contact-subject" label="Subject" error={errors.subject} className="md:col-span-2">
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={updateField('subject')}
            disabled={sending}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={INPUT_CLASS}
          />
        </Field>
        <Field id="contact-message" label="Message" error={errors.message} className="md:col-span-2">
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={values.message}
            onChange={updateField('message')}
            disabled={sending}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${INPUT_CLASS} resize-y`}
          />
        </Field>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={updateField('website')}
        />
      </div>

      {submit.status === 'error' && (
        <p role="alert" className="mt-6 rounded-2xl border border-red-300/70 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200">
          {submit.message}
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-charcoal-300/65 dark:text-ivory-200/55">Your email is only used to reply to you.</p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-400 px-6 py-3 text-sm font-medium text-ivory-50 transition-all hover:bg-charcoal-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-400 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-lavender-400 dark:text-charcoal-400 dark:hover:bg-lavender-300"
        >
          {sending ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
          {sending ? 'Sending...' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
