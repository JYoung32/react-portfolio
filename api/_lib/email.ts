/**
 * Email sending, behind a small interface so the provider can be swapped
 * (Resend today; SendGrid, Postmark, etc. later) without touching the handler.
 *
 * Files in api/_lib are not deployed as endpoints: Vercel ignores paths starting with "_".
 */

export interface EmailMessage {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
}

export interface EmailProvider {
  /** Resolves when the provider accepts the message; throws otherwise. */
  send(message: EmailMessage): Promise<void>;
}

export class EmailSendError extends Error {
  readonly status: number | undefined;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'EmailSendError';
    this.status = status;
  }
}

/** Resend REST API: https://resend.com/docs/api-reference/emails/send-email */
export function createResendProvider(apiKey: string, fetchImpl: typeof fetch = fetch): EmailProvider {
  return {
    async send(message) {
      const response = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: message.from,
          to: [message.to],
          reply_to: message.replyTo,
          subject: message.subject,
          text: message.text,
        }),
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        throw new EmailSendError(`Resend rejected the message: ${detail.slice(0, 300)}`, response.status);
      }
    },
  };
}
