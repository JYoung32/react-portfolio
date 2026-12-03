import type { Project, ProjectCategory } from '../types/project';

/** Featured first, then by `order`, then by title. Returns a new array. */
export function sortProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      a.order - b.order ||
      a.title.localeCompare(b.title),
  );
}

/** Categories that have at least one project, in first-seen order. */
export function categoriesInUse(projects: readonly Project[]): ProjectCategory[] {
  return [...new Set(projects.map((p) => p.category))];
}

export type CategoryFilter = ProjectCategory | 'all';

export function filterProjects(
  projects: readonly Project[],
  category: CategoryFilter,
  showAll: boolean,
): Project[] {
  return projects.filter(
    (p) => (category === 'all' || p.category === category) && (showAll || p.featured),
  );
}

/** Content problems a developer should fix. Empty array means the content is fine. */
export function findContentProblems(projects: readonly Project[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const p of projects) {
    if (seen.has(p.slug)) problems.push(`Duplicate project slug "${p.slug}"`);
    seen.add(p.slug);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) {
      problems.push(`Slug "${p.slug}" must be lowercase words joined by hyphens`);
    }
    if (!p.links.repo && !visibleDemoLink(p)) {
      problems.push(`Project "${p.slug}" has no visible links (add a repo, or a demo with status "active")`);
    }
  }
  return problems;
}

/** The demo link is only shown when the project is live. */
export function visibleDemoLink(project: Project): string | undefined {
  return project.status === 'active' ? project.links.demo : undefined;
}
