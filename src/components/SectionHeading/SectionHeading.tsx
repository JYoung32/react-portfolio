import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  /** id for aria-labelledby on the parent section. */
  id: string;
  label: string;
}

/** Renders a section heading styled as a code comment, e.g. "// projects". */
export function SectionHeading({ id, label }: SectionHeadingProps) {
  return (
    <h2 id={id} className={styles.heading}>
      <span className={styles.slashes} aria-hidden="true">
        //{' '}
      </span>
      {label.toLowerCase()}
    </h2>
  );
}
