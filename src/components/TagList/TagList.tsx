import styles from './TagList.module.css';

interface TagListProps {
  tags: readonly string[];
  /** Accessible name for the list, e.g. "Built with". */
  label: string;
}

/** Technology tags, styled like code tokens. */
export function TagList({ tags, label }: TagListProps) {
  return (
    <ul className={styles.list} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
