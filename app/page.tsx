"use client";

import { useEffect, useRef } from "react";

// Edit your portfolio text here.
const portfolio = {
  name: "Shaurya",
  heroLineOne: "Hi,",
  heroLineTwo: "Shaurya here.",
  scrollPrompt: "see what i do and have done",
  about:
    "I am a student, exploring and building things.",
  aboutSupporting:"",
  contactKicker: "Have a project in mind?",
  contactTitle: "Let's talk.",
};

const education = [
  {
    period: "2026-2030",
    qualification: "B.Tech in Industrial Internet Of Things.",
    institution: "NIT Kurukshetra",
  },
  {
    period: "2025-2026",
    qualification: "Class-XII",
    institution: "91%",
  },
  {
    period:"2023-2024",
    qualification:"Class-X",
    institution:"97.4%"
  }
];

const skills = ["no", "lol"];

const projects = [
  {
    number: "01",
    title: "Project One",
    description:
      "A concise description of what you built, why it matters, and which problem it solves.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    number: "02",
    title: "Project Two",
    description:
      "A concise description of the idea, the people it helped, and the work you contributed.",
    tags: ["JavaScript", "CSS", "API"],
  },
  {
    number: "03",
    title: "Project Three",
    description:
      "A concise description of the challenge, the solution, and the result you achieved.",
    tags: ["React", "UI/UX", "Git"],
  },
];

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

export default function Home() {
  const scrollStageRef = useRef<HTMLElement>(null);
  const scrollTextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const stage = scrollStageRef.current;
    const text = scrollTextRef.current;

    if (!stage || !text) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let frame = 0;

    const updateScale = () => {
      frame = 0;

      if (reducedMotion.matches) {
        text.style.transform = "scale(1)";
        return;
      }

      const rect = stage.getBoundingClientRect();
      const availableDistance = Math.max(stage.offsetHeight - window.innerHeight, 1);
      const progress = clamp(-rect.top / availableDistance, 0, 1);
      const scale = 1 + progress * 0.42;

      text.style.transform = `scale(${scale.toFixed(3)})`;
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScale);
    };

    updateScale();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reducedMotion.addEventListener("change", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reducedMotion.removeEventListener("change", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero-title">
          <span>{portfolio.heroLineOne}</span>
          <span>{portfolio.heroLineTwo}</span>
        </h1>
      </section>

      <section id="about" className="portfolio-section about-section" aria-labelledby="about-title">
        <div className="section-label">
          <span>01</span>
          <h2 id="about-title">About</h2>
        </div>

        <div className="about-copy">
          <p>{portfolio.about}</p>
          <p className="supporting-copy">{portfolio.aboutSupporting}</p>

          <div className="education-block" aria-labelledby="education-title">
            <h3 id="education-title">Education</h3>
            <div className="education-list">
              {education.map((item) => (
                <article className="education-item" key={`${item.period}-${item.qualification}`}>
                  <p className="education-period">{item.period}</p>
                  <div>
                    <h4>{item.qualification}</h4>
                    <p>{item.institution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={scrollStageRef} className="scroll-stage" aria-label="Scroll to view work">
        <p ref={scrollTextRef} className="scroll-copy">
          {portfolio.scrollPrompt}
        </p>
      </section>

      <section id="projects" className="portfolio-section projects-section" aria-labelledby="projects-title">
        <div className="section-heading-row">
          <div className="section-label">
            <span>02</span>
            <h2 id="projects-title">Selected work</h2>
          </div>
          <p className="section-count">{projects.length} projects</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span>{project.number}</span>
                <span className="project-arrow" aria-hidden="true">↗</span>
              </div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="portfolio-section skills-section" aria-labelledby="skills-title">
        <div className="section-label">
          <span>03</span>
          <h2 id="skills-title">Skills</h2>
        </div>
        <ul className="skills-list">
          {skills.map((skill, index) => (
            <li key={skill}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="portfolio-section contact-section" aria-labelledby="contact-title">
        <p className="contact-kicker">{portfolio.contactKicker}</p>
        <h2 id="contact-title">{portfolio.contactTitle}</h2>
        <div className="contact-links">
          <a href="mailto:shauryagupta292008@gmail.com">Email ↗</a>
          <a href="https://github.com/ShauryaGupta-6397" aria-label="GitHub profile">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/shaurya-gupta-b52b24431/" aria-label="LinkedIn profile">LinkedIn ↗</a>
          <a href="/resume.pdf">Resume ↗</a>
        </div>
      </section>

      <footer className="footer">
        <p>{portfolio.name}</p>
        <p>© 2026</p>
      </footer>
    </main>
  );
}
