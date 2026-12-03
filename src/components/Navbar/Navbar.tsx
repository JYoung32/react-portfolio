import { useActiveSection } from '../../hooks/useActiveSection';
import type { Theme } from '../../hooks/useTheme';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Navbar.module.css';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  name: string;
  items: readonly NavItem[];
  theme: Theme;
  onToggleTheme: () => void;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0] ?? '')
    .join('');
}

export function Navbar({ name, items, theme, onToggleTheme }: NavbarProps) {
  const active = useActiveSection(items.map((item) => item.id));

  return (
    <header className={styles.bar}>
      <div className={`page ${styles.inner}`}>
        <a href="#top" className={styles.brand}>
          <span className={styles.brandFull}>{name}</span>
          <span className={styles.brandShort} aria-hidden="true">
            {initials(name)}
          </span>
        </a>
        <nav aria-label="Sections" className={styles.nav}>
          <ul className={styles.links}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </div>
    </header>
  );
}
