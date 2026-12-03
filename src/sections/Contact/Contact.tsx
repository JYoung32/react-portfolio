import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { profile } from '../../content/profile';
import type { SectionProps } from '../../types/section';
import { ContactForm } from './ContactForm';
import styles from './Contact.module.css';

export function Contact({ id, label }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <div className="page">
        <SectionHeading id={headingId} label={label} />
        <div className={styles.grid}>
          <div className={styles.aside}>
            <p className={styles.lead}>
              Have a project, a role, or a question about something here? Send a message and I'll reply by
              email.
            </p>
            <dl className={styles.direct}>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              {profile.links.map((link) => (
                <div key={link.label}>
                  <dt>{link.label}</dt>
                  <dd>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.display}
                    </a>
                  </dd>
                </div>
              ))}
              <div>
                <dt>Resume</dt>
                <dd>
                  <a href={profile.resumeUrl} download>
                    Download PDF
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
