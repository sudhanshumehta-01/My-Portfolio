import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="up-footer">
                <div className="footer-container container">
                    <div className="footer-left">
                        <h3>Sudhanshu Mehta</h3>
                        <p>Full Stack Developer | Java/EE & MERN Stack | MCA Student</p>
                    </div>

                    <div className="footer-center">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#education">Education</a></li>
                            <li><a href="#workExperience">Work Experience</a></li>
                            <li><a href="#skills">Skills</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-right">
                        <h4>Follow Me</h4>
                        <div className="social-links">
                            <a href="https://github.com/sudhanshumehta-01" target="_blank" rel="noopener noreferrer">
                                <img src="/github.png" alt="GitHub" className="social-logo" />
                            </a>
                            <a href="https://www.linkedin.com/in/sudhanshu-kumar-mehta-b782ab306/" target="_blank" rel="noopener noreferrer">
                                <img src="/linkdin.png" alt="LinkedIn" className="social-logo" />
                            </a>
                            <a href="https://www.instagram.com/imsudhanshu_ms/" target="_blank" rel="noopener noreferrer">
                                <img src="/instagram.png" alt="Instagram" className="social-logo" />
                            </a>
                            <a href="mailto:sudhanshumehtajale@gmail.com">
                                <img src="/email.png" alt="Email" className="social-logo" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Sudhanshu Mehta. All rights reserved.</p>
            </div>
        </footer>
    );
}
