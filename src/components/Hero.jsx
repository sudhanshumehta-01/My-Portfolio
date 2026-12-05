import { highlights, profile } from "../data/portfolioData";

export default function Hero({ goTo }) {
  return (
    <header id="home" className="hero">
      <div className="hero-content">
        <div>
          <p className="kicker">{profile.role}</p>
          <h1>
            Building useful
            <br />
            <em>digital systems.</em>
          </h1>
          <p className="lead">{profile.summary}</p>
          <div className="actions">
            <button onClick={() => goTo("projects")}>
              Explore work <i className="fa-solid fa-arrow-down" />
            </button>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          </div>
        </div>
        <div className="visual">
          <img className="sculpture" src="/hero-sculpture.png" alt="" />
          <div className="portrait-frame">
            <img className="portrait" src={profile.photo} alt={profile.name} />
          </div>
          <div className="availability">
            <small>Currently</small>
            <strong>Open to opportunities</strong>
          </div>
        </div>
      </div>
      <div className="stats">
        {highlights.map((item, index) => (
          <div key={item.label}>
            <span>0{index + 1}</span>
            <strong>{item.value}</strong>
            <small>{item.label}</small>
          </div>
        ))}
      </div>
    </header>
  );
}
