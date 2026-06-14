import './Education.css';

export default function Education() {
    const educationData = [
        {
            degree: "Master of Computer Applications (MCA)",
            school: "Galgotias University",
            year: "2024 - Present",
        },
        {
            degree: "Bachelor of Computer Applications (BCA)",
            school: "Bihar National College, Patna University",
            year: "2021 - 2024",
            grade: "CGPA: 8.57",
        },
        {
            degree: "Senior Secondary (12th)",
            school: "Quazi Ahmad Inter College, Jale, Darbhanga",
            year: "2018 - 2020",
            grade: "Percentage: 68.6%",
        },
        {
            degree: "Secondary (10th)",
            school: "R.Y. High School, Budhnagra",
            year: "2017 - 2018",
            grade: "Percentage: 63.6%",
        },
    ];

    return (
        <section id="education" className="education-section">
            <div className="container">
                <h2 className="section-title">Education</h2>
                <div className="timeline">
                    {educationData.map((edu, index) => (
                        <div className="timeline-item" key={index}>
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <h3>{edu.degree}</h3>
                                <h4>{edu.school}</h4>
                                <p className="timeline-year">{edu.year}</p>
                                <p className="timeline-grade">{edu.grade}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
