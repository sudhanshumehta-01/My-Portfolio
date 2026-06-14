import './Skills.css';

export default function Skills() {
    const skillsData = [
        { icon: "fab fa-java", name: "Java", level: 90 },
        { icon: "fas fa-server", name: "Spring Core / MVC / Boot / REST API", level: 90 },
        { icon: "fas fa-database", name: "ORM / Hibernate", level: 90 },

        { icon: "fas fa-server", name: "Servlet / JSP", level: 90 },
        { icon: "fas fa-database", name: "SQL", level: 90 },
        
        { icon: "fab fa-html5", name: "HTML5", level: 90 },
        { icon: "fab fa-css3-alt", name: "CSS3", level: 90 },
        { icon: "fab fa-bootstrap", name: "Bootstrap", level: 75 },

        { icon: "fab fa-js-square", name: "JavaScript", level: 85 },
        { icon: "fab fa-react", name: "React JS", level: 85 },
        { icon: "fab fa-node-js", name: "Node.js / Express.js", level: 85 },

        { icon: "fas fa-database", name: "MySQL", level: 85 },
        { icon: "fas fa-database", name: "MongoDB", level: 85 },
        { icon: "fab fa-git-alt", name: "Git & GitHub", level: 75 },

        { icon: "fas fa-laptop-code", name: "VS Code", level: 90 },
        { icon: "fas fa-laptop-code", name: "IntelliJ", level: 90 },
        { icon: "fas fa-laptop-code", name: "Eclipse", level: 85 },
        { icon: "fas fa-laptop-code", name: "NetBeans", level: 85 },

        { icon: "fas fa-server", name: "Tomcat", level: 80 },
        { icon: "fas fa-box", name: "Maven", level: 80 },
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">My Skills</h2>
                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <div className="skill-card" key={index}>
                            <div className="skill-header">
                                <i className={`${skill.icon} skill-icon`}></i>
                                <h4>{skill.name}</h4>
                                <span>{skill.level}%</span>
                            </div>
                            <div className="skill-bar">
                                <div className="skill-progress" style={{ width: `${skill.level}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
