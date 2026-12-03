/**
 * Project schema.
 *
 * Every file in `src/content/projects/` must export a value of this type.
 * Adding a project = adding one file; no component changes needed.
 * See docs/adding-a-project.md.
 */

/** Categories and their display labels. Add a key here to create a new category. */
export const PROJECT_CATEGORIES = {
  'web-app': 'Web apps',
  servicenow: 'ServiceNow',
} as const;

export type ProjectCategory = keyof typeof PROJECT_CATEGORIES;

/**
 * - `active`: maintained and (if it has a demo) the demo works
 * - `in-progress`: being updated; demo link hidden until it works again
 * - `legacy`: old version; demo is offline, code is still viewable
 */
export type ProjectStatus = 'active' | 'in-progress' | 'legacy';

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  active: 'Live',
  'in-progress': 'Update in progress',
  legacy: 'Demo offline',
};

export interface ProjectMedia {
  /** Path under /public, e.g. "/media/projects/safe-flight.webp" */
  src: string;
  /** Describe what the image shows, for screen readers. */
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  /** Unique, URL-safe id, e.g. "safe-flight". */
  slug: string;
  title: string;
  /** One or two plain sentences: what it does for the user. */
  summary: string;
  category: ProjectCategory;
  tags: string[];
  status: ProjectStatus;
  /** Featured projects show first; the rest appear behind "Show all". */
  featured: boolean;
  /** Lower numbers show first. */
  order: number;
  media?: ProjectMedia;
  links: {
    repo?: string;
    /** Only rendered when status is "active". */
    demo?: string;
  };
}
