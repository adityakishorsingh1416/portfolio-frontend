export default function Resume() {
  return (
    <section className="resume-section">
      <div className="resume-container">
        <h2>Resume</h2>

        <p>
          A quick overview of my skills, projects, and experience as a
          MERN Stack Developer.
        </p>

        <div className="resume-actions">
          <a
            href="/Aditya_Kishor_Singh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn outline"
          >
            View Resume
          </a>

          <a
            href="/Aditya_Kishor_Singh_Resume.pdf"
            download
            className="btn primary"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
