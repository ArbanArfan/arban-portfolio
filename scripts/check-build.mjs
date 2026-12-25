// Fails the build when a page would hurt search, or when private or outdated text slips in.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const out = "build/client";
const all = await readdir(out, { recursive: true });
const pages = all.filter((f) => f.endsWith("index.html"));
const problems = [];
const seen = { title: new Map(), description: new Map() };
const pick = (html, re) => html.match(re)?.[1];

for (const page of pages) {
  const html = await readFile(join(out, page), "utf8");
  const bad = (m) => problems.push(`${page}: ${m}`);
  const title = pick(html, /<title>([^<]*)<\/title>/);
  const description = pick(html, /<meta name="description" content="([^"]*)"/);
  if (!title || title.length > 60) bad(`title is ${title?.length ?? 0} characters (1 to 60)`);
  if (!description || description.length < 70 || description.length > 160) bad(`description is ${description?.length ?? 0} characters (70 to 160)`);
  for (const [k, v] of [["title", title], ["description", description]]) {
    if (v && seen[k].has(v)) bad(`same ${k} as ${seen[k].get(v)}`);
    seen[k].set(v, page);
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) bad("needs exactly one h1");
  if (!/<html[^>]+lang="en"/.test(html)) bad("missing lang");
  if (!/rel="canonical" href="https:\/\//.test(html)) bad("missing canonical");
  if (!/property="og:image" content="https:\/\//.test(html)) bad("missing og:image");
  if (/noindex/.test(html)) bad("is set to noindex");
  if (/<img(?![^>]*\balt=)[^>]*>/.test(html)) bad("image without alt");
  const words = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  if (words < 80) bad(`only ${words} words in the HTML; was it prerendered?`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(json); } catch { bad("invalid JSON-LD"); }
}

const banned = [[/\+?92[\s-]?3\d{2}[\s-]?\d{7}/, "phone number"], [/bootstrap/i, "Bootstrap"], [/font-?awesome/i, "Font Awesome"], [/ideal candidate|computer science student/i, "outdated wording"], [/CGPA/i, "CGPA"], [/lorem ipsum/i, "placeholder text"]];
for (const f of all.filter((f) => /\.(html|js|css|data)$/.test(f))) {
  const text = await readFile(join(out, f), "utf8");
  for (const [re, name] of banned) if (re.test(text)) problems.push(`${f}: contains ${name}`);
}
for (const f of ["404.html", "sitemap.xml", "robots.txt", "og-image.png", "favicon.svg", "apple-touch-icon.png", "Arban_Arfan_Software_Engineer_CV.pdf"]) if (!all.includes(f)) problems.push(`${f} is missing`);

// A site without the Web3Forms key looks fine but can't receive messages.
const scripts = await Promise.all(all.filter((f) => f.endsWith(".js")).map((f) => readFile(join(out, f), "utf8")));
const hasKey = scripts.some((t) => t.includes("api.web3forms.com") && /["'`][0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}["'`]/i.test(t));
if (!hasKey) {
  const message = "VITE_WEB3FORMS_KEY is missing, so the contact form can't send messages";
  if (process.env.CI || process.argv.includes("--release")) problems.push(message);
  else console.warn(`check: warning, ${message}`);
}

if (problems.length) { console.error(`check: ${problems.length} problem(s)\n- ${problems.join("\n- ")}`); process.exit(1); }
console.log(`check: ${pages.length} pages passed`);
