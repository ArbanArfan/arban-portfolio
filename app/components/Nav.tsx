import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { nav } from "../content/site";
import { Mark } from "./Mark";
import { SectionLink } from "./SectionLink";

const sectionOf = (pathname: string) => (pathname === "/" ? "home" : pathname.startsWith("/projects") ? "projects" : "");

function useActiveSection() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(sectionOf(pathname));
  useEffect(() => {
    if (pathname !== "/") { setActive(sectionOf(pathname)); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);
  return active;
}

export function Nav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null), box = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const outside = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, [open]);

  const item = ({ id, label }: { id: string; label: string }) => (
    <li key={id}>
      <SectionLink id={id} className="nav-link" aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>
        {active === id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
        <span>{label}</span>
      </SectionLink>
    </li>
  );

  return (
    <header ref={box} className="nav" data-open={open}>
      <nav aria-label="Main">
        <ul className="nav-list">{nav.slice(0, 4).map(item)}</ul>
        <SectionLink id="home" className="brand" aria-label="Arban Arfan, home"><Mark /><span>Arban Arfan</span></SectionLink>
        <ul className="nav-list">{nav.slice(4).map(item)}</ul>
        <button ref={button} type="button" className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <div className="nav-sheet" id="mobile-menu" inert={!open}>
        <ul>{nav.map(({ id, label }) => <li key={id}><SectionLink id={id} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</SectionLink></li>)}</ul>
      </div>
    </header>
  );
}
