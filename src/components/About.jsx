import { about, profile } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section about">
      <p className="label">About</p>
      <div className="split">
        <h2>
          Code with purpose.
          <br />
          Design with clarity.
        </h2>
        <div>
          <p>{about.paragraphs[0]}</p>
          <p>{about.paragraphs[1]}</p>
          <div className="location">
            <i className="fa-solid fa-location-dot" /> {profile.location} <b />{" "}
            Available for roles
          </div>
        </div>
      </div>
    </section>
  );
}
