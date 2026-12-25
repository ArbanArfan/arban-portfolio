import type { Config } from "@react-router/dev/config";
import { projects } from "./app/content/site";

// No server at runtime. Every page is written to HTML at build time,
// so search engines and link previews get real content, and deep links work.
export default {
  ssr: false,
  prerender: ["/", "/404", ...projects.filter((p) => p.page).map((p) => `/projects/${p.slug}`)],
} satisfies Config;
