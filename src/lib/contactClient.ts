import type { ContactErrors } from './contact';

export const CONTACT_ENDPOINT = '/api/contact';

export type SendResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: ContactErrors };

/** Response body shape returned by /api/contact. */
interface ContactResponseBody {
  ok?: boolean;
  error?: string;
  fields?: ContactErrors;
}

/** Posts the form to /api/contact and turns every outcome into a SendResult. */
export async function sendContactMessage(
  payload: Record<string, string>,
  fetchImpl: typeof fetch = fetch,
): Promise<SendResult> {
  let response: Response;
  try {
    response = await fetchImpl(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, message: 'Message not sent: check your connection and try again.' };
  }

  let body: ContactResponseBody = {};
  try {
    body = (await response.json()) as ContactResponseBody;
  } catch {
    // Non-JSON response (e.g. a platform error page); fall through to the generic message.
  }

  if (response.ok && body.ok) return { ok: true };
  return {
    ok: false,
    message: body.error ?? 'Message not sent: the server had a problem. Try again, or email me directly.',
    fieldErrors: body.fields,
  };
}
