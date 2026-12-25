import { site } from "../content/site";
import { Mark } from "./Mark";

export function Footer() {
  return (
    <footer className="footer"><div className="wrap">
      <p><Mark size={32} />{site.name}, {site.role} in {site.location}</p>
      <ul><li><a href={site.linkedin} target="_blank" rel="noopener me">LinkedIn</a></li><li><a href={site.github} target="_blank" rel="noopener me">GitHub</a></li><li><a href={`mailto:${site.email}`}>Email</a></li></ul>
    </div></footer>
  );
}
