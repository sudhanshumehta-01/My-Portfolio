export const profile = {
  name: "Sudhanshu Kumar Mehta",
  shortName: "Sudhanshu Kumar Mehta",
  role: "Software Engineer",
  headline: "Building useful digital systems.",
  summary:
    "Junior Software Engineer experienced in frontend and backend development, database operations, debugging, and application optimization.",
  location: "Faridabad, Haryana",
  email: "sudhanshumehtajale@gmail.com",
  phone: "+91 8434154132",
  photo: "/hero-portrait-transparent.png",
  resumeUrl: "/Sudhanshu_Mehta_Resume.pdf",
  links: {
    github: "https://github.com/sudhanshumehta-01",
    linkedin: "https://www.linkedin.com/in/sudhanshukumarmehta01/",
  },
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "workExperience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const highlights = [
  { value: "2", label: "Production roles" },
  { value: "Java + Full Stack", label: "Core focus" },
  { value: "75+", label: "DSA problems solved" },
];

export const about = {
  paragraphs: [
    "I am a Junior Software Engineer with professional experience in software development. I work across frontend and backend systems using Java, Spring Boot, React, Node.js, and modern web technologies.",
    "My experience includes database operations, debugging, deployment, SEO, and web performance optimization. I enjoy turning practical requirements into reliable, maintainable applications.",
  ],
};

export const skillGroups = [
  {
    title: "Backend",
    note: "APIs, security and business logic",
    items: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Hibernate",
      "JDBC",
      "REST APIs",
      "Node.js",
      "Express.js",
    ],
  },
  {
    title: "Frontend",
    note: "Responsive web interfaces",
    items: [
      "JavaScript",
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Databases",
    note: "Relational and document data",
    items: ["SQL", "MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Workflow",
    note: "Build, test and collaborate",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Jira",
      "TFS",
      "Maven",
      "Visual Studio",
      "VS Code",
      "IntelliJ IDEA",
      "Cursor AI",
      "Claude Code",
    ],
  },
];

export const experience = [
  {
    type: "Professional experience",
    role: "Junior Software Engineer",
    company: "KanORS-EMR",
    duration: "July 2026 - Present",
    description: [
      "Develop and maintain frontend and backend functionality for a website using Next.js, Node.js, and Payload CMS.",
      "Build user interface components using Next.js and Tailwind CSS and integrate backend functionality.",
      "Work with PostgreSQL for database operations and application data management.",
      "Handle production deployments, bug fixing, SEO implementation, and website performance optimization.",
      "Enhance the user interface of an existing Windows Forms (WinForms) application using C# and .NET Framework.",
    ],
  },
  {
    type: "Internship",
    role: "Software Engineering Intern",
    company: "KanORS-EMR",
    duration: "November 2025 - December 2025",
    description:[
      "SetupaDiscourse development environment on WSL Ubuntu using Ruby on Rails, PostgreSQL, and Redis.",
      "Workedondevelopment environment configuration, troubleshooting, and forum migration-related tasks."
    ],
  },
];

export const projects = [
  {
    image: "/smarthomes-home.png",
    title: "SmartHomes Online Retailer",
    description:
      "E-commerce application with authentication, product browsing, shopping cart, checkout, and order management.",
    url: "https://github.com/sudhanshumehta-01/SmartHomesOnlineRetailer",
    tags: ["Java", "Spring Boot", "Spring Security", "MySQL"],
  },
  {
    image: "/online-polling.png",
    title: "PollEasy - Online Polling Application",
    description:
      "Full-stack polling application with user authentication, poll creation, voting, poll management, and a results dashboard.",
    url: "https://github.com/sudhanshumehta-01/polling_v1",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    image: "/task-manager.png",
    title: "Task Manager",
    description:
      "React-based task manager with create, update, and delete workflows connected to REST APIs.",
    url: "https://github.com/sudhanshumehta-01/Task-Manager",
    tags: ["React", "REST API", "CRUD"],
  },
  {
    image: "/wheather-watch.png",
    title: "Weather Watch",
    description:
      "React weather application that presents real-time weather data from the OpenWeatherMap API.",
    url: "https://github.com/sudhanshumehta-01/Weather-Watch",
    tags: ["React", "API", "Weather"],
  },
  {
    image: "/notepad.jpeg",
    title: "Magic Notepad and Calculator",
    description:
      "Desktop Java Swing application for writing notes and performing quick calculations.",
    url: "https://github.com/sudhanshumehta-01/DesktopNotepad",
    tags: ["Java", "Swing", "Desktop"],
  },
  {
    image: "/image-explorer.png",
    title: "Image Explorer",
    description:
      "Java Swing utility for browsing and viewing local images efficiently.",
    url: "https://github.com/sudhanshumehta-01/Image-Explorer",
    tags: ["Java", "Swing", "Utility"],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Galgotias University, Greater Noida, Uttar Pradesh",
    year: "2024 - 2026",
    grade: "CGPA: 7.45",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Bihar National College, Patna University, Patna, Bihar",
    year: "2021 - 2024",
    grade: "CGPA: 8.57",
  },
  {
    degree: "Senior Secondary (Class 12)",
    school: "Quazi Ahmad Inter College, Jale, Darbhanga",
    year: "2018 - 2020",
    grade: "Percentage: 68.6%",
  },
  {
    degree: "Secondary (Class 10)",
    school: "R.Y. High School, Budhnagra",
    year: "2017 - 2018",
    grade: "Percentage: 63.6%",
  },
];

export const certifications = [
  {
    title: "Generative AI Mastermind",
    issuer: "OutSkill",
    url: "/certificates/generative-ai-mastermind.jpg",
  },
  {
    title: "LeetCode 50 Days Badge 2026",
    issuer: "LeetCode",
    url: "/certificates/leetcode-50-days.png",
  },
  {
    title: "Core & Advanced Java",
    issuer: "Metazone",
    url: "/certificates/core-advanced-java.jpg",
  },
  {
    title: "MERN Stack",
    issuer: "Metazone",
    url: "/certificates/mern-stack.jpg",
  },
  {
    title: "Introduction to the Fundamentals of Databases",
    issuer: "Simplilearn SkillUp",
    url: "/certificates/Dbms_certificate.pdf",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy / Galgotias University",
    url: "/certificates/Dcn_cisco_certificate.pdf",
  },
];
