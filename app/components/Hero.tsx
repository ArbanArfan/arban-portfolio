import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { hero, site } from "../content/site";
import { image } from "../lib/images";
import { CvButton } from "./CvButton";
import { SectionLink } from "./SectionLink";

function Titles() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden) setIndex((i) => (i + 1) % hero.titles.length); }, 2600);
    return () => clearInterval(id);
  }, []);
  const count = hero.titles.length;
  return (
    <span className="titles" aria-hidden="true">
      {hero.titles.map((t, i) => <span key={t} data-state={i === index ? "on" : i === (index + count - 1) % count ? "off" : "next"}>{t}</span>)}
    </span>
  );
}

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null), portrait = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    void (async () => {
      const img = portrait.current, el = canvas.current;
      if (!img || !el) return;
      try {
        await img.decode();
        const { mountHero } = await import("../three/heroScene");
        if (gone) return;
        const end = await mountHero(el, img);
        if (gone) { end(); return; }
        stop = end;
        setReady(true);
      } catch { /* No WebGL: the photo, disc and text still make a complete hero. */ }
    })();
    return () => { gone = true; stop?.(); };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <h1>{hero.greeting} {site.name}<span className="sr">, {site.role}</span><Titles /></h1>
      </div>
      <div className="hero-stage">
        <div className="disc" aria-hidden="true"><i /><i /></div>
        <figure className="hero-quote"><blockquote>“{hero.quote}”</blockquote><figcaption>{hero.quoteBy}</figcaption></figure>
        <img ref={portrait} className="portrait" src={image("arban-arfan-cutout")} srcSet={`${image("arban-arfan-cutout-420")} 420w, ${image("arban-arfan-cutout")} 680w`} sizes="(max-width: 700px) 62vw, 460px" width={680} height={890} alt="Arban Arfan in a navy suit" fetchPriority="high" />
        <canvas ref={canvas} className="hero-canvas" data-ready={ready} aria-hidden="true" />
        <div className="hero-rating">
          <span className="stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span>
          <strong>{hero.rating} rating</strong><span>{hero.ratingNote}</span>
        </div>
        <div className="hero-actions"><SectionLink id="projects" className="btn orange">See my projects</SectionLink><CvButton className="btn clear" /></div>
      </div>
    </section>
  );
}
