/**
 * Contact form rules, shared by the browser form and the /api/contact function
 * so both sides always agree on what's valid.
 *
 * Keep this file free of browser-only and Node-only APIs.
 */

export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  messageMax: 5000,
} as const;

/** Name of the hidden "honeypot" field. Real visitors never fill it in; bots often do. */
export const HONEYPOT_FIELD = 'website';

export type ContactField = 'name' | 'email' | 'message';

export interface ContactData {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactValidation =
  | { ok: true; data: ContactData; isBot: boolean }
  | { ok: false; errors: ContactErrors };

// Deliberately simple: one @, something before it, a dot in the domain, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key];
  return typeof value === 'string' ? value.trim() : '';
}

/** Accepts anything (e.g. parsed JSON) and returns clean data or field errors. */
export function validateContact(input: unknown): ContactValidation {
  const source: Record<string, unknown> =
    typeof input === 'object' && input !== null ? (input as Record<string, unknown>) : {};

  const data: ContactData = {
    name: readString(source, 'name'),
    email: readString(source, 'email'),
    message: readString(source, 'message'),
  };
  const errors: ContactErrors = {};

  if (!data.name) errors.name = 'Enter your name.';
  else if (data.name.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Keep your name under ${CONTACT_LIMITS.nameMax} characters.`;
  }

  if (!data.email) errors.email = 'Enter your email so I can reply.';
  else if (data.email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(data.email)) {
    errors.email = 'Enter an email address like name@example.com.';
  }

  if (!data.message) errors.message = 'Enter a message.';
  else if (data.message.length < CONTACT_LIMITS.messageMin) {
    errors.message = `Write at least ${CONTACT_LIMITS.messageMin} characters.`;
  } else if (data.message.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Keep your message under ${CONTACT_LIMITS.messageMax} characters.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data, isBot: readString(source, HONEYPOT_FIELD) !== '' };
}
