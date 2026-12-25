import { Download } from "lucide-react";
import { useState } from "react";
import { site } from "../content/site";

export function CvButton({ className }: { className: string }) {
  const [note, setNote] = useState(false);
  if (import.meta.env.VITE_PREVIEW) return <button type="button" className={className} onClick={() => setNote(true)}><span role="status">{note ? "The PDF is in the kit" : "Download CV"}</span>{!note && <Download aria-hidden="true" />}</button>;
  return <a className={className} href={site.cv} download>Download CV<Download aria-hidden="true" /></a>;
}
