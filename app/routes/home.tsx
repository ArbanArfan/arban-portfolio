import { HomePage } from "../components/HomePage";
import { pages } from "../content/site";
import { homeJsonLd, seo } from "../lib/seo";

export const meta = () => seo({ path: "/", ...pages.home, type: "profile", jsonLd: homeJsonLd });
export default HomePage;
