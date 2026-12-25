import type { ComponentProps } from "react";
import { Link, useLocation } from "react-router";

/** Goes to a section of the home page from anywhere on the site. */
export function SectionLink({ id, onClick, ...props }: { id: string } & Omit<ComponentProps<typeof Link>, "to">) {
  const { pathname } = useLocation();
  return (
    <Link
      {...props}
      to={{ pathname: "/", hash: id === "home" ? "" : `#${id}` }}
      onClick={(e) => {
        onClick?.(e);
        if (pathname === "/") document.getElementById(id)?.scrollIntoView();
      }}
    />
  );
}
