import { services } from "../content/site";
import { image } from "../lib/images";
import { Tilt } from "./Tilt";

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <h2 className="rise">What I can do for you</h2>
        <ul className="service-grid">
          {services.map((s) => (
            <li key={s.title} className="rise">
              <Tilt className="service">
                <img src={image(`3d-${s.image}`)} alt="" width={300} height={240} loading="lazy" />
                <h3>{s.title}</h3><p>{s.text}</p><p className="tools">{s.tools}</p>
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
