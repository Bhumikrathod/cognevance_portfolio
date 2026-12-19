import { useEffect, useState } from "react";
import "./App.css";

// Backend address comes from the .env file
const API_URL = import.meta.env.VITE_API_URL;

// ---- Edit these with your own details ----
const NAME = "Bhumika Rathod";
const EMAIL = "rathodbhumika108@gmail.com";
const GITHUB = "https://github.com/Bhumikrathod";
const LINKEDIN = "https://www.linkedin.com/in/bhumika-rathod-7651b42b2";

const skillGroups = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Backend", items: ["Node.js", "Express", "REST APIs"] },
  { title: "Database & Tools", items: ["MongoDB", "Git", "GitHub"] },
];

const projects = [
  {
    name: "Portfolio Website",
    text: "Responsive portfolio with a contact form that stores messages in MongoDB.",
    tags: ["React", "Express", "MongoDB"],
    link: "https://github.com/YOUR_USERNAME/cognevance_portfolio",
  },
  {
    name: "Course Management System",
    text: "Full stack platform with student and admin dashboards, enrollments and progress tracking.",
    tags: ["Auth", "REST API", "Dashboard"],
    link: "#",
  },
  {
    name: "E-Commerce & Analytics Platform",
    text: "Enterprise platform with products, orders, payments and an analytics dashboard.",
    tags: ["Payments", "Analytics", "Cloud"],
    link: "#",
  },
];

const links = ["about", "skills", "projects", "contact"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false); // Mobile menu open or closed
  const [status, setStatus] = useState(""); // Message shown under the form
  const [sending, setSending] = useState(false); // Disables the button while sending

  // Fade in elements with the "reveal" class when they scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Runs when the contact form is submitted
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus("Sending...");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Convert the form fields into a plain object
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      // Read the error message sent by the server, if any
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Request failed");
      form.reset();
      setStatus("Thank you! Your message has been sent. I will reply soon.");
    } catch (err) {
      setStatus(
        err.message === "Failed to fetch"
          ? "Could not reach the server. Please try again later."
          : err.message
      );
    }
    setSending(false);
  }

  return (
    <>
      {/* Navigation bar */}
      <nav>
        <a className="logo" href="#about">{NAME}</a>
        <button className="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          Menu
        </button>
        <ul className={menuOpen ? "open" : ""}>
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} onClick={() => setMenuOpen(false)}>{l}</a>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        {/* Hero / About section */}
        <section id="about" className="hero">
          <div className="hero-text">
            <span className="badge">Full Stack Web Developer Intern</span>
            <h1>Hi, I am {NAME.split(" ")[0]}. I build web apps from screen to database.</h1>
            <p>
              I design responsive interfaces, build REST APIs and work with databases.
              Currently learning on live projects at Cognevance Technologies.
            </p>
            <div className="buttons">
              <a className="btn primary" href="#projects">View my work</a>
              <a className="btn" href="#contact">Contact me</a>
              <a className="btn" href="/BHhumika_Rathod_Full_Stack_Developer_Resume.pdf" download>Download Resume</a>
            </div>
          </div>
          <div className="hero-card" aria-hidden="true">
            <img className="avatar" src="/bhumi.jpg" alt={NAME} />
            <div className="chips">
              <span>React</span><span>Node.js</span><span>MongoDB</span>
            </div>
          </div>
        </section>

        {/* Skills section */}
        <section id="skills">
          <h2 className="reveal">Skills</h2>
          <div className="grid">
            {skillGroups.map((g) => (
              <div className="card reveal" key={g.title}>
                <h3>{g.title}</h3>
                <p className="tags">{g.items.map((s) => <span key={s}>{s}</span>)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects section */}
        <section id="projects">
          <h2 className="reveal">Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="card reveal" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</p>
                <a className="more" href={p.link} target="_blank" rel="noreferrer">View code →</a>
              </article>
            ))}
          </div>
        </section>

        {/* Contact section */}
        <section id="contact">
          <h2 className="reveal">Get in touch</h2>
          <div className="contact reveal">
            <div className="info">
              <p>Have a question or want to work together? Send me a message.</p>
              <p><strong>Email:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p><a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a> · <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></p>
            </div>
            <form onSubmit={handleSubmit}>
              <input name="name" placeholder="Your name" aria-label="Name" required />
              <input name="email" type="email" placeholder="Your email" aria-label="Email" required />
              <textarea name="message" rows="5" placeholder="Your message" aria-label="Message" required />
              <button className="btn primary" disabled={sending}>
                {sending ? "Sending..." : "Send message"}
              </button>
              <p role="status" className="status">{status}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {NAME}. Built with React, Express and MongoDB.</footer>
    </>
  );
}