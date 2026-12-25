import type { MetaDescriptor } from "react-router";
import { education, site, skills } from "../content/site";
import type { Project } from "../content/site";

const base = (import.meta.env.VITE_SITE_URL ?? site.url).replace(/\/$/, "");
export const absolute = (path: string) => (path === "/" ? `${base}/` : `${base}${path}`);

type PageSeo = { path: string; title: string; description: string; type?: "website" | "article" | "profile"; jsonLd?: object };

/** One place for every tag a page needs. Use it in each route's `meta` export. */
export function seo({ path, title, description, type = "website", jsonLd }: PageSeo): MetaDescriptor[] {
  const url = absolute(path);
  const image = absolute("/og-image.png");
  const tags: MetaDescriptor[] = [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { name: "author", content: site.name },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { property: "og:site_name", content: site.name },
    { property: "og:type", content: type },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:locale", content: "en_GB" },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Arban Arfan, Software Engineer in Lahore, Pakistan" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (jsonLd) tags.push({ "script:ld+json": jsonLd } as MetaDescriptor);
  return tags;
}

const personId = `${base}/#person`;
const siteId = `${base}/#website`;

/** Only facts that a visitor can also read on the page. */
const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  givenName: "Arban",
  familyName: "Arfan",
  jobTitle: site.role,
  description: "Software engineer in Lahore, Pakistan, who builds web applications, AI automation and backend systems.",
  url: `${base}/`,
  image: absolute("/arban-arfan.webp"),
  worksFor: { "@type": "Organization", name: "Zones" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  knowsAbout: skills.map((s) => s.name),
  sameAs: [site.linkedin, site.github],
};

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": siteId, url: `${base}/`, name: site.name, alternateName: "Arban Arfan, Software Engineer", inLanguage: "en", publisher: { "@id": personId } },
    { "@type": "ProfilePage", "@id": `${base}/#profile`, url: `${base}/`, name: "Arban Arfan, Software Engineer", isPartOf: { "@id": siteId }, dateModified: site.updated, mainEntity: person },
  ],
};

export const projectJsonLd = (p: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      "@id": `${absolute(`/projects/${p.slug}`)}#work`,
      name: p.title,
      description: p.page?.seoDescription,
      url: absolute(`/projects/${p.slug}`),
      keywords: p.stack.join(", "),
      inLanguage: "en",
      author: { "@type": "Person", "@id": personId, name: site.name, url: `${base}/` },
      ...(p.live ? { sameAs: p.live } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${base}/#projects` },
        { "@type": "ListItem", position: 3, name: p.title, item: absolute(`/projects/${p.slug}`) },
      ],
    },
  ],
});
