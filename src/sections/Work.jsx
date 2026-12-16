import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FiGithub as Github } from "react-icons/fi";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { projects } from "../data";
import RevealOnScroll from "../components/RevealOnScroll";
import SectionHeading from "../components/SectionHeading";

const linkIcon = (label) =>
  label === "GitHub" ? Github : IoLogoGooglePlaystore;

function ProjectLinks({ links }) {
  return (
    <div className="work-links">
      {links.map((link) => {
        const Icon = linkIcon(link.label);
        return (
          <a
            key={link.href}
            className="work-link"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon size={14} aria-hidden="true" />
            {link.label}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function FeaturedProject({ project, index }) {
  return (
    <motion.article
      className="work-row"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="work-row-main">
        <div className="work-row-meta">
          <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="work-kicker">
            {project.category} · {project.year}
          </span>
        </div>

        <h3 className="work-title">{project.title}</h3>
        <p className="work-summary">{project.summary}</p>

        {project.details && (
          <ul className="work-details">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="work-row-side">
        <p className="work-side-label">// stack</p>
        <div className="work-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
        <ProjectLinks links={project.links} />
      </div>
    </motion.article>
  );
}

function MoreProject({ project }) {
  return (
    <motion.article
      className="work-more-row"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="work-more-head">
        <h4>{project.title}</h4>
        <span className="work-kicker">
          {project.category} · {project.year}
        </span>
      </div>

      <div className="work-more-body">
        <p>{project.summary}</p>
        <div className="work-more-foot">
          <div className="work-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
          <ProjectLinks links={project.links} />
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="section-border" style={{ padding: "6rem 0" }}>
      <div className="container-main">
        <RevealOnScroll>
          <SectionHeading label="// projects" title="Selected Projects" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.05}>
          <p className="work-intro">
            Three projects I would put in front of anyone, followed by the rest of the work:
            a four-role delivery platform, an on-device ML library and two more product builds.
          </p>
        </RevealOnScroll>

        <div className="work-list">
          {featured.map((project, i) => (
            <FeaturedProject key={project.title} project={project} index={i} />
          ))}
        </div>

        <div className="work-more">
          <p className="work-more-label">// also built</p>
          {rest.map((project) => (
            <MoreProject key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
