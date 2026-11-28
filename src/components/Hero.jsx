import CinematicHeroBanner from './CinematicHeroBanner';
import Logo from './Logo';
import { Layers, Code, Cpu, Award, ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react';
import './Hero.css';

export const Hero = () => {
  return (
    <section id="home" className="hero-section">
      {/* ------------------------------------------------------------- */}
      {/* TWO-COLUMN RESPONSIVE HERO CONTAINER (MOBILE FIRST)           */}
      {/* ------------------------------------------------------------- */}
      <div className="hero-container">
        {/* LEFT COLUMN: Content, Typography & Buttons */}
        <div className="hero-content">
          <div className="hero-badge">
            <Logo size="xs" emblemOnly /> Engineering the Next Possibility
          </div>

          <h1 className="hero-title">
            Technology, Design &amp; <span className="highlight">Creative Craft.</span>
          </h1>

          <p className="hero-description">
            We build software, shape interfaces, and produce creative stories that help businesses stand out and move
            forward.
          </p>

          {/* Responsive Action Buttons */}
          <div className="button-group">
            <a href="#services" className="btn btn-primary">
              Explore Services <ArrowRight size={17} />
            </a>

            <a
              href="https://wa.me/919360220140?text=Hi%20OberonVision%2C%20I%20would%20like%20to%20discuss%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageSquare size={17} /> WhatsApp
            </a>

            <a href="#contact" className="btn btn-secondary">
              Let&apos;s Work Together
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="hero-trust-strip">
            <div className="hero-trust-item">
              <CheckCircle2 size={14} style={{ color: 'var(--accent-secondary)' }} /> Web &amp; Mobile
            </div>
            <div className="hero-trust-item">
              <CheckCircle2 size={14} style={{ color: 'var(--accent-secondary)' }} /> UI/UX Design
            </div>
            <div className="hero-trust-item">
              <CheckCircle2 size={14} style={{ color: 'var(--accent-secondary)' }} /> Marketing &amp; Creative
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 16:9 Banner Media (Video Banner) */}
        <div className="hero-banner-wrap">
          <CinematicHeroBanner />
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* FEATURE HIGHLIGHTS & VALUE METRICS STRIP                      */}
      {/* ------------------------------------------------------------- */}
      <div className="container hero-metrics-wrap" style={{ marginTop: '48px', position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
          }}
          className="hero-metrics-grid"
        >
          {[
            {
              icon: <Layers size={20} style={{ color: 'var(--accent-primary)' }} />,
              title: 'Everything Under One Roof',
              desc: 'Web, mobile, design, data, marketing, and creative—all moving in sync.',
            },
            {
              icon: <Cpu size={20} style={{ color: 'var(--accent-secondary)' }} />,
              title: 'Built With Taste',
              desc: 'Clean visuals, smooth motion, and interfaces that actually feel good to use.',
            },
            {
              icon: <Code size={20} style={{ color: 'var(--accent-primary)' }} />,
              title: 'Zero Shortcuts',
              desc: 'Fast, solid, and reliable builds engineered for real-world traffic.',
            },
            {
              icon: <Award size={20} style={{ color: 'var(--accent-secondary)' }} />,
              title: 'Made to Move the Needle',
              desc: 'Less noise, sharper positioning, and digital work that pulls its weight.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-panel interactive-card"
              style={{
                padding: '20px',
                borderRadius: '16px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'var(--pill-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border-color)',
                }}
              >
                {item.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '4px', color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
