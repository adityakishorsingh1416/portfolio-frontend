import { useEffect, useMemo, useState } from "react";

export default function Hero() {
  const roles = useMemo(() => ["Web Developer", "Video Editor"], []);

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const typingSpeed = isDeleting ? 50 : 120;
    const pauseDuration = 1200;

    const timer = setTimeout(() => {
      // Typing
      if (!isDeleting && text.length < currentRole.length) {
        setText(currentRole.slice(0, text.length + 1));
        return;
      }

      // Pause after full word
      if (!isDeleting && text === currentRole) {
        setIsDeleting(true);
        return;
      }

      // Deleting
      if (isDeleting && text.length > 0) {
        setText(currentRole.slice(0, text.length - 1));
        return;
      }

      // Move to next role
      if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, text === currentRole && !isDeleting ? pauseDuration : typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <h1 className="hero-title">
          Hi, I’m <br />
          <span>Aditya Kishor Singh</span>
        </h1>

        <h3 className="typing-text">
          {text}
          <span className="cursor">|</span>
        </h3>

        <p className="hero-description">
         I build full-stack web applications using the MERN stack, focusing on clean code, practical features, and real-world usability.
I learn by building projects and improving them step by step.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View My Work
          </a>
          <a href="#contact" className="btn outline">
            Get In Touch
          </a>
        </div>
      </div>

      <div className="hero-right">
        <img src="/profile.jpg" alt="Aditya Kishor Singh" />
      </div>
    </section>
  );
}
