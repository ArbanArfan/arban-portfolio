# arbanarfan.com

The source of my portfolio, **[arbanarfan.com](https://arbanarfan.com)**: a fast personal site with 3D scenes, where every page is plain HTML before any script runs.

**Stack:** React 19, TypeScript, React Router, Three.js, Motion, Vite, Cloudflare Workers, Vitest

[![The home page of arbanarfan.com](docs/home.jpg)](https://arbanarfan.com)

## Design decisions

- **Every page is built to HTML ahead of time.** Search engines and slow phones get the full content right away, and there is no server to maintain.
- **3D never blocks the page.** Scenes load after the content, pause when they are off screen, and stay still for people who prefer less motion.
- **The build checks itself.** `npm run check` fails if a page is missing search details, or if a phone number or placeholder text slips in.
- **Content lives apart from design.** All text and projects are in one typed file, [`app/content/site.ts`](app/content/site.ts).
- **No CSS framework.** Plain CSS keeps the download small and the design its own.

![The projects section](docs/projects.jpg)

## Run it

You need the Node.js version in [`.node-version`](.node-version).

```bash
npm ci
npm run dev
```

The contact form needs a free Web3Forms key. Copy `.env.example` to `.env.local` and add it there.

| Command | What it does |
|---|---|
| `npm run typecheck` | Checks the types |
| `npm test` | Runs the unit tests |
| `npm run build` | Writes the site, sitemap and `robots.txt` to `build/client` |
| `npm run check` | Checks the build for search and privacy problems |
| `npm run preview` | Serves the build the way Cloudflare does |

## Structure

```
app/
├── content/site.ts   all text and projects
├── components/       page sections
├── routes/           home page, project pages, 404
├── three/            3D scenes
└── lib/              search details and contact form
scripts/              build steps and checks
```

Pushing to `main` builds and publishes the site on Cloudflare.

## Use of this code

You're welcome to read the code and learn from it. Please don't republish the site with my text, photo or project images. The Outfit font has its own [licence](app/fonts/OFL.txt).
