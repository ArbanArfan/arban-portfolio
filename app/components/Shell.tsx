import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

export function Shell() {
  const main = useRef<HTMLElement>(null), first = useRef(true);
  const { pathname } = useLocation();
  // After moving to another page, start keyboard and screen reader users at its top.
  useEffect(() => { if (first.current) first.current = false; else main.current?.focus({ preventScroll: true }); }, [pathname]);
  return <><a className="skip" href="#main">Skip to content</a><Nav /><main id="main" ref={main} tabIndex={-1}><Outlet /></main><Footer /></>;
}
