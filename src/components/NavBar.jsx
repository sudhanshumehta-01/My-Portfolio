import { useEffect, useState } from "react";
import './Navbar.css';

const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "workExperience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const scrollToSection = (id) => {
        if (id === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            const element = document.getElementById(id);
            if (element) {
                const offset = -70;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = element.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                window.scrollTo({ top: elementPosition + offset, behavior: "smooth" });
            }
        }
        setMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            let current = "home";
            sections.forEach(({ id }) => {
                const section = document.getElementById(id);
                if (section && window.scrollY >= section.offsetTop - 90) {
                    current = id;
                }
            });
            setActiveSection(current);
            setIsScrolled(window.scrollY > 50);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
            <div className="container">
                <button className="logo" onClick={() => scrollToSection("home")}>
                    Sudhanshu Mehta
                </button>

                <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
                    {sections.map((section) => (
                        <li key={section.id}>
                            <button
                                className={activeSection === section.id ? "active" : ""}
                                onClick={() => scrollToSection(section.id)}
                            >
                                {section.label}
                            </button>
                        </li>
                    ))}
                </ul>

                <button
                    className={`burger ${menuOpen ? "toggle" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
