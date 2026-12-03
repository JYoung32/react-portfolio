import { useState } from 'react';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { projects } from '../../content/loadProjects';
import { categoriesInUse, filterProjects, type CategoryFilter } from '../../lib/projects';
import { PROJECT_CATEGORIES } from '../../types/project';
import type { SectionProps } from '../../types/section';
import { ProjectItem } from './ProjectItem';
import styles from './Projects.module.css';

export function Projects({ id, label }: SectionProps) {
  const headingId = `${id}-heading`;
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [showAll, setShowAll] = useState(false);

  const categories = categoriesInUse(projects);
  const visible = filterProjects(projects, category, showAll);
  const hiddenCount = filterProjects(projects, category, true).length - visible.length;

  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <div className="page">
        <SectionHeading id={headingId} label={label} />

        {categories.length > 1 && (
          <div className={styles.filters} role="group" aria-label="Filter projects by category">
            {(['all', ...categories] as const).map((value) => (
              <button
                key={value}
                type="button"
                className={styles.filter}
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
              >
                {value === 'all' ? 'All' : PROJECT_CATEGORIES[value]}
              </button>
            ))}
          </div>
        )}

        <ul className={styles.list}>
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectItem project={project} />
            </li>
          ))}
        </ul>

        {visible.length === 0 && <p className={styles.empty}>No projects in this category yet.</p>}

        {(hiddenCount > 0 || showAll) && (
          <button type="button" className={styles.more} onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Show featured only' : `Show all projects (${hiddenCount} more)`}
          </button>
        )}
      </div>
    </section>
  );
}
