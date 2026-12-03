# Adding a project

1. **Add an image** (optional) to `public/media/projects/`, e.g. `my-app.webp`. Aim for about 1280px wide and under 200 KB. Note its width and height.

2. **Create a content file** at `src/content/projects/my-app.ts`:

   ```ts
   import type { Project } from '../../types/project';

   export default {
     slug: 'my-app',                 // lowercase-with-hyphens, unique
     title: 'My App',
     summary: 'One or two plain sentences about what it does for the user.',
     category: 'web-app',            // or 'servicenow'
     tags: ['React', 'TypeScript'],
     status: 'active',               // 'active' | 'in-progress' | 'legacy'
     featured: true,                 // false = shown only after "Show all"
     order: 5,                       // lower shows first
     media: {
       src: '/media/projects/my-app.webp',
       alt: 'What the screenshot shows',
       width: 1280,
       height: 720,
     },
     links: {
       repo: 'https://github.com/JYoung32/my-app',
       demo: 'https://my-app.vercel.app', // shown only when status is 'active'
     },
   } satisfies Project;
   ```

3. **Run** `npm run dev`. The project appears automatically. If something's off, the editor flags it (wrong field or value), and the browser console warns about duplicate slugs or missing links.

## Changing a project's status

When a revived project's demo works again, change `status` to `'active'` and make sure `links.demo` is set. The "Open live demo" link appears and the label changes to "Live".

## Adding a category

Add a key and label to `PROJECT_CATEGORIES` in `src/types/project.ts`. The filter shows it once at least one project uses it.

## Writing guidelines

- Summary: what it does for the user, not how it's built (tags cover that). Keep it to about 160 characters.
- Tags: 3–7 of the most meaningful technologies.
- Alt text: describe what's on screen.
- Keep `featured` projects to 3–6 so the page stays scannable.
