import { about } from "../content/site";
import { image } from "../lib/images";
import { Tilt } from "./Tilt";

export function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <Tilt className="about-photo rise">
          <img src={image("arban-arfan")} width={540} height={675} alt="Portrait of Arban Arfan" loading="lazy" />
          <img className="about-knight" src={image("3d-knight")} width={260} height={378} alt="" loading="lazy" />
        </Tilt>
        <div className="rise">
          <h2>{about.title}</h2>
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <dl className="facts">{about.facts.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
