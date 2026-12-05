import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="workExperience" className="section experience">
      <p className="label">Experience</p>
      <h2>
        Growing through
        <br />
        real-world work.
      </h2>
      <div className="experience-list">
        {experience.map((item, index) => (
          <article key={`${item.role}-${item.duration}`}>
            <span>0{index + 1}</span>
            <div>
              <small>{item.type}</small>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
            </div>
            <div className="experience-points">
              {[].concat(item.description).map((point) => (
                <p key={point}>{point}</p>
              ))}
            </div>
            <time>{item.duration}</time>
          </article>
        ))}
      </div>
    </section>
  );
}
