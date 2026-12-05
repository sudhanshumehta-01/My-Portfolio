import { useState } from "react";
import {
  Certifications,
  Contact,
  Education,
  Experience,
  Footer,
  Hero,
  Navbar,
  Projects,
  Skills,
  About,
} from "./components";
import "./index.css";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} goTo={goTo} />
      <Hero goTo={goTo} />
      <main>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
