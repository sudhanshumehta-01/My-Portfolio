import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div>
        <p className="label">Education</p>
        <h2>
          Education and
          <br />
          foundations.
        </h2>
      </div>
      <div className="education-list">
        {education.map((item) => (
          <article key={item.degree}>
            <i className="fa-solid fa-graduation-cap" />
            <div>
              <h3>{item.degree}</h3>
              <p>{item.school}</p>
            </div>
            <p>
              {item.year}
              {item.grade && (
                <>
                  <br />
                  <b>{item.grade}</b>
                </>
              )}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
