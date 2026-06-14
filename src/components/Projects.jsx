import './Projects.css';

export default function Projects() {
    const projectsData = [
        {
            img: "/online-polling.png",
            title: "Online Polling System",
            desc: "Secure Spring Boot polling app with user flows for creating, sharing, and participating in polls.",
            link: "https://github.com/sudhanshumehta-01/polling_v1",
            tags: ["Spring Boot", "Security", "MySQL"],
        },
        {
            img: "/smarthomes-home.png",
            title: "SmartHomes Online Retailer",
            desc: "E-commerce platform for smart home products with role-based access, cart features, and admin management.",
            link: "https://github.com/sudhanshumehta-01/SmartHomesOnlineRetailer",
            tags: ["E-commerce", "Hibernate", "Admin"],
        },
        {
            img: "/task-manager.png",
            title: "ProBlog Website",
            desc: "Full-stack blogging concept with authentication, post creation, and commenting using the MERN stack.",
            link: "https://github.com/sudhanshumehta-01",
            tags: ["React", "Node.js", "MongoDB"],
        },
        {
            img: "/notepad.jpeg",
            title: "Magic Notepad and Calculator",
            desc: "Desktop Java Swing application for writing notes and performing quick calculations.",
            link: "https://github.com/sudhanshumehta-01/DesktopNotepad",
            tags: ["Java", "Swing", "Desktop"],
        },
        {
            img: "/task-manager.png",
            title: "Task Manager",
            desc: "React-based task management app with create, update, and delete workflows connected to REST APIs.",
            link: "https://github.com/sudhanshumehta-01/Task-Manager",
            tags: ["React", "REST API", "CRUD"],
        },
        {
            img: "/image-explorer.png",
            title: "Image Explorer",
            desc: "Java Swing utility for browsing and viewing local images efficiently.",
            link: "https://github.com/sudhanshumehta-01/Image-Explorer",
            tags: ["Java", "Swing", "Utility"],
        },
        {
            img: "/wheather-watch.png",
            title: "Weather Watch",
            desc: "React weather app that fetches real-time data from OpenWeatherMap and presents it in a simple UI.",
            link: "https://github.com/sudhanshumehta-01/Weather-Watch",
            tags: ["React", "API", "Weather"],
        },
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <div className="projects-grid">
                    {projectsData.map((project) => (
                        <article className="project-card" key={project.title}>
                            <img src={project.img} alt={project.title} />
                            <div className="overlay">
                                <h4>{project.title}</h4>
                                <div className="project-tags">
                                    {project.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                                <p>{project.desc}</p>
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn">
                                    View Project
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
