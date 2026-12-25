// Single-file version of the site for the design preview. The real site uses app/routes.ts.
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createHashRouter, Outlet, RouterProvider, useLocation, useParams } from "react-router";
import "../app/app.css";
import { HomePage } from "../app/components/HomePage";
import { Missing } from "../app/components/Missing";
import { ProjectPage } from "../app/components/ProjectPage";
import { Shell } from "../app/components/Shell";
import { projects } from "../app/content/site";

function Scroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => { const el = hash && document.getElementById(hash.slice(1)); if (el) el.scrollIntoView(); else scrollTo({ top: 0, behavior: "instant" }); }, [pathname, hash]);
  return <Outlet />;
}
const Detail = () => { const p = projects.find((x) => x.slug === useParams().slug && x.page); return p ? <ProjectPage key={p.slug} project={p} /> : <Missing />; };
const router = createHashRouter([{ element: <Scroll />, children: [{ element: <Shell />, children: [{ path: "/", element: <HomePage /> }, { path: "/projects/:slug", element: <Detail /> }, { path: "*", element: <Missing /> }] }] }]);
createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
