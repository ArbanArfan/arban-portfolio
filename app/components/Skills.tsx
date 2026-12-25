import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { skills } from "../content/site";
import type { BoardHandle } from "../three/boardScene";

const groups = [...new Set(skills.map((s) => s.group))];

export function Skills() {
  const canvas = useRef<HTMLCanvasElement>(null), board = useRef<BoardHandle | null>(null);
  const [current, setCurrent] = useState(8), [playing, setPlaying] = useState(true), [group, setGroup] = useState<string | null>(null), [works, setWorks] = useState<boolean | null>(null), [calm, setCalm] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let gone = false;
    // The 3D code loads only when the board is close to the screen.
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      void (async () => {
        try {
          const [{ mountBoard }] = await Promise.all([import("../three/boardScene"), document.fonts.load("600 64px Outfit")]);
          if (gone) return;
          const handle = await mountBoard(el, { skills, onSkill: setCurrent });
          if (gone) { handle.destroy(); return; }
          board.current = handle;
          setWorks(true);
        } catch { setWorks(false); }
      })();
    }, { rootMargin: "600px" });
    io.observe(el);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setCalm(true);
    return () => { gone = true; io.disconnect(); board.current?.destroy(); board.current = null; };
  }, []);

  const show = (g: string | null) => { setGroup(g); board.current?.highlight(g); };
  const now = skills[current]!;

  return (
    <section className="section skills" id="skills">
      <div className="wrap skills-grid">
        <div className="skills-intro">
          <h2 className="rise">Every skill has its square</h2>
          <p className="lead rise">{works === false ? "The tools I work with." : "Pick a square and the knight will find its way there, using legal chess moves only."}</p>
        </div>
          <ul className="skill-groups">
            {groups.map((g) => (
              <li key={g}>
                <button type="button" aria-pressed={group === g} onClick={() => show(group === g ? null : g)}>
                  <strong>{g}</strong><span>{skills.filter((s) => s.group === g).map((s) => s.name).join(", ")}</span>
                </button>
              </li>
            ))}
          </ul>
        <div className="board" hidden={works === false}>
          <canvas ref={canvas} aria-hidden="true" />
          <div className="board-bar">
            <p><strong>{now.name}</strong><span>{now.group}</span></p>
            {/* With reduced motion the knight only moves when a square is picked, so there is nothing to play. */}
            {!calm && <button type="button" onClick={() => { board.current?.play(!playing); setPlaying(!playing); }}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{playing ? "Pause" : "Play"}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
