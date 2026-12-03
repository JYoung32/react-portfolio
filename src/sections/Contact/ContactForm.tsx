import { useId, useState, type FormEvent } from 'react';
import button from '../../components/Button/Button.module.css';
import { CONTACT_LIMITS, HONEYPOT_FIELD, validateContact, type ContactErrors, type ContactField } from '../../lib/contact';
import { sendContactMessage } from '../../lib/contactClient';
import styles from './Contact.module.css';

type FormStatus =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent' }
  | { state: 'failed'; message: string };

const FIELDS: { name: ContactField; label: string; type: 'text' | 'email' | 'textarea'; autoComplete?: string }[] = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Message', type: 'textarea' },
];

export function ContactForm() {
  const baseId = useId();
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(
      [...new FormData(form).entries()].map(([key, value]) => [key, String(value)]),
    );

    // Same rules as the server, so most mistakes are caught before sending.
    const check = validateContact(payload);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus({ state: 'idle' });
      focusFirstError(form, check.errors);
      return;
    }

    setErrors({});
    setStatus({ state: 'sending' });
    const result = await sendContactMessage(payload);
    if (result.ok) {
      form.reset();
      setStatus({ state: 'sent' });
    } else {
      setErrors(result.fieldErrors ?? {});
      setStatus({ state: 'failed', message: result.message });
    }
  }

  const sending = status.state === 'sending';

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {FIELDS.map((field) => {
        const id = `${baseId}-${field.name}`;
        const errorId = `${id}-error`;
        const error = errors[field.name];
        const common = {
          id,
          name: field.name,
          required: true,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? errorId : undefined,
          className: styles.input,
        };
        return (
          <div key={field.name} className={styles.field}>
            <label htmlFor={id} className={styles.label}>
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea {...common} rows={6} maxLength={CONTACT_LIMITS.messageMax} />
            ) : (
              <input
                {...common}
                type={field.type}
                autoComplete={field.autoComplete}
                maxLength={field.name === 'name' ? CONTACT_LIMITS.nameMax : CONTACT_LIMITS.emailMax}
              />
            )}
            {error && (
              <p id={errorId} className={styles.error}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${baseId}-${HONEYPOT_FIELD}`}>Leave this field empty</label>
        <input id={`${baseId}-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.submitRow}>
        <button type="submit" className={`${button.button} ${button.primary}`} disabled={sending}>
          {sending ? 'Sending message…' : 'Send message'}
        </button>
        <p className={styles.status} role="status" aria-live="polite">
          {status.state === 'sent' && (
            <span className={styles.success}>Message sent. I'll reply to the email you entered.</span>
          )}
          {status.state === 'failed' && <span className={styles.failure}>{status.message}</span>}
        </p>
      </div>
    </form>
  );
}

function focusFirstError(form: HTMLFormElement, errors: ContactErrors) {
  const first = FIELDS.find((f) => errors[f.name]);
  if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
}
