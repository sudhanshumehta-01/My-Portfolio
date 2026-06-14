import About from "./About";
import Contact from "./Contact";
import Education from "./Education";
import Footer from "./Footer";
import Header from "./Header";
import Navbar from "./NavBar";
import Projects from "./Projects";
import Skills from "./Skills";
import WorkExperience from "./WorkExperience";


function Portfolio() {
  return (
    <div>
      <Navbar />
      <Header />
      <About />
      <Education />
      <WorkExperience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default Portfolio;
