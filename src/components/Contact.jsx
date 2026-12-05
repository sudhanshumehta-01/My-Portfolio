import { profile } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <p className="label">Contact</p>
      <div className="contact-grid">
        <div>
          <h2>
            Let&apos;s build
            <br />
            <em>what&apos;s next.</em>
          </h2>
          <p>
            Whether it&apos;s a project, opportunity to learn together, I&apos;d
            be glad to hear from you.
          </p>
        </div>
        <div>
          <a href={`mailto:${profile.email}`}>
            <small>Email me</small>
            <strong>{profile.email}</strong>
            <i className="fa-solid fa-arrow-up-right-from-square" />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            <small>Find me on</small>
            <strong>LinkedIn</strong>
            <i className="fa-solid fa-arrow-up-right-from-square" />
          </a>
        </div>
      </div>
    </section>
  );
}
