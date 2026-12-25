// Runs after `react-router build`: writes the 404 page, sitemap.xml and robots.txt.
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, sep } from "node:path";

const out = "build/client";
const home = await readFile(join(out, "index.html"), "utf8");
const base = home.match(/rel="canonical" href="([^"]+)"/)?.[1]?.replace(/\/$/, "");
if (!base) throw new Error("Home page has no canonical URL");

// Cloudflare serves 404.html with a real 404 status. Scripts are removed because the
// page is shown at an address React Router did not build it for.
const missing = await readFile(join(out, "404/index.html"), "utf8");
await writeFile(join(out, "404.html"), missing.replace(/<script\b(?![^>]*ld\+json)[\s\S]*?<\/script>/g, "").replace(/<link rel="modulepreload"[^>]*>/g, ""));
await rm(join(out, "404"), { recursive: true });
await rm(join(out, "__spa-fallback.html"), { force: true });

const files = (await readdir(out, { recursive: true })).filter((f) => f.endsWith("index.html"));
const updated = home.match(/"dateModified":"([^"]+)"/)?.[1] ?? new Date().toISOString().slice(0, 10);
const urls = files.map((f) => { const p = f.split(sep).slice(0, -1).join("/"); return p ? `${base}/${p}` : `${base}/`; }).sort();
await writeFile(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${updated}</lastmod></url>`).join("\n")}\n</urlset>\n`);
await writeFile(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log(`postbuild: ${urls.length} pages in sitemap for ${base}`);
