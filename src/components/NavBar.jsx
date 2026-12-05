import { useEffect, useState } from "react";
import { navigation, profile } from "../data/portfolioData";

export default function Navbar({ menuOpen, setMenuOpen, goTo }) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () =>
      setActive(
        navigation.reduce((found, item) => {
          const section = document.getElementById(item.id);
          return section && section.getBoundingClientRect().top < 140
            ? item.id
            : found;
        }, "home"),
      );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="nav" aria-label="Main navigation">
      <button className="logo" onClick={() => goTo("home")}>
        Sudhanshu<span>Mehta.</span>
      </button>
      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
      >
        <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
      </button>
      <div className={`links ${menuOpen ? "open" : ""}`}>
        {navigation.map((item) => (
          <button
            className={active === item.id ? "active" : ""}
            onClick={() => goTo(item.id)}
            key={item.id}
          >
            {item.label}
          </button>
        ))}
      </div>
      <a className="resume" href={profile.resumeUrl}>
        Resume <i className="fa-solid fa-arrow-up-right-from-square" />
      </a>
    </nav>
  );
}
