import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div>
        <p className="label">Toolbox</p>
        <h2>
          Tools I use
          <br />
          to build.
        </h2>
      </div>

      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="skill-card">
            <h3>{group.title}</h3>
            <p>{group.note}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
