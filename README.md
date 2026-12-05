# Megasdhanishwar S — Creative Portfolio (React)

A responsive graphic-design portfolio using React, Vite and Framer Motion. The visual direction is warm editorial: off-white, charcoal, stone and muted sage. Includes an animated loading splash, animated sections, category tabs, project detail modal, gradient/glow CTAs and responsive layouts.

## Run
- Install Node.js LTS.
- Extract this ZIP and open the folder in VS Code.
- `npm install`
- `npm run dev`

## Production build
- `npm run build`
- Deploy the `dist` folder. Vercel / Netlify build command: `npm run build`; output directory: `dist`.

## Folder structure
- `src/components/` — Navbar, Loader, project cards, modal, reusable title
- `src/sections/` — Hero, Work, About, Expertise, Contact, Footer
- `src/data/` — project data and categories
- `src/styles/` — global responsive styles
- `public/projects/` — sample project artwork previews

## Important personalisation
1. Replace the sample SVGs in `public/projects/` with your real exported work. Keep filenames or update `src/data/projects.js`.
2. Update project titles, client categories, descriptions and years in `src/data/projects.js`. The current project names and preview artwork are sample placeholders, not claims of actual client projects.
3. In `src/sections/Contact.jsx`, replace `your.email@example.com` and social profile URLs with your real links.
4. Update education details if you want to include your college and graduation year.

## Notes
The page is responsive for phones, tablets, laptops and wide desktop displays. Project category tabs filter the work gallery. Clicking a project opens its detail modal; Escape or the close button dismisses it.
