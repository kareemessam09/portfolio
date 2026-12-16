import { ArrowUpRight, Clock } from "lucide-react";
import { blogs, personalInfo } from "../data";
import RevealOnScroll from "../components/RevealOnScroll";
import SectionHeading from "../components/SectionHeading";

function Meta({ post }) {
  return (
    <span className="blog-meta">
      <span>{post.date}</span>
      <span className="blog-meta-dot" aria-hidden="true">·</span>
      <span className="blog-meta-time">
        <Clock size={11} aria-hidden="true" />
        {post.readTime}
      </span>
    </span>
  );
}

export default function Blog() {
  const [lead, ...rest] = blogs;

  return (
    <section id="blog" className="section-border" style={{ padding: "6rem 0" }}>
      <div className="container-main">
        <RevealOnScroll>
          <SectionHeading label="// writing" title="Blog & Articles" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.05}>
          <p className="blog-intro">
            Notes on the systems under the software: how a mobile OS starts a process,
            how Kotlin compiles into an app, how a frame gets drawn, and one on C memory.
          </p>
        </RevealOnScroll>

        {/* Lead article */}
        <RevealOnScroll delay={0.08}>
          <a
            className="blog-lead"
            href={lead.medium_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="blog-lead-top">
              <span className="blog-lead-label">// latest</span>
              <Meta post={lead} />
            </div>
            <h3 className="blog-lead-title">{lead.title}</h3>
            <p className="blog-lead-summary">{lead.summary}</p>
            <span className="blog-lead-cta">
              Read on Medium
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
        </RevealOnScroll>

        {/* Index of the rest */}
        <div className="blog-index">
          {rest.map((post, i) => (
            <RevealOnScroll key={post.medium_link} delay={0.1 + i * 0.05}>
              <a
                className="blog-row"
                href={post.medium_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="blog-row-main">
                  <Meta post={post} />
                  <h3 className="blog-row-title">{post.title}</h3>
                  <p className="blog-row-summary">{post.summary}</p>
                </div>
                <span className="blog-row-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.2}>
          <a
            className="blog-all"
            href={personalInfo.medium}
            target="_blank"
            rel="noopener noreferrer"
          >
            Everything I have written, on Medium
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
