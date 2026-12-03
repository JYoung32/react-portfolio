import type { Project } from '../types/project';
import { findContentProblems, sortProjects } from '../lib/projects';

/**
 * Collects every project file in ./projects at build time.
 * Drop a new file in that folder and it appears on the site.
 */
const modules = import.meta.glob<{ default: Project }>('./projects/*.ts', { eager: true });

export const projects: Project[] = sortProjects(Object.values(modules).map((m) => m.default));

if (import.meta.env.DEV) {
  for (const problem of findContentProblems(projects)) {
    console.warn(`[content] ${problem}`);
  }
}
