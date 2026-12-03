import { validateContact } from '../../src/lib/contact.js';
import type { EmailProvider } from './email.js';
import type { RateLimiter } from './rateLimit.js';

export interface ContactConfig {
  to: string;
  from: string;
}

export interface ContactHandlerDeps {
  rateLimiter: RateLimiter;
  /** Returns null when required settings are missing, so the handler can answer clearly. */
  getEmail: () => { provider: EmailProvider; config: ContactConfig } | null;
  log?: (message: string, detail?: unknown) => void;
}

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

/**
 * Builds the POST /api/contact handler. Dependencies are passed in so the
 * handler can be tested without real email or environment variables.
 */
export function createContactHandler(deps: ContactHandlerDeps) {
  const log = deps.log ?? ((message, detail) => console.error(message, detail));

  return async function handleContact(request: Request): Promise<Response> {
    if (!deps.rateLimiter.allow(clientKey(request))) {
      return json(429, { error: 'Too many messages in a short time. Wait a few minutes and try again.' });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json(400, { error: 'Message not sent: the form data was unreadable. Reload the page and try again.' });
    }

    const result = validateContact(body);
    if (!result.ok) {
      return json(400, { error: 'Fix the highlighted fields and send again.', fields: result.errors });
    }

    // Bots that filled the honeypot get a normal-looking success, and nothing is sent.
    if (result.isBot) return json(200, { ok: true });

    const email = deps.getEmail();
    if (!email) {
      log('[contact] Missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL');
      return json(500, { error: 'Message not sent: the contact form isn\'t set up yet. Email me directly instead.' });
    }

    const { name, email: replyTo, message } = result.data;
    try {
      await email.provider.send({
        to: email.config.to,
        from: email.config.from,
        replyTo,
        subject: `Portfolio message from ${name}`,
        text: `From: ${name} <${replyTo}>\n\n${message}`,
      });
    } catch (error) {
      log('[contact] Email provider failed', error);
      return json(502, { error: 'Message not sent: the email service had a problem. Try again, or email me directly.' });
    }

    return json(200, { ok: true });
  };
}
