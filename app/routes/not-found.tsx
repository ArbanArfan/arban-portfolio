import { Missing } from "../components/Missing";
import { pages } from "../content/site";

export const meta = () => [{ title: pages.notFound.title }, { name: "description", content: pages.notFound.description }, { name: "robots", content: "noindex" }];
export default Missing;
