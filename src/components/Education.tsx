import { education } from "../data";
export const Education = () => (
  <section id="Education" className="wrap split blockspace">
    <div>
      <div className="kicker">01 / Academics</div>
      <h2>Education</h2>
    </div>
    <div>
      {education.map(([type, name, detail]) => (
        <article key={name}>
          <strong>{type}</strong>
          <h3>{name}</h3>
          <p>{detail}</p>
        </article>
      ))}
    </div>
  </section>
);
