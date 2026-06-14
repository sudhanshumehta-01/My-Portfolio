import MyMap from '../map/MyMap';
import './Contact.css';

export default function Contact() {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title">Contact Me</h2>
                <p className="section-subtitle">
                    Have a project, internship, or collaboration in mind? I am open to meaningful opportunities.
                </p>

                <div className="contact-wrapper">
                    <div className="contact-info">
                        <span className="section-kicker">Reach out</span>
                        <h3>Let's build something useful.</h3>
                        <p className="info-item">
                            <i className="fas fa-envelope"></i> sudhanshumehtajale@gmail.com
                        </p>
                        <p className="info-item">
                            <i className="fas fa-phone"></i> +91 8434154132
                        </p>
                        <p className="info-item">
                            <i className="fas fa-map-marker-alt"></i> Noida Sector 59
                        </p>
                        <div className="map-placeholder">
                            <MyMap />
                        </div>
                    </div>

                    <form className="contact-form" action="mailto:sudhanshumehtajale@gmail.com" method="post" encType="text/plain">
                        <h3>Send a Message</h3>
                        <input type="text" name="name" placeholder="Your Name" required />
                        <input type="email" name="email" placeholder="Your Email" required />
                        <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}
