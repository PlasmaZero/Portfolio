# Daniel Zhou — Portfolio

A responsive, multi-page portfolio with a Cyber-Fintech palette (midnight #0B0F19, slate #1E293B, neon mint #00E676) covering software engineering, data analytics, financial technology, and interactive systems.

## Preview

Use Node.js 20 or later. No installation or third-party packages are needed.

```sh
npm run build
npm run check
npm run dev
```

Open http://127.0.0.1:4173/Portfolio/. The same server also serves the site at its root. All generated HTML is committed, so GitHub Pages can serve this repository directly from the root of the `main` branch. Deployment settings are managed separately in GitHub.

## Pages

- Home, Projects, About, Experience, Resume, and Contact each have their own URL.
- Nine dedicated project pages include context, implementation details, architecture, and source links where available.
- Project search and category filters can be combined. Their state is stored in the URL for sharing and browser Back/Forward navigation. No-match results offer a one-click reset.
- The Resume page previews and downloads the public Software Engineering and FinTech PDFs.
- Contact uses the owner's verified email and social links. It does not simulate form submission.

## Editing

- `scripts/build.mjs`: shared layout and page content.
- `scripts/projects.mjs`: project descriptions, categories, and source repositories.
- `css/styles.css`: responsive visual design and motion.
- `js/main.js`: mobile navigation, project filters, PDF preview selection, and email copy.
- `assets/resumes/`: the two public resume editions.

Run `npm run build` after changing page or project content and commit the generated HTML along with the sources. CSS and browser JS changes do not need a build. `npm run check` checks all local links, metadata, page titles, nested navigation, and PDF signatures.

## Content and visual notes

Biographical details and experience come from the owner's October 2026 resumes and profile notes. Project descriptions are grounded in those resumes and public repository documentation. Student Success Analytics is a course project without a linked public source repository. No trading performance, deployment status, or commercial usage is claimed.

The owner's headshot appears on Home and About. CollegeComparison includes two screenshots of the running dashboard. GEX shows its interface in simulation mode. The Night Shift illustration depicts the HELIOS-7 facility and is labeled as AI-generated concept art. Other project visuals are schematics. The Stony Brook photograph on About is credited and linked to its source and license in the image caption.

Cross-document View Transitions enhance page navigation in supporting browsers; standard navigation works elsewhere. Scroll reveals and hover effects respect reduced-motion preferences. Navigation, content, source links, contact links, and downloads remain available without JavaScript. The PDF preview selector, search, and filtering are progressive enhancements.

`404.html` uses the `/Portfolio/` GitHub Pages base path. Update that prefix in the generator if the repository is renamed or moved to a custom domain root.
