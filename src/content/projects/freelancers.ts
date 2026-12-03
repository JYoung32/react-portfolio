import type { Project } from '../../types/project';

export default {
  slug: 'freelancers',
  title: 'Freelancers',
  summary:
    'Finds a local professional for a job, or lets a professional list themselves so others can find them.',
  category: 'web-app',
  tags: ['Node.js', 'Express', 'Handlebars', 'MySQL', 'Sequelize'],
  status: 'legacy',
  featured: true,
  order: 3,
  media: {
    src: '/media/projects/freelancers.webp',
    alt: 'Freelancers directory table listing professionals by trade, state, and rate',
    width: 640,
    height: 288,
  },
  links: { repo: 'https://github.com/JYoung32/freelancers' },
} satisfies Project;
