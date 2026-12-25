import type { Project } from "../content/site";
import { image } from "../lib/images";

export function ProjectVisual({ project: p, eager = false }: { project: Project; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  if (p.shot) return (
    <div className="shot">
      <div className="shot-window"><i aria-hidden="true" /><img src={image(p.shot)} alt={`${p.title} on a computer`} width={1200} height={750} loading={loading} /></div>
      {p.phone && <img className="shot-phone" src={image(p.phone)} alt={`${p.title} on a phone`} width={484} height={968} loading={loading} />}
    </div>
  );
  return <img className="cover" src={image(`3d-${p.cover}`)} alt="" width={700} height={500} loading={loading} />;
}
