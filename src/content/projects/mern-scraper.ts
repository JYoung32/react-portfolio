import type { Project } from '../../types/project';

export default {
  slug: 'mern-scraper',
  title: 'MERN Scraper',
  summary: 'Scrapes current news articles so you can save the ones you want and add notes to them.',
  category: 'web-app',
  tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Cheerio'],
  status: 'legacy',
  featured: false,
  order: 4,
  media: {
    src: '/media/projects/react-mongo-scraper.webp',
    alt: 'MERN Scraper list of scraped news headlines with save buttons',
    width: 640,
    height: 288,
  },
  links: { repo: 'https://github.com/JYoung32/react-mongo-scraper' },
} satisfies Project;
