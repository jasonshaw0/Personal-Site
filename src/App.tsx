import { useEffect, useState } from "react";
import {
  about,
  backgroundAreas,
  featuredProjects,
  profile,
  teaching,
} from "./content";
import { posts, formatPostDate } from "./posts";
import { Section } from "./components/Section";
import { ProjectFigure } from "./components/ProjectFigure";
import { ContactForm } from "./components/ContactForm";

const sections = [
  { id: "projects", name: "Projects" },
  { id: "background", name: "Technical background" },
  { id: "writing", name: "Writing" },
  { id: "about", name: "About" },
  { id: "contact", name: "Contact" },
] as const;
type SectionId = (typeof sections)[number]["id"];

const elsewhere = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "RSS", href: "/rss.xml" },
];
const ElsewhereLinks = () => (
  <ul>
    {elsewhere.map((link) => (
      <li key={link.href}>
        <a href={link.href}>
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      </li>
    ))}
  </ul>
);

function useActiveSection() {
  const [active, setActive] = useState<SectionId>("projects");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current: SectionId = sections[0].id;
      for (const { id } of sections) {
        const element = document.getElementById(id);
        if (
          element &&
          element.getBoundingClientRect().top <= window.innerHeight * 0.3
        )
          current = id;
      }
      setActive(atBottom ? sections[sections.length - 1].id : current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return active;
}

export function App() {
  const active = useActiveSection();

  // The browser looks for a linked section before React has rendered it.
  useEffect(() => {
    document
      .getElementById(window.location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  }, []);

  const section = (id: SectionId) => ({
    id,
    title: sections.find((item) => item.id === id)!.name,
  });

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="sidebar">
        <h1 className="name">Jason Shaw</h1>
        <p className="lead">
          <span>
            I’m a software developer with a background in electrical engineering
            and hardware.
          </span>{" "}
          From firmware to frontend, you’ll find my code running at every layer
          of the stack.
        </p>
        <nav className="page-nav" aria-label="On this page">
          <ul>
            {sections.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="elsewhere">
          <h2>Elsewhere</h2>
          <ElsewhereLinks />
        </div>
      </header>

      <main id="main" className="main" tabIndex={-1}>
        <Section
          {...section("projects")}
          title="Featured Projects"
          action={
            <a className="head-link" href="/projects">
              All projects <span aria-hidden="true">→</span>
            </a>
          }
        >
          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <article className="project" key={project.title}>
                <ProjectFigure project={project} eager={index < 2} />
                <h3>{project.title}</h3>
                <p className="project-description">
                  {project.before && (
                    <span className="strong">{project.before}</span>
                  )}
                  <em>{project.lead}</em>
                  {project.after}
                </p>
                <p className="data">{project.meta.join(" · ")}</p>
                <ul className="links" aria-label={`${project.title} links`}>
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>
                        {link.label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section {...section("background")}>
          {backgroundAreas.map((area) => (
            <div className="area" key={area.title}>
              <div className="area-summary">
                <h3>{area.title}</h3>
                <p>{area.summary}</p>
              </div>
              <div className="area-body">
                <ul className="capabilities">
                  {area.capabilities.map((capability) => (
                    <li key={capability.name}>
                      <span className="capability">{capability.name}</span>
                      {capability.evidence && (
                        <span className="evidence">{capability.evidence}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <dl className="stack">
                  {area.stack.map((line) => (
                    <div key={line.label}>
                      <dt>{line.label}</dt>
                      <dd>
                        {line.items
                          .map((item) => item.replaceAll(" ", "\u00a0"))
                          .join("\u00a0· ")}
                      </dd>
                    </div>
                  ))}
                </dl>
                {area.learning && (
                  <p className="learning">
                    Learning: {area.learning.join(", ")}
                  </p>
                )}
              </div>
            </div>
          ))}
          <div className="area teaching">
            <div className="area-summary">
              <h3>Teaching</h3>
              <p>{teaching.place}</p>
              <p className="data">{teaching.duration}</p>
            </div>
            <div className="area-body">
              <p className="role">{teaching.role}</p>
              <p className="teaching-text">{teaching.description}</p>
              <a className="accent-link" href={teaching.link.href}>
                {teaching.link.label} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Section>

        <Section
          {...section("writing")}
          action={
            <a className="head-link" href="/blog">
              All writing <span aria-hidden="true">→</span>
            </a>
          }
        >
          <ul className="writing-list">
            {posts.map((post) => (
              <li className="writing-row" key={post.href}>
                <time
                  className="data"
                  dateTime={post.date.toISOString().slice(0, 10)}
                >
                  {formatPostDate(post.date)}
                </time>
                <div>
                  <h3>
                    <a href={post.href}>{post.title}</a>
                  </h3>
                  <p>{post.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section {...section("about")}>
          <div className="about">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section {...section("contact")}>
          <div className="contact">
            <p id="contact-intro" className="contact-intro">
              Questions about a project, a role, or something you’re building
              are welcome.
            </p>
            <ContactForm />
          </div>
        </Section>

        <footer className="footnote">
          <nav className="footnote-elsewhere" aria-label="Elsewhere">
            <ElsewhereLinks />
          </nav>
          <p className="footnote-note">
            {__SITE_COMMIT__ && (
              <a
                className="footnote-commit"
                href={`${profile.siteSource}/commit/${__SITE_COMMIT__}`}
                aria-label={`Built from commit ${__SITE_COMMIT__.slice(0, 7)}`}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="8" cy="8" r="2.75" />
                  <path d="M1 8h4.25M10.75 8H15" />
                </svg>
                {__SITE_COMMIT__.slice(0, 7)}
              </a>
            )}
            <a href={profile.siteSource}>
              Steal my code, I don’t mind <span aria-hidden="true">↗</span>
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
