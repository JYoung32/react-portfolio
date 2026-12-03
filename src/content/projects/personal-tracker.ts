import type { Project } from '../../types/project';

export default {
  slug: 'personal-tracker',
  title: 'Personal Tracker',
  summary:
    'Tracks daily to-dos, hobbies, and custom trackers. Recurring maintenance tasks from each tracker show up on the to-do list automatically.',
  category: 'web-app',
  tags: ['React', 'Vite', 'MUI', 'Supabase', 'PostgreSQL', 'Vitest', 'GitHub Actions'],
  // Demo hidden until PT-FIX is done (revival plan RD4).
  status: 'in-progress',
  featured: true,
  order: 1,
  links: {
    repo: 'https://github.com/JYoung32/personal-tracker',
    demo: 'https://jyoung32.github.io/personal-tracker/',
  },
} satisfies Project;
