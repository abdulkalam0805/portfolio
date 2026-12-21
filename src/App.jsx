import { useState } from "react";
import { profile, skills, services, experience, projects, education } from "./data.js";

const NAV = [
  ["services", "Services"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap bar-row">
        <a className="brand" href="#top">{profile.name}</a>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          Menu
        </button>
        <nav id="nav" className={open ? "open" : ""} aria-label="Main">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1>I build websites and web apps with React and Python.</h1>
          <p className="lead">{profile.summary}</p>
          <a className="btn" href="#contact">Hire me for your project</a>
          <span className="avail">Open for freelance projects</span>
        </div>
        <div className="browser" aria-hidden="true">
          <div className="bar"><i /><i /><i /><span>developer.js</span></div>
          <pre>{`const developer = {
  name: "${profile.name}",
  role: "${profile.role}",
  stack: ["React.js", "Python",
          "JavaScript", "HTML", "CSS"],
  experience: "1 year internship",
  freelance: true,
};`}</pre>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <h2>What I can build for you</h2>
        <p className="lead">Every project is responsive, so it works on phones, tablets and computers.</p>
        <div className="grid cols">
          {services.map((s) => (
            <div className="rule" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState(0);
  const p = projects[active];
  return (
    <section id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="tabs" role="tablist" aria-label="Projects">
          {projects.map((proj, i) => (
            <button
              key={proj.name}
              role="tab"
              aria-selected={i === active}
              className={i === active ? "tab on" : "tab"}
              onClick={() => setActive(i)}
            >
              {proj.name}
            </button>
          ))}
        </div>
        <article className="card" role="tabpanel">
          <h3>{p.name}</h3>
          <p className="lead">{p.summary}</p>
          <dl>
            {p.details.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          {p.link && <a className="btn small" href={p.link}>View project</a>}
        </article>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <div className="wrap two">
        <div>
          <h2>Experience</h2>
          <h3>{experience.title}</h3>
          <p className="muted">{experience.company} · {experience.period}</p>
          <ul className="points">{experience.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2>Education</h2>
          <ul className="facts">
            {education.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <br />{e.place}
                <br /><span className="muted">{e.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2>Technical skills</h2>
        <div className="grid cols">
          {skills.map((g) => (
            <div className="rule" key={g.group}>
              <h3>{g.group}</h3>
              <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nName: ${form.name}\nContact: ${form.contact}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact">
      <div className="wrap two">
        <div>
          <h2>Tell me about your project</h2>
          <p className="lead">I reply within one working day.</p>
          <p><strong>Email</strong><br />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>{" "}
            <button className="link-btn" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
          </p>
          <p><strong>Phone and WhatsApp</strong><br />
            <a href={`tel:+91${profile.phone}`}>{profile.phone}</a> ·{" "}
            <a href={`https://wa.me/${profile.whatsapp}`}>WhatsApp</a>
          </p>
          <p><strong>Location</strong><br />{profile.location}</p>
          {(profile.github || profile.linkedin) && (
            <p>
              {profile.github && <a href={profile.github}>GitHub</a>}
              {profile.github && profile.linkedin && " · "}
              {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
            </p>
          )}
        </div>
        <form onSubmit={send}>
          <label>Your name<input required value={form.name} onChange={set("name")} autoComplete="name" /></label>
          <label>Email or phone<input required value={form.contact} onChange={set("contact")} /></label>
          <label>About your project<textarea required value={form.message} onChange={set("message")} /></label>
          <button className="btn" type="submit">Send enquiry</button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="wrap">&copy; {new Date().getFullYear()} {profile.name}. Built with React.js.</div>
      </footer>
    </>
  );
}
