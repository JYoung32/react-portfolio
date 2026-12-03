import type { SkillGroup } from '../types/profile';

// Built from Joe's stated work and the stacks in his GitHub repos. Review before launch.
export const skillGroups: SkillGroup[] = [
  {
    label: 'servicenow',
    skills: ['Flow Designer', 'Business rules', 'Approval workflows', 'REST integrations', 'Microsoft Graph API'],
  },
  {
    label: 'frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'Angular', 'HTML', 'CSS'],
  },
  {
    label: 'backend',
    skills: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    label: 'data',
    skills: ['PostgreSQL', 'Supabase', 'MongoDB', 'MySQL'],
  },
  {
    label: 'tooling',
    skills: ['Git', 'GitHub Actions', 'Vite', 'Vitest'],
  },
];
