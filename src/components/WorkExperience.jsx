import './WorkExperience.css';

export default function WorkExperience() {
    return (
        <section id="workExperience" className="work-section">
            <div className="container">
                <h2 className="section-title">Experience & Training</h2>

                <div className="work-content">
                    <article className="work-card">
                        <span className="section-kicker">Onsite Trainee</span>
                        <h3>DevOps Trainee</h3>
                        <h4>Orbiqe Technologies Pvt Ltd</h4>
                        <p className="work-duration">Jan 2026 - Present</p>

                        <p className="work-description">
                            Working on DevOps practices across the Software Development Life Cycle (SDLC),
                            with exposure to collaboration, task tracking, and deployment workflows.
                        </p>

                        <ul>
                            <li>Using Git and GitHub for version control and collaboration.</li>
                            <li>Understanding CI/CD concepts and basic deployment workflows.</li>
                            <li>Using Jira for task tracking and Agile workflow understanding.</li>
                            <li>Learning how DevOps practices support development, testing, and delivery.</li>
                        </ul>
                    </article>

                    <article className="work-card">
                        <span className="section-kicker">Internship</span>
                        <h3>Software Development Intern</h3>
                        <h4>KanORS-EMR, Greater Noida</h4>
                        <p className="work-duration">Nov 2025 - Dec 2025</p>

                        <p className="work-description">
                            Worked on backend database operations and reporting modules in a healthcare software system.
                            Collaborated with developers to improve data retrieval performance and reporting accuracy.
                        </p>

                        <ul>
                            <li>Wrote and optimized SQL queries for reporting and validation.</li>
                            <li>Assisted in understanding database schema and workflows.</li>
                            <li>Worked with MySQL database and backend systems.</li>
                            <li>Gained practical experience in software development workflow.</li>
                        </ul>
                    </article>

                    <article className="work-card">
                        <span className="section-kicker">Training</span>
                        <h3>Core Java & Advanced Java Training</h3>
                        <h4>Metazone</h4>
                        <p className="work-duration">Jun 2024 - Jun 2025</p>

                        <p className="work-description">
                            Completed hands-on training in Java and enterprise application development. Learned
                            object-oriented programming, Spring Boot backend development, and RESTful API design.
                        </p>

                        <ul>
                            <li>Core Java and OOP concepts</li>
                            <li>Spring Boot and REST API development</li>
                            <li>Hibernate and MySQL integration</li>
                            <li>Maven and Tomcat server usage</li>
                        </ul>
                    </article>

                    <article className="work-card">
                        <span className="section-kicker">Training</span>
                        <h3>MERN Stack Development Training</h3>
                        <h4>Metazone</h4>
                        <p className="work-duration">Jun 2025 - Nov 2025</p>

                        <p className="work-description">
                            Completed full-stack web development training using the MERN stack. Built responsive web
                            applications and REST APIs with database integration.
                        </p>

                        <ul>
                            <li>React.js frontend development</li>
                            <li>Node.js and Express.js backend development</li>
                            <li>MongoDB database integration</li>
                            <li>Full-stack project development</li>
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
}
