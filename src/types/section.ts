import type { ComponentType } from 'react';

/**
 * A page section registered in `src/config/site.config.ts`.
 * The page renders enabled sections in order and builds the nav from them.
 */
export interface SectionDefinition {
  /** Used as the element id and the anchor (#id). Must be unique. */
  id: string;
  /** Nav text and heading label. */
  label: string;
  showInNav: boolean;
  enabled: boolean;
  component: ComponentType<SectionProps>;
}

/** Props every section component receives. */
export interface SectionProps {
  id: string;
  label: string;
}
