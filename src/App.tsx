import { Navbar } from './components/Navbar/Navbar';
import { sections } from './config/site.config';
import { profile } from './content/profile';
import { useTheme } from './hooks/useTheme';
import styles from './App.module.css';

// Computed once at load, not on every render.
const YEAR = new Date().getFullYear();

export function App() {
  const { theme, toggleTheme } = useTheme();
  const enabled = sections.filter((s) => s.enabled);
  const navItems = enabled.filter((s) => s.showInNav).map(({ id, label }) => ({ id, label }));

  return (
    <>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <Navbar name={profile.name} items={navItems} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1} className={styles.main}>
        {enabled.map(({ id, label, component: Section }) => (
          <Section key={id} id={id} label={label} />
        ))}
      </main>
      <footer className={styles.footer}>
        <div className="page">
          <p>
            © {YEAR} {profile.name}. Built with React and TypeScript.{' '}
            <a href="https://github.com/JYoung32/react-portfolio" target="_blank" rel="noreferrer">
              View the source
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
