import { projects } from "../data/portfolioData";

const icons = ["fa-code", "fa-cubes", "fa-layer-group"];

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="project-top">
        <div>
          <p className="label">Selected work</p>
          <h2>
            Ideas turned into
            <br />
            working products.
          </h2>
        </div>
        <p>
          Real projects, practical workflows, and technical foundations that
          show how I build.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article key={project.title}>
            <div className={`project-art color-${index % 3}`}>
              <img src={project.image} alt={`${project.title} screenshot`} />
              <span>0{index + 1}</span>
              <i className={`fa-solid ${icons[index % icons.length]}`} />
            </div>
            <div className="project-body">
              <div>
                <h3>{project.title}</h3>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
              </div>
              <p>{project.description}</p>
              <aside>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </aside>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
