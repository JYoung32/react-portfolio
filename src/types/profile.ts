export interface SocialLink {
  label: string;
  href: string;
  /** Text shown to the visitor, e.g. "github.com/JYoung32". */
  display: string;
}

export interface Profile {
  name: string;
  /** Short handle used in the hero prompt line, e.g. "joe". */
  handle: string;
  title: string;
  intro: string;
  email: string;
  headshot: { src: string; alt: string; width: number; height: number };
  /** Path under /public. */
  resumeUrl: string;
  links: SocialLink[];
}

export interface SkillGroup {
  /** Shown as the group label, e.g. "servicenow". */
  label: string;
  skills: string[];
}
