const projects = [
  {
    title: "MERN Notes App",
    description:
      "A full-stack notes application built with the MERN stack, allowing users to create, edit, and manage notes efficiently.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://notesappbyadiiii.netlify.app/",
  },
  {
    title: "Data Visualizer",
    description:
      "An interactive tool that transforms raw or Excel data into meaningful charts and visual insights.",
    tech: ["JavaScript", "HTML", "CSS"],
    link: "https://pulsebyadityaaaa.netlify.app/",
  },
  {
    title: "MERN Expense Tracker",
    description:
      "A full-stack expense tracking application to monitor income, expenses, and financial summaries.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://github.com/adityakishorsingh1416/MERN-expenseTracker",
  },
  {
  title: "ShortURL",
  description:
    "A URL shortening service built with Node.js, Express, MongoDB, and EJS that generates short links and tracks URL visits.",
  tech: ["Node.js", "Express", "MongoDB", "Mongoose", "EJS"],
  link: "https://shorturl-5efg.onrender.com/",
},
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="projects-container">
        <h2>Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
