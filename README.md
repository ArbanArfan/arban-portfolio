# Arban Arfan, portfolio

Live at https://arbanarfan.com

React, TypeScript, React Router and Three.js. Every page is written to HTML at build time, so there is no server.

```
npm ci
npm run dev        # work on the site
npm run typecheck
npm test
npm run build      # writes build/client, the sitemap, robots.txt and 404.html
npm run check      # SEO, privacy and leftovers check on the build
npm run preview    # view the build the way Cloudflare serves it
```

Copy `.env.example` to `.env.local` and add the Web3Forms key to make the contact form work.

All text and projects are in `app/content/site.ts`. The 3D scenes are in `app/three`.

## Hosting

Cloudflare Workers static assets, set up in `wrangler.jsonc`. Pushing to `main` builds and publishes the site.
