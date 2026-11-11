const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const RECIPIENT = "madhurya.koneti28@gmail.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function parseInput(raw: unknown): { ok: true; value: ContactInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Please fill in the form and try again." };
  const body = raw as Record<string, unknown>;
  const field = (key: string) => (typeof body[key] === "string" ? (body[key] as string).trim() : "");

  const value: ContactInput = {
    name: field("name"),
    email: field("email"),
    subject: field("subject"),
    message: field("message"),
    website: field("website"),
  };

  if (value.name.length < 1 || value.name.length > 100) return { ok: false, error: "Please enter your name." };
  if (value.email.length > 254 || !EMAIL_PATTERN.test(value.email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (value.subject.length < 1 || value.subject.length > 150) return { ok: false, error: "Please enter a subject." };
  if (value.message.length < 10 || value.message.length > 5000) {
    return { ok: false, error: "Your message should be between 10 and 5,000 characters." };
  }
  return { ok: true, value };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") return json({ ok: false, error: "Method not allowed." }, 405);

    const parsed = parseInput(await req.json().catch(() => null));
    if (!parsed.ok) return json({ ok: false, error: parsed.error }, 400);

    const { name, email, subject, message, website } = parsed.value;

    if (website) return json({ ok: true });

    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) return json({ ok: false, error: "The contact form is not configured yet." }, 500);

    const from = Deno.env.get("CONTACT_FROM_EMAIL");
    if (!from) return json({ ok: false, error: "The contact form is not configured yet." }, 500);

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT],
        reply_to: email,
        subject: `Portfolio message: ${singleLine(subject)}`,
        text: `From: ${singleLine(name)} <${email}>\n\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      console.error("Resend rejected the message", resendResponse.status, await resendResponse.text());
      return json({ ok: false, error: "We could not send your message. Please try again later." }, 502);
    }

    return json({ ok: true });
  } catch (err) {
    console.error("send-contact failed", err);
    return json({ ok: false, error: "Something went wrong. Please try again." }, 500);
  }
});
