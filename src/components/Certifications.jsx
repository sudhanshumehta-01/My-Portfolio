import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section className="section certifications">
      <p className="label">Credentials & Achievements</p>
      <div>
        {certifications.map((item, index) => (
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            key={item.title}
            aria-label={`Open ${item.title}`}
          >
            <span>0{index + 1}</span>
            <div>
              <strong>{item.title}</strong>
              <small>{item.issuer}</small>
            </div>
            {/* <i className="fa-solid fa-arrow-up-right-from-square" />
            <em>{item.type}</em> */}
          </a>
        ))}
      </div>
    </section>
  );
}
