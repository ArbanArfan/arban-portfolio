import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { projects, type Category } from "../content/site";
import { ProjectVisual } from "./ProjectVisual";
import { Tilt } from "./Tilt";

const filters: ("All" | Category)[] = ["All", "Client work", "AI", "Apps", "Games and systems"];
const FIRST = 9;
// Rows of three after the first six. The last two or four go in pairs when a row of three would leave a gap.
const pairs = (total: number) => [0, 4, 2][total % 3]!;
const span = (i: number, total: number, all: boolean) => (all ? ([7, 5, 5, 7, 6, 6][i] ?? (i >= total - pairs(total) ? 6 : 4)) : total === 4 || total === 2 ? 6 : 4);

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [more, setMore] = useState(false);
  const matching = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  // Everything stays in the page for search engines. Later projects are only hidden.
  const hidden = (i: number) => filter === "All" && !more && i >= FIRST;

  return (
    <section className="section projects" id="projects">
      <div className="wrap">
        <div className="projects-head">
          <h2 className="rise">Projects</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span>{f}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="project-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {matching.map((p, i) => (
              <motion.li key={p.slug} layout hidden={hidden(i)} style={{ "--span": span(i, matching.length, filter === "All") } as React.CSSProperties} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ type: "spring", stiffness: 260, damping: 30 }}>
                <article className="project">
                  <Tilt className="project-stage" data-tone={p.tone}><ProjectVisual project={p} /></Tilt>
                  <div className="project-text">
                    <h3>{p.page ? <Link to={`/projects/${p.slug}`} viewTransition>{p.title}</Link> : p.title}</h3>
                    <p>{p.text}</p>
                    <p className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</p>
                    {(p.page || p.live || p.code) && (
                      <p className="project-links">
                        {p.page && <Link to={`/projects/${p.slug}`} viewTransition>Details<span className="sr"> about {p.title}</span></Link>}
                        {p.live && <a href={p.live} target="_blank" rel="noopener">Live site<span className="sr"> of {p.title}, opens in a new tab</span></a>}
                        {p.code && <a href={p.code} target="_blank" rel="noopener">Code<span className="sr"> of {p.title}, opens in a new tab</span></a>}
                      </p>
                    )}
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {filter === "All" && !more && <button type="button" className="btn navy more" onClick={() => setMore(true)}>Show all {projects.length} projects</button>}
      </div>
    </section>
  );
}
