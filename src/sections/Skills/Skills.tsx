import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { skillGroups } from '../../content/skills';
import type { SectionProps } from '../../types/section';
import styles from './Skills.module.css';

export function Skills({ id, label }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <div className="page">
        <SectionHeading id={headingId} label={label} />
        <dl className={styles.groups}>
          {skillGroups.map((group) => (
            <div key={group.label} className={styles.group}>
              <dt className={styles.label}>{group.label}</dt>
              <dd className={styles.skills}>{group.skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
