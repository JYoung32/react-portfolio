/**
 * POST /api/contact: Vercel serverless function behind the portfolio's contact form.
 *
 * Required environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      API key from resend.com
 *   CONTACT_TO_EMAIL    where messages are delivered
 *   CONTACT_FROM_EMAIL  sender address (must be allowed by Resend, e.g. onboarding@resend.dev while testing)
 *
 * Vercel only routes POST here; other methods get 405 automatically.
 */
import { createContactHandler } from './_lib/contactHandler.js';
import { createResendProvider } from './_lib/email.js';
import { createRateLimiter } from './_lib/rateLimit.js';

const handleContact = createContactHandler({
  // 5 messages per visitor per 10 minutes (per function instance; see rateLimit.ts).
  rateLimiter: createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 }),
  getEmail: () => {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !to || !from) return null;
    return { provider: createResendProvider(apiKey), config: { to, from } };
  },
});

export function POST(request: Request): Promise<Response> {
  return handleContact(request);
}
