import type { Profile } from '../types/profile';

export const profile: Profile = {
  name: 'Joseph Young',
  handle: 'joe',
  title: 'Senior Software Engineer',
  // DRAFT intro: replace with Joe's own words (requirements Q13).
  intro:
    'I build on ServiceNow for a living: flows, approval workflows, and integrations that connect the platform to tools like Microsoft 365. Outside client work, I build full-stack web apps with React, TypeScript, and Node.',
  email: 'Joseph.Young.Dev@gmail.com',
  // Placeholder headshot from the 2020 site (requirements Q12).
  headshot: {
    src: '/images/headshot.webp',
    alt: 'Joseph Young',
    width: 480,
    height: 546,
  },
  // Placeholder: 2020 web-dev resume until the new one is ready (requirements Q6).
  resumeUrl: '/resume.pdf',
  links: [
    { label: 'GitHub', href: 'https://github.com/JYoung32', display: 'github.com/JYoung32' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/joe-young-8a499a18a/',
      display: 'linkedin.com/in/joe-young',
    },
  ],
};
