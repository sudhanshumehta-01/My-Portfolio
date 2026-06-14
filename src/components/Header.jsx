import './Header.css';

export default function Header() {
    return (
        <header id="home" className="home">
            <div className="header-container">
                <div className="hero-copy fade-in">
                    <span className="eyebrow">Full Stack Developer</span>
                    <h1>Sudhanshu Kumar Mehta</h1>
                    <p>
                        Java/EE and MERN developer building practical web applications with
                        clean interfaces, reliable backends, and database-driven workflows.
                    </p>
                    <div className="hero-highlights" aria-label="Portfolio highlights">
                        <span>Spring Boot</span>
                        <span>React.js</span>
                        <span>REST APIs</span>
                        <span>MySQL & MongoDB</span>
                    </div>
                    <div className="btn-group">
                        <a href="#projects" className="btn btn-primary">Explore Projects</a>
                        <a href="#contact" className="btn btn-outline-primary">Contact Me</a>
                    </div>
                </div>

                <div className="hero-visual fade-in">
                    <div className="profile-image">
                        <img src="myphoto.jpg" alt="Sudhanshu Mehta" />
                    </div>
                    <div className="hero-card">
                        <strong>MCA Student</strong>
                        <span>Galgotias University</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
