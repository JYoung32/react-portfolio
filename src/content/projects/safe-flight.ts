import type { Project } from '../../types/project';

export default {
  slug: 'safe-flight',
  title: 'Safe Flight',
  summary:
    'Plans a flight itinerary around airlines with strong safety records. Includes account sign-up and login.',
  category: 'web-app',
  tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Passport.js'],
  status: 'legacy',
  featured: true,
  order: 2,
  media: {
    src: '/media/projects/safe-flight.webp',
    alt: 'Safe Flight register and sign-in screens',
    width: 640,
    height: 288,
  },
  links: { repo: 'https://github.com/JYoung32/safe-flight' },
} satisfies Project;
