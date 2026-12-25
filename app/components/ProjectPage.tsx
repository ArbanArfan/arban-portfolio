import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { projects, type Project } from "../content/site";
import { ProjectVisual } from "./ProjectVisual";
import { SectionLink } from "./SectionLink";

export function ProjectPage({ project: p }: { project: Project }) {
  const page = p.page!, pages = projects.filter((x) => x.page), next = pages[(pages.indexOf(p) + 1) % pages.length]!;
  return (
    <article className="detail">
      <header className="wrap detail-head">
        <SectionLink id="projects" className="back"><ArrowLeft aria-hidden="true" />All projects</SectionLink>
        <h1>{p.title}</h1>
        <p className="lead">{p.text}</p>
        <p className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</p>
        {(p.live || p.code || p.video) && <p className="detail-links">
          {p.live && <a className="btn orange" href={p.live} target="_blank" rel="noopener">Visit the live site</a>}
          {p.code && <a className="btn outline" href={p.code} target="_blank" rel="noopener">See the code</a>}
          {p.video && <a className="btn outline" href={p.video} target="_blank" rel="noopener">Watch the video</a>}
        </p>}
      </header>
      <div className="wrap"><div className="detail-stage project-stage" data-tone={p.tone}><ProjectVisual project={p} eager /></div></div>
      <div className="wrap detail-body">
        <section><h2>About the project</h2><div><p>{page.about}</p><p className="role"><strong>My role:</strong> {page.role}</p></div></section>
        <section><h2>What it does</h2><ul>{page.features.map((f) => <li key={f}>{f}</li>)}</ul></section>
        {page.solved && <section><h2>Problems I solved</h2><dl>{page.solved.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>}
        <section><h2>Result</h2><div><p>{page.result}</p></div></section>
      </div>
      <nav className="wrap detail-next" aria-label="More projects"><Link to={`/projects/${next.slug}`} viewTransition><span>Next project</span>{next.title}</Link><SectionLink id="contact" className="btn navy">Work with me</SectionLink></nav>
    </article>
  );
}
