import { useEffect, useState } from "react";
import "./App.css";

// Backend address comes from the .env file
const API_URL = import.meta.env.VITE_API_URL;

// ---- Edit these with your own details ----
const NAME = "Bhumika Rathod";
const EMAIL = "rathodbhumika108@gmail.com";
const GITHUB = "https://github.com/Bhumikrathod";
const LINKEDIN = "https://www.linkedin.com/in/bhumikarathod-7651b42b2";

const skillGroups = [
  { title: "Languages", items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"] },
  { title: "Frontend", items: ["React.js", "Bootstrap", "Responsive Design"] },
  { title: "Backend", items: ["Node.js", "Express", "REST APIs", "Socket.IO"] },
  { title: "Databases & Tools", items: ["MongoDB", "MySQL", "Git", "GitHub", "VS Code"] },
];

// Skill levels in percent. Be honest: interviewers may ask about these
const skillLevels = [
  { name: "HTML & CSS", level: 85 },
  { name: "JavaScript", level: 75 },
  { name: "React.js", level: 70 },
  { name: "Node.js & Express", level: 65 },
  { name: "Python", level: 65 },
  { name: "MongoDB & MySQL", level: 65 },
];

const projects = [
  {
    name: "Real-Time Chat Application",
    text: "Browser-based chat app where multiple users talk live using Node.js and Socket.IO.",
    tags: ["Node.js", "Socket.IO", "JavaScript"],
    link: "#", // Paste the GitHub link of this project here
    icon: "💬",
    status: "Completed",
    image: "",
  },
  {
    name: "Portfolio Website",
    text: "Responsive portfolio with a contact form that stores messages in MongoDB and emails me.",
    tags: ["React", "Express", "MongoDB"],
    link: "https://github.com/Bhumikrathod/cognevance_portfolio",
    icon: "🌐",
    status: "Completed",
    image: "", // Add a screenshot path later, e.g. "/portfolio.png"
  },
  {
    name: "Course Management System",
    text: "Full stack platform with student and admin dashboards, enrollments and progress tracking.",
    tags: ["Auth", "REST API", "Dashboard"],
    link: "#",
    icon: "📚",
    status: "In progress",
    image: "",
  },
  {
    name: "E-Commerce & Analytics Platform",
    text: "Enterprise platform with products, orders, payments and an analytics dashboard.",
    tags: ["Payments", "Analytics", "Cloud"],
    link: "#",
    icon: "🛒",
    status: "Planned",
    image: "",
  },
];

const links = ["about", "skills", "projects", "education", "contact"];
// Words typed one after another in the hero section
const roles = ["Full Stack Developer", "React Developer", "Node.js Developer"];
// Edit these with your real education and certificates
// Experience, education and certificates from the resume
const education = [
  { type: "Experience", title: "Full Stack Developer Intern", place: "Cognevance Technologies", year: "Dec 2026 - Mar 2027" },
  { type: "Experience", title: "Full Stack Developer Intern", place: "Cyberathon Technology Pvt Ltd", year: "Feb 2026 - Aug 2026" },
  { type: "Education", title: "Master of Computer Applications (MCA)", place: "Inter Institutional Computer Centre, Nagpur", year: "June 2026" },
  { type: "Education", title: "BCA (Commerce & Computer Applications)", place: "VMV College, Nagpur", year: "May 2024" },
  { type: "Certificate", title: "Project Management with Zoho", place: "Reliance Foundation Skilling Academy", year: "Online" },
  { type: "Certificate", title: "Web Development Fundamentals", place: "HTML, CSS, JavaScript (self-paced course)", year: "Online" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false); // Mobile menu open or closed
  const [status, setStatus] = useState(""); // Message shown under the form
  const [sending, setSending] = useState(false); // Disables the button while sending

  // Theme: remembers the visitor's choice, otherwise follows the system setting
  const [theme, setTheme] = useState(
    () =>
      localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );

  // Apply the theme to the whole page and save it
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const [active, setActive] = useState("home"); // Section currently in view
  const [progress, setProgress] = useState(0); // Scroll progress in percent
  const [roleIndex, setRoleIndex] = useState(0); // Which role is being typed
  const [typed, setTyped] = useState(""); // Text typed so far
  const [deleting, setDeleting] = useState(false); // Typing or erasing

  // Typing animation: type a role, wait, erase it, move to the next one
  useEffect(() => {
    const word = roles[roleIndex];
    const delay = deleting ? 40 : typed === word ? 1400 : 90;
    const timer = setTimeout(() => {
      if (!deleting && typed === word) {
        setDeleting(true);
      } else if (deleting && typed === "") {
        setDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      } else {
        setTyped(word.slice(0, typed.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [typed, deleting, roleIndex]);

  // Track scroll position for the progress bar and back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section that is in the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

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
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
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
      {/* Scroll progress bar */}
      <div className="progress" style={{ width: `${progress}%` }} />
      {/* Navigation bar */}
      <nav>
        <a className="logo" href="#home">{NAME}</a>
        <button className="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          Menu
        </button>
        <ul className={menuOpen ? "open" : ""}>
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                className={active === l ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <button
              className="theme"
              aria-label="Toggle dark mode"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </li>
        </ul>
      </nav>

      <main>
        {/* Hero section */}
        <section id="home" className="hero">
          <div className="hero-text">
            <span className="badge">Full Stack Web Developer Intern</span>
            <h1>
              Hi, I am <span className="grad">{NAME.split(" ")[0]}</span>. I build web apps from screen to database.
            </h1>
            <p className="role">
              I am a <span>{typed}</span><i className="cursor" />
            </p>
            <p>
              I design responsive interfaces, build REST APIs and work with databases.
              Currently learning on live projects at Cognevance Technologies.
            </p>
            <div className="buttons">
              <a className="btn primary" href="#projects">View my work</a>
              <a className="btn" href="#contact">Contact me</a>
              <a className="btn" href="/resume.pdf" download>Download Resume</a>
            </div>
          </div>
          <div className="hero-card">
            <img className="avatar" src="/bhumi.jpg" alt={NAME} />
            <div className="chips">
              <span>React</span><span>Node.js</span><span>MongoDB</span>
            </div>
          </div>
        </section>

        {/* Quick stats */}
        <div className="stats reveal">
          <div><strong>6+</strong><span>Months internship</span></div>
          <div><strong>4</strong><span>Projects</span></div>
          <div><strong>MCA</strong><span>Graduate 2026</span></div>
          <div><strong>2</strong><span>Databases</span></div>
        </div>

        {/* About section */}
        <section id="about">
          <span className="eyebrow">00 / What I am</span>
          <h2 className="reveal">About me</h2>
          <div className="about reveal">
            <div>
              {/* Edit this text with your own story, college and goals */}
              <p>
                I am an MCA graduate and Full Stack Developer who enjoys turning ideas into
                working products. I build responsive React interfaces, REST APIs with Node.js
                and Python, and store data in MongoDB and MySQL.
              </p>
              <p>
                After a six-month internship at Cyberathon Technology, I am now building three
                industry-level projects at Cognevance Technologies, from a portfolio to a course
                platform and an e-commerce system.
              </p>
            </div>
            <ol className="timeline">
              <li><strong>Feb 2026</strong>Started as a Full Stack Developer intern at Cyberathon Technology.</li>
              <li><strong>Jun 2026</strong>Completed Master of Computer Applications (MCA).</li>
              <li><strong>Dec 2026</strong>Joined Cognevance Technologies as a Full Stack Web Developer intern.</li>
              <li><strong>Mar 2027</strong>Internship completion and final review.</li>
            </ol>
          </div>
        </section>

        {/* Skills section */}
        <section id="skills">
          <span className="eyebrow">01 / What I know</span>
          <h2 className="reveal">Skills</h2>
          <div className="grid grid-2">
            {skillGroups.map((g) => (
              <div className="card reveal" key={g.title}>
                <h3>{g.title}</h3>
                <p className="tags">{g.items.map((s) => <span key={s}>{s}</span>)}</p>
              </div>
            ))}
          </div>
          {/* Skill level bars */}
          <div className="levels reveal">
            {skillLevels.map((s) => (
              <div className="level" key={s.name}>
                <div className="level-top"><span>{s.name}</span><span>{s.level}%</span></div>
                <div className="track"><div className="fill" style={{ "--w": `${s.level}%` }} /></div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects section */}
        <section id="projects">
          <span className="eyebrow">02 / What I built</span>
          <h2 className="reveal">Projects</h2>
          <div className="grid grid-2">
            {projects.map((p) => (
              <article className="card reveal" key={p.name}>
                <div className="thumb">
                  {p.image ? <img src={p.image} alt={`${p.name} screenshot`} /> : <span>{p.icon}</span>}
                  <em className="status">{p.status}</em>
                </div>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</p>
                {/* Show the link only when the project has a real repository */}
                {p.link !== "#" && (
                  <a className="more" href={p.link} target="_blank" rel="noreferrer">View code →</a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Education section */}
        <section id="education">
          <span className="eyebrow">03 / My journey</span>
          <h2 className="reveal">Experience & Education</h2>
          <div className="grid">
            {education.map((e) => (
              <div className="card reveal" key={e.title + e.place}>
                <p className="tags"><span>{e.type}</span><span>{e.year}</span></p>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact section */}
        <section id="contact">
          <span className="eyebrow">04 / Let's talk</span>
          <h2 className="reveal">Get in touch</h2>
          <div className="contact reveal">
            <div className="info">
              <p>Have a question or want to work together? Send me a message.</p>
              <p><strong>Email:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p>
                <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a> ·{" "}
                <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              {/* Honeypot field: hidden from real users, bots fill it */}
              <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <input name="name" placeholder="Your name" aria-label="Name" required />
              <input name="email" type="email" placeholder="Your email" aria-label="Email" required />
              <textarea name="message" rows="5" placeholder="Your message" aria-label="Message" required />
              <button className="btn primary" disabled={sending}>
                {sending ? "Sending..." : "Send message"}
              </button>
              <p role="status" className="status-text">{status}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {NAME}. Built with React, Express and MongoDB.
        {/* Back to top button appears after some scrolling */}
        {progress > 8 && (
          <a className="to-top" href="#home" aria-label="Back to top">↑</a>
        )}
      </footer>
    </>
  );
}