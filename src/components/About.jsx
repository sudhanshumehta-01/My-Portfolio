import './About.css';

export default function About() {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-image">
                        <img src="picture.jpg" alt="Sudhanshu Mehta" />
                    </div>
                    <div className="about-text">
                        <span className="section-kicker">Profile</span>
                        <p>
                            I am a passionate and results-driven <strong>Full Stack Developer</strong>,
                            currently pursuing my Master of Computer Applications (MCA) at <strong>Galgotias University</strong>,
                            with a strong academic foundation from my Bachelor of Computer Applications (BCA) at <strong>Bihar National College, Patna University</strong>.
                        </p>
                        <p>
                            I have hands-on experience in building scalable web applications using <strong>Java, Spring Boot, Hibernate, React.js, Node.js</strong>,
                            and modern web technologies. I specialize in back-end development with robust database management (<strong>SQL, MongoDB</strong>)
                            and also craft intuitive, responsive front-end interfaces using <strong>HTML, CSS, JavaScript, Bootstrap, and React</strong>.
                        </p>
                        <p>
                            With expertise in <strong>Spring MVC, REST APIs, and ORM Hibernate</strong>, I have developed multiple real-world projects,
                            from enterprise-grade systems to creative applications covering authentication, role-based access, e-commerce, real-time updates, and API integrations.
                        </p>
                        <div className="about-metrics">
                            <span><strong>7+</strong> Projects</span>
                            <span><strong>2</strong> Full-stack tracks</span>
                            <span><strong>Java + MERN</strong> Focus</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
