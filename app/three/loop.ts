/** Runs `frame` only while the element is on screen and the tab is visible. */
export function visibleLoop(el: Element, frame: (dt: number, time: number) => void) {
  let id = 0, last = 0, onScreen = false, time = 0;
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now; time += dt;
    frame(dt, time);
    id = requestAnimationFrame(tick);
  };
  const update = () => {
    const run = onScreen && !document.hidden;
    if (run && !id) { last = performance.now(); id = requestAnimationFrame(tick); }
    if (!run && id) { cancelAnimationFrame(id); id = 0; }
  };
  const io = new IntersectionObserver(([e]) => { onScreen = !!e?.isIntersecting; update(); }, { rootMargin: "80px" });
  io.observe(el);
  document.addEventListener("visibilitychange", update);
  return () => { io.disconnect(); document.removeEventListener("visibilitychange", update); cancelAnimationFrame(id); };
}
/** Lets the browser handle taps and scrolling between heavy steps. */
export const breathe = () => new Promise<void>((done) => setTimeout(done));
export const prefersCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);
