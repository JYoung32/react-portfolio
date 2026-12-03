import { Contact } from '../sections/Contact/Contact';
import { Hero } from '../sections/Hero/Hero';
import { Projects } from '../sections/Projects/Projects';
import { Skills } from '../sections/Skills/Skills';
import type { SectionDefinition } from '../types/section';

/**
 * Section registry: the single place that decides which sections appear and in what order.
 * - Reorder: move an entry.
 * - Hide: set `enabled: false`.
 * - Add: build a component in src/sections/<Name>/ and register it here.
 * See docs/adding-a-section.md.
 */
export const sections: SectionDefinition[] = [
  { id: 'top', label: 'Intro', showInNav: false, enabled: true, component: Hero },
  { id: 'skills', label: 'Skills', showInNav: true, enabled: true, component: Skills },
  { id: 'projects', label: 'Projects', showInNav: true, enabled: true, component: Projects },
  { id: 'contact', label: 'Contact', showInNav: true, enabled: true, component: Contact },
];
