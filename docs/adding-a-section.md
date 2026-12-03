# Adding a section

Example: a "Certifications" section.

1. **Create the folder** `src/sections/Certifications/` with:

   `Certifications.tsx`
   ```tsx
   import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
   import type { SectionProps } from '../../types/section';
   import styles from './Certifications.module.css';

   export function Certifications({ id, label }: SectionProps) {
     const headingId = `${id}-heading`;
     return (
       <section id={id} aria-labelledby={headingId} className={styles.section}>
         <div className="page">
           <SectionHeading id={headingId} label={label} />
           {/* content */}
         </div>
       </section>
     );
   }
   ```

   `Certifications.module.css`
   ```css
   .section {
     padding-block: var(--space-16);
     border-top: 1px solid var(--color-rule);
   }
   ```

2. **Put the content in `src/content/`** (e.g. `certifications.ts`) with a type in `src/types/`, not hard-coded in the component, so text changes never touch UI code.

3. **Register it** in `src/config/site.config.ts`:

   ```ts
   { id: 'certifications', label: 'Certifications', showInNav: true, enabled: true, component: Certifications },
   ```

   Its position in the array is its position on the page. The nav link is added automatically.

## Rules

- `id` must be unique; it becomes the `#anchor`.
- Use design tokens (`var(--...)`) from `src/styles/tokens.css`, not raw colors or sizes, so light/dark works automatically.
- Each section owns its spacing (`padding-block`) so sections never fight over margins.
- To hide a section temporarily, set `enabled: false`.
