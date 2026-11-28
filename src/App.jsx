import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  Brain,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Phone,
  Search,
  Server,
  Star,
  X,
  Zap,
} from 'lucide-react';
import portraitImg from './assets/sanjitha-portrait.png';
import {
  CAPABILITY_PILLARS,
  CERTIFICATIONS,
  EXPERIENCE_TABS,
  FEATURED_PROJECTS,
  HERO_HIGHLIGHTS,
  PROFILE,
} from './data/portfolioData';
import { ExperienceVisual } from './components/ProjectVisuals';

function HighlightIcon({ icon }) {
  if (icon === 'zap') return <Zap size={14} strokeWidth={1.8} />;
  if (icon === 'search') return <Search size={14} strokeWidth={1.8} />;
  return <Star size={14} strokeWidth={1.8} />;
}

function PillarIcon({ icon }) {
  switch (icon) {
    case 'layers':
      return <Layers size={28} strokeWidth={1.5} />;
    case 'brain':
      return <Brain size={28} strokeWidth={1.5} />;
    case 'activity':
      return <Activity size={28} strokeWidth={1.5} />;
    case 'server':
      return <Server size={28} strokeWidth={1.5} />;
    case 'database':
      return <Database size={28} strokeWidth={1.5} />;
    case 'cpu':
    default:
      return <Cpu size={28} strokeWidth={1.5} />;
  }
}

export default function App() {
  const [activeExpTab, setActiveExpTab] = useState(EXPERIENCE_TABS[0].id);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentExperience =
    EXPERIENCE_TABS.find((t) => t.id === activeExpTab) || EXPERIENCE_TABS[0];

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <div className="site-wrapper">
      {/* Light Ivory Top Hero Surface */}
      <div className="hero-surface">
        <header className="top-nav">
          <div className="container nav-row">
            <a href="#home" className="brand-wordmark">
              <span className="brand-main">{PROFILE.firstName}</span>
              <span className="brand-sub">{PROFILE.lastName}</span>
            </a>

            <nav className="nav-menu" aria-label="Primary">
              <a href="#home">HOME</a>
              <a href="#pillars">SKILLS</a>
              <a href="#experience">EXPERIENCE</a>
              <a href="#projects">PROJECTS</a>
              <a href="#certifications">CERTIFICATIONS</a>
              <a href="#contact">CONTACT</a>
            </nav>

            <div className="nav-actions">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-pill btn-ivory-outline"
              >
                GITHUB
              </a>
              <a href="#contact" className="btn-pill btn-burgundy">
                LET&apos;S TALK
              </a>
            </div>
          </div>
        </header>

        <section id="home" className="hero-section">
          <div className="container hero-layout">
            <div className="hero-left">
              <p className="hero-kicker hero-anim" style={{ '--d': '0.05s' }}>
                {PROFILE.location.toUpperCase()} • FINAL-YEAR CSE &amp; FULL STACK AI
              </p>

              <h1 className="hero-title hero-anim" style={{ '--d': '0.15s' }}>
                <span className="title-serif">ENGINEERING AI</span>
                <span className="title-script">That Solves Real Problems.</span>
              </h1>

              <p className="hero-lead hero-anim" style={{ '--d': '0.26s' }}>
                {PROFILE.summary}
              </p>

              <div className="hero-cta-group hero-anim" style={{ '--d': '0.36s' }}>
                <a href="#projects" className="btn-pill btn-burgundy btn-lg">
                  <span>VIEW PROJECTS</span>
                </a>
                <a href="#experience" className="btn-pill btn-ivory-outline btn-lg">
                  <span>EXPLORE EXPERIENCE</span>
                  <span className="btn-icon-circle">
                    <ArrowRight size={13} />
                  </span>
                </a>
              </div>

              <div className="hero-trust-strip hero-anim" style={{ '--d': '0.46s' }}>
                {HERO_HIGHLIGHTS.map((item) => (
                  <div key={item.id} className="trust-item">
                    <span className="trust-icon">
                      <HighlightIcon icon={item.icon} />
                    </span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-right hero-anim" style={{ '--d': '0.2s' }}>
              <div className="hero-arch-glow" aria-hidden="true" />
              <div className="portrait-frame">
                <img
                  src={portraitImg}
                  alt="Sanjitha Sridhar wearing a black blazer"
                  className="hero-portrait"
                />
              </div>

              <aside className="hero-quote-callout">
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                <p className="quote-text">{PROFILE.quote}</p>
                <div className="quote-signature">{PROFILE.name}</div>
                <span className="quote-caption">FULL STACK &amp; AI ENGINEER</span>
              </aside>
            </div>
          </div>

          {/* Signature S-Curve Wave Transition */}
          <div className="wave-transition" aria-hidden="true">
            <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
              <path
                d="M0,45 C260,105 560,0 880,45 C1150,82 1320,38 1440,56 L1440,110 L0,110 Z"
                fill="#34090e"
              />
              <path
                d="M0,45 C260,105 560,0 880,45 C1150,82 1320,38 1440,56"
                fill="none"
                stroke="#c99c93"
                strokeWidth="3"
                opacity="0.65"
              />
            </svg>
          </div>
        </section>
      </div>

      {/* Deep Burgundy Body Sections */}
      <div className="burgundy-surface">
        {/* 6-Column Core Capabilities Strip */}
        <section id="pillars" className="pillars-section">
          <div className="container">
            <h2 className="section-center-title reveal-up" data-reveal>
              CORE ENGINEERING CAPABILITIES
            </h2>

            <div className="pillars-grid">
              {CAPABILITY_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.id}
                  className="pillar-card reveal-up"
                  data-reveal
                  style={{ '--rd': `${idx * 70}ms` }}
                >
                  <div className="pillar-icon-wrap">
                    <PillarIcon icon={pillar.icon} />
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Large Light Ivory Split Feature Card: Experience & Education */}
        <section id="experience" className="experience-section">
          <div className="container">
            <div className="ivory-showcase-card reveal-up" data-reveal>
              <div className="showcase-visual-col">
                <ExperienceVisual activeTabId={activeExpTab} />
              </div>

              <div className="showcase-copy-col">
                <div className="exp-tab-bar" role="tablist" aria-label="Experience highlights">
                  {EXPERIENCE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeExpTab === tab.id}
                      className={`exp-tab-btn ${activeExpTab === tab.id ? 'active' : ''}`}
                      onClick={() => setActiveExpTab(tab.id)}
                    >
                      {tab.tabLabel}
                    </button>
                  ))}
                </div>

                <p className="showcase-eyebrow">{currentExperience.eyebrow}</p>
                <h2 className="showcase-heading">{currentExperience.headline}</h2>
                <p className="showcase-summary">{currentExperience.summary}</p>

                <ul className="showcase-bullets">
                  {currentExperience.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>

                <div className="showcase-stack">
                  {currentExperience.stack.map((tech) => (
                    <span key={tech} className="showcase-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="showcase-cta-row">
                  <a href="#projects" className="btn-pill btn-burgundy">
                    <span>SEE FEATURED PROJECTS</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="projects-section">
          <div className="container projects-layout">
            <div className="projects-intro reveal-up" data-reveal>
              <p className="projects-eyebrow">BUILT FOR</p>
              <h2 className="projects-heading">REAL-WORLD IMPACT</h2>
              <p className="projects-sub">
                Healthcare ML diagnostics, full stack MERN platforms, NASA bioscience AI, and
                assistive wearable concepts. Click any project card to view full details.
              </p>
              <div className="projects-meta-note">
                <span>4 Shipped Projects &amp; Hackathons</span>
                <span>•</span>
                <span>2025</span>
              </div>
            </div>

            <div className="projects-cards-grid">
              {FEATURED_PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-burgundy-card reveal-up"
                  data-reveal
                  style={{ '--rd': `${idx * 85}ms` }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-card-top">
                    <span className="project-badge">{project.badge}</span>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-sub">{project.subtitle}</p>
                  <p className="project-card-desc">&ldquo;{project.summary}&rdquo;</p>
                  <div className="project-card-footer">
                    <span className="project-avatar-dot">{project.title[0]}</span>
                    <div>
                      <strong>{project.category}</strong>
                      <span>Inspect case details →</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Row */}
        <section id="certifications" className="certs-section">
          <div className="container">
            <div className="certs-bar reveal-up" data-reveal>
              <div className="certs-bar-title">
                <Award size={18} />
                <span>CERTIFICATIONS &amp; TRAINING</span>
              </div>
              <div className="certs-pill-list">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="cert-badge-item">
                    <strong>{cert.title}</strong>
                    <span>{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Light Ivory CTA Card */}
        <section id="contact" className="bottom-cta-section">
          <div className="container">
            <div className="ivory-cta-card reveal-up" data-reveal>
              <div className="cta-pass-graphic" aria-hidden="true">
                <div className="pass-ticket">
                  <span className="pass-top">PORTFOLIO PASS</span>
                  <strong>SS • 2026</strong>
                  <span className="pass-bottom">FULL STACK &amp; AI</span>
                </div>
              </div>

              <div className="cta-copy-block">
                <h2 className="cta-title">READY TO BUILD SOMETHING IMPACTFUL?</h2>
                <p className="cta-sub">
                  Final-year CSE developer ({PROFILE.education.institution}, CGPA{' '}
                  {PROFILE.education.cgpa}) open to Full Stack &amp; AI Engineering opportunities.
                </p>
                <div className="cta-contact-links">
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
                    <Phone size={13} />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    <ExternalLink size={13} />
                    <span>LinkedIn</span>
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    <Code2 size={13} />
                    <span>GitHub</span>
                  </a>
                  <span className="cta-loc">
                    <MapPin size={13} />
                    <span>{PROFILE.location}</span>
                  </span>
                </div>
              </div>

              <div className="cta-btn-block">
                <a href={`mailto:${PROFILE.email}`} className="btn-pill btn-burgundy btn-lg">
                  <Mail size={14} />
                  <span>GET IN TOUCH</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-pill btn-ivory-outline"
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'EMAIL COPIED' : PROFILE.email}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <footer className="burgundy-footer">
          <div className="container footer-row">
            <span>{PROFILE.name.toUpperCase()}</span>
            <span>© 2026 {PROFILE.name}. Bengaluru, India.</span>
          </div>
        </footer>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>
            <span className="modal-badge">{selectedProject.badge} • {selectedProject.year}</span>
            <h3 className="modal-title">{selectedProject.title}</h3>
            <p className="modal-sub">{selectedProject.subtitle}</p>
            <p className="modal-summary">{selectedProject.summary}</p>
            <ul className="modal-bullets">
              {selectedProject.details.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <div className="modal-stack">
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="modal-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
