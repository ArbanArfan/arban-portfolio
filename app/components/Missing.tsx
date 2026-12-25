import { Link } from "react-router";
import { notFound } from "../content/site";
import { image } from "../lib/images";

export const Missing = () => <div className="missing"><img src={image("3d-knight")} width={320} height={467} alt="" /><h1>{notFound.title}</h1><p>{notFound.body}</p><Link className="btn orange" to="/">{notFound.cta}</Link></div>;
