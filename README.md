# Adhyayan Tiwari — Personal Portfolio

A dark, editorial, mobile-responsive engineering portfolio built with Next.js, React and TypeScript. It combines engineering case studies with stories about research, mentoring, leadership, writing and the person behind the work.

## Run locally

Requires Git and Node.js 20.9+ (Node 22 recommended), with npm available.

For a fresh checkout:

```bash
git clone https://github.com/adhyayan15/adhyayan-portfolio.git
cd adhyayan-portfolio
npm install
npm run dev
```

If you already have a checkout, open its repository root (the folder containing `package.json`) and run `npm install` and `npm run dev` there; skip the clone step.

Open http://localhost:3000. The development server stays running in that terminal; stop it with Ctrl+C before switching to a production preview.

### Check and preview a production build

```bash
npm run lint
npm run build
npm start
```

Run each command after the previous one succeeds, then open http://localhost:3000 to inspect the built site.

- `npm run lint` runs `tsc --noEmit`: it checks TypeScript types without emitting JavaScript. Despite the script name, it does not run ESLint.
- `npm run build` runs `next build` to create the production build.
- `npm start` runs `next start` to serve that build locally. Rebuild after edits before checking them in this preview.

The [Build verification workflow](.github/workflows/build.yml) uses Node.js 22, installs dependencies, and runs `npm run build` on pushes to `main` and on pull requests. It does not run the separate `lint` script.

### Keyboard and motion checks

After changing navigation, layout, or animation styles, check these behaviors in the local preview:

- Reload a page and press Tab to reveal **Skip to content**. Activate it and confirm it reaches the page's main content. The link in `src/app/layout.tsx` targets `#main`, so new pages need to preserve that target.
- At a narrow viewport, use the keyboard to open the **Menu** button. Confirm its label changes to **Close menu**, Escape closes it, and selecting a section link closes it and reaches the matching homepage section. These behaviors are implemented in `src/components/Navbar.tsx`.
- Enable reduced motion in your operating system or browser's rendering tools, then reload. Confirm that sections remain visible without waiting for a scroll reveal. `src/components/Reveal.tsx` checks the preference on mount, and the reduced-motion rules in `src/app/polish.css` make reveal content visible and shorten animations.

These are manual regression checks, not a claim that the site has passed a full accessibility audit.

## Organization

- `src/app/page.tsx` — homepage; Story → Impact → Education → Projects → Experience → Leadership → Beyond Engineering → Book → Contact
- `src/app/work/[slug]/page.tsx` — four detailed case studies with contextual demos
- `src/app/story`, `/experience`, `/research`, `/writing`, `/contact` — optional deeper pages
- `src/data/projects.ts` and `src/data/journey.ts` — structured project and experience information
- `src/app/globals.css` — foundation styles; `src/app/polish.css` — responsive and legibility improvements
- `public/images` — the owner's approved photography and SASE event images

The two interactive demos are implemented in browser components:

- [CounterDemo.tsx](src/components/CounterDemo.tsx), shown on `/work/bcd-decade-counter`, advances a React state value from 0 through 9 and wraps back to 0. **Reset** returns it to 0; the BCD text and seven-segment display reflect that value. It illustrates the output sequence rather than simulating circuit voltages or timing.
- [InferenceCompare.tsx](src/components/InferenceCompare.tsx), shown on `/work/reflex-vision`, displays saved benchmark values and toggles methodology text. It does not run inference or load benchmark CSVs. When updating measurements, keep its numeric constants, displayed latency labels, percentage, and methodology text consistent with the project entry in `src/data/projects.ts`.

Hardware designs are explicitly distinguished from physically tested builds.

## Updating navigation links

The `sections` array in [src/components/Navbar.tsx](src/components/Navbar.tsx) defines the navigation labels and homepage anchor IDs. Each link uses `/#<id>`, including when opened from a case study or another page; **Story** goes to `/#story`, not the separate `/story` page.

When renaming or adding a navigation entry, keep its `id` aligned with the corresponding section in [src/app/page.tsx](src/app/page.tsx). Changing only the label leaves the destination unchanged. After editing, follow the link from both the homepage and a `/work/<slug>` page and confirm it reaches the intended section.

## Adding or updating a project

Edit the `projects` array in [src/data/projects.ts](src/data/projects.ts), using its `Project` type and existing entries as the field checklist. The homepage and `/work` listing both render this array; [the case-study route](src/app/work/[slug]/page.tsx) uses the same entries for page content, metadata, and generated route parameters.

- Give each entry a unique, URL-friendly `slug` and keep it stable: links use `/work/<slug>`. If an existing slug changes, add a redirect in `next.config.ts` so old links still work.
- Include at least one `lessons` item. Project cards display `lessons[0]`, while the case study displays the full list.
- Use `imageAlt` to describe the main image and `imageCredit` to identify its source. Local image URLs use `/images/<filename>` for files under `public/images/`. Without an explicit credit, the case-study image label defaults to “IMAGE FROM THE PROJECT REPOSITORY.”
- Keep the written project count in `src/app/page.tsx` and this README in sync when adding or removing entries; those counts are not calculated from the array.
- Interactive demos are selected by explicit slug checks in the case-study route. Adding an entry does not automatically add a demo.

After an edit, run the checks above and preview the homepage, `/work`, and the affected `/work/<slug>` page. Check the card's **More detail** button, images, source link, and any redirect affected by a renamed slug.

## Updating experience and education

Edit roles, skills, and awards in [src/data/journey.ts](src/data/journey.ts). Check both the homepage and [the full experience page](src/app/experience/page.tsx) after making changes:

- The homepage puts entries with `category: 'Leadership'` in its Leadership section and shows only the first three highlights per role. The full `/experience` page shows every highlight and follows the order of the `experiences` array.
- Homepage experience ordering is defined separately by `showExperiences` in `src/app/page.tsx`; changing the array order alone may not produce the same order on both pages.
- Degree, graduation date, GPA, and coursework text are written directly in both `src/app/page.tsx` and `src/app/experience/page.tsx`. Update both when those details change, and keep any repeated GPA or award details in `honors` consistent.

### Updating page titles and sharing text

The site-wide title, description, and Open Graph sharing text are defined separately from visible page content in [src/app/layout.tsx](src/app/layout.tsx). When updating the portfolio introduction, review both the regular `description` and `openGraph.description`; changing homepage text alone does not update these fields. The sharing image is configured as `/images/campus-bulls.webp`, backed by `public/images/campus-bulls.webp`.

Case-study titles and descriptions come from each project's `title` and `summary` through `generateMetadata` in [the case-study route](src/app/work/[slug]/page.tsx). The same function sets project-specific Open Graph titles, descriptions, and the project's main image (with its alt text) when available. After metadata edits, check the rendered page title and description as well as the sharing preview.

## Deployment

Connect this GitHub repository to Vercel and deploy as a Next.js app from the repository root. New pushes to `main` trigger deployments when the Git integration is enabled. No environment variables are required.

If you move the site to a custom domain or a different deployment hostname, update `metadataBase` in [src/app/layout.tsx](src/app/layout.tsx). It currently points to `https://adhyayan-portfolio-rosy.vercel.app` and supplies the origin for relative metadata URLs, including the homepage sharing image. Changing the hosting domain alone does not change this value. After deploying, inspect the rendered `og:image` URL and confirm that it loads from the intended domain.

## Assets and privacy

The photographs are personal images provided by the portfolio owner; please do not reuse them without permission.

### Keeping résumé and contact links current

The résumé is linked as an external Google Doc. Its contents and sharing permissions are managed in Google Drive, not in this repository.

- If the résumé document URL changes, update both the `RESUME` constant in [src/app/page.tsx](src/app/page.tsx) and the résumé anchor in [src/app/contact/page.tsx](src/app/contact/page.tsx).
- Email and social links are also repeated on the homepage and contact page. The navigation's GitHub and LinkedIn URLs live in the `socials` array in [src/components/Navbar.tsx](src/components/Navbar.tsx).
- After updating links, open both résumé buttons in a signed-out or private browser window. Confirm that visitors can read the intended document without requesting access and cannot edit it. Check the email and social links on both pages as well.

A successful site build does not verify the external document's contents or access permissions.
