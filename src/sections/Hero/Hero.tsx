import button from '../../components/Button/Button.module.css';
import { profile } from '../../content/profile';
import type { SectionProps } from '../../types/section';
import styles from './Hero.module.css';

export function Hero({ id }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.hero}>
      <div className={`page ${styles.grid}`}>
        <div className={styles.text}>
          {/* Decorative terminal prompt; the h1 below carries the meaning. */}
          <p className={styles.prompt} aria-hidden="true">
            <span className={styles.user}>{profile.handle}@portfolio</span>
            <span className={styles.path}>:~$</span> whoami
            <span className={styles.cursor} />
          </p>
          <h1 id={headingId} className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.intro}>{profile.intro}</p>
          <div className={styles.actions}>
            <a href="#projects" className={`${button.button} ${button.primary}`}>
              See projects
            </a>
            <a href={profile.resumeUrl} download className={`${button.button} ${button.secondary}`}>
              Download resume (PDF)
            </a>
            <a href="#contact" className={`${button.button} ${button.secondary}`}>
              Get in touch
            </a>
          </div>
        </div>
        <img
          className={styles.photo}
          src={profile.headshot.src}
          alt={profile.headshot.alt}
          width={profile.headshot.width}
          height={profile.headshot.height}
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
