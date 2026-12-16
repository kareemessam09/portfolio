import { Mail, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { FiGithub as Github, FiLinkedin as Linkedin } from "react-icons/fi";
import { personalInfo } from "../data";
import RevealOnScroll from "../components/RevealOnScroll";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="section-border contact-section">
      <div className="container-main">
        <RevealOnScroll>
          <div className="contact-grid">
            <div className="contact-intro">
              <div className="contact-eyebrow">
                <span aria-hidden="true" />
                <p>// contact</p>
              </div>
              <h2>Let&apos;s build something.</h2>
              <p className="contact-lead">
                Have a product to build, a system to scale, or just want to connect?
                I&apos;m always open to a good conversation.
              </p>
              <div className="contact-cta-row">
                <a className="contact-cta" href={`mailto:${personalInfo.email}`}>
                  Say hello
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="contact-social-link"
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} aria-hidden="true" />
                  GitHub
                </a>
                <a
                  className="contact-social-link"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="contact-details">
              <a className="contact-row" href={`mailto:${personalInfo.email}`}>
                <span className="contact-row-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span className="contact-row-text">
                  <span className="contact-row-label">Email</span>
                  <span className="contact-row-value">{personalInfo.email}</span>
                </span>
                <ArrowUpRight className="contact-row-arrow" size={16} aria-hidden="true" />
              </a>

              <a className="contact-row" href={`tel:${personalInfo.phone}`}>
                <span className="contact-row-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <span className="contact-row-text">
                  <span className="contact-row-label">Phone</span>
                  <span className="contact-row-value">{personalInfo.phone}</span>
                </span>
                <ArrowUpRight className="contact-row-arrow" size={16} aria-hidden="true" />
              </a>

              <div className="contact-row contact-row--static">
                <span className="contact-row-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span className="contact-row-text">
                  <span className="contact-row-label">Location</span>
                  <span className="contact-row-value">{personalInfo.location}</span>
                </span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <footer className="site-footer">
          <span className="site-footer-copy">
            © {year} {personalInfo.name} — Built and shipped for Fun.
          </span>
          <div className="site-footer-links">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={14} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={14} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail size={14} />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
