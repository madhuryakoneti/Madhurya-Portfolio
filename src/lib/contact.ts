export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

export type ContactFormErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';

  if (!subject) errors.subject = 'Please enter a subject.';
  else if (subject.length > 150) errors.subject = 'Subject must be 150 characters or fewer.';

  if (message.length < 10) errors.message = 'Your message should be at least 10 characters.';
  else if (message.length > 5000) errors.message = 'Your message must be 5,000 characters or fewer.';

  return errors;
}

export async function sendContactMessage(values: ContactFormValues): Promise<void> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  let response: Response;
  try {
    response = await fetch(`${supabaseUrl}/functions/v1/send-contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${anonKey}`,
        Apikey: anonKey,
      },
      body: JSON.stringify(values),
    });
  } catch {
    throw new Error('We could not reach the server. Check your connection and try again.');
  }

  const data: unknown = await response.json().catch(() => null);
  const body = data && typeof data === 'object' ? (data as { ok?: unknown; error?: unknown }) : null;

  if (!response.ok || body?.ok !== true) {
    const fallback = 'Something went wrong. Please try again or email me directly.';
    throw new Error(typeof body?.error === 'string' ? body.error : fallback);
  }
}
