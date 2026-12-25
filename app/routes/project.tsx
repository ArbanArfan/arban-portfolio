import { ProjectPage } from "../components/ProjectPage";
import { projects } from "../content/site";
import { projectJsonLd, seo } from "../lib/seo";
import type { Route } from "./+types/project";

const find = (slug: string) => projects.find((p) => p.slug === slug && p.page);

export const meta = ({ params }: Route.MetaArgs) => {
  const p = find(params.slug);
  return p?.page ? seo({ path: `/projects/${p.slug}`, title: p.page.seoTitle, description: p.page.seoDescription, type: "article", jsonLd: projectJsonLd(p) }) : [];
};
export default function ProjectRoute({ params }: Route.ComponentProps) {
  const project = find(params.slug);
  if (!project) throw new Response("Not found", { status: 404 });
  return <ProjectPage project={project} />;
}
