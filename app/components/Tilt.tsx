import type { ComponentProps, PointerEvent } from "react";

/** Leans towards the pointer in 3D. Does nothing on touch screens. */
export function Tilt({ className = "", ...props }: ComponentProps<"div">) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style;
    s.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    s.setProperty("--y", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--x", "0"); e.currentTarget.style.setProperty("--y", "0"); };
  return <div {...props} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave} />;
}
