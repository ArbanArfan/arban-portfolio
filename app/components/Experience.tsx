import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { education, experience } from "../content/site";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <section className="section" id="experience">
      <div className="wrap exp-grid">
        <div className="exp-head">
          <h2 className="rise">Experience</h2>
          <div className="edu rise"><h3>Education</h3><p><strong>{education.degree}</strong>, {education.dates}</p><p>{education.school}</p><p>{education.note}</p><p>{education.certificate}</p></div>
        </div>
        <ol className="jobs" ref={list}>
          <motion.span className="jobs-line" style={{ scaleY: grow }} aria-hidden="true" />
          {experience.map((j) => (
            <li key={j.org} className="job rise">
              <p className="job-dates">{j.dates}</p>
              <h3>{j.title}</h3>
              <p className="job-org">{j.org}{j.place && <span>{j.place}</span>}</p>
              <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="tags">{j.stack.map((s) => <span key={s}>{s}</span>)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
