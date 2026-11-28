import { useState } from 'react';
import Logo from './Logo';
import {
  Globe,
  Smartphone,
  Palette,
  Megaphone,
  Paintbrush,
  ChevronDown,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

export const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const toggleService = (idx) => {
    setActiveService(activeService === idx ? null : idx);
  };

  const servicesData = [
    {
      id: 'web',
      number: '01',
      icon: <Globe size={24} />,
      title: 'Web Development',
      shortDesc: 'We build modern, responsive websites that bring your business ideas online.',
      fullDesc:
        'From business websites and landing pages to custom web platforms, we engineer fast, reliable sites that look sharp on every screen and are ready to scale.',
      highlights: ['Responsive Websites', 'Performance & SEO', 'Domain & Deployment'],
    },
    {
      id: 'mobile',
      number: '02',
      icon: <Smartphone size={24} />,
      title: 'Mobile App Development',
      shortDesc: 'We create practical and engaging mobile applications designed around user needs.',
      fullDesc:
        'We build intuitive iOS and Android applications focused on smooth navigation, dependable performance, and everyday usability for your customers.',
      highlights: ['iOS & Android', 'Clean User Flows', 'Store Launch Ready'],
    },
    {
      id: 'uiux',
      number: '03',
      icon: <Palette size={24} />,
      title: 'UI/UX Design',
      shortDesc: 'We design clean interfaces and meaningful digital experiences that feel simple to use.',
      fullDesc:
        'Every screen is shaped around clarity and real user behavior—removing clutter so people can understand and enjoy your product right away.',
      process: ['Research', 'Wireframes', 'Visual Design', 'Prototype', 'Refine'],
      highlights: ['Interface Systems', 'Interactive Prototypes', 'Usability Audits'],
    },
    {
      id: 'marketing',
      number: '04',
      icon: <Megaphone size={24} />,
      title: 'Digital Marketing',
      shortDesc: 'We help businesses reach the right audience through creative digital strategies.',
      fullDesc:
        'We connect your brand with the people looking for what you offer—combining search visibility, social campaigns, and focused audience positioning.',
      highlights: ['Search Visibility', 'Social Campaigns', 'Audience Strategy'],
    },
    {
      id: 'creative',
      number: '05',
      icon: <Paintbrush size={24} />,
      title: 'Creative & Freelance Services',
      shortDesc:
        'From content and script writing to video production and photography, we turn ideas into creative stories.',
      fullDesc:
        'Technology needs a strong story. Our creative team delivers dedicated Content Writing, Script Writing, Video Production, and Photography tailored for modern brands.',
      highlights: ['Content Writing', 'Script Writing', 'Video Production', 'Photography'],
    },
  ];

  return (
    <section id="services" style={{ padding: '84px 0', background: 'var(--bg-primary)' }} className="services-section">
      <div className="container">
        <div style={{ textAlign: 'center', margin: '0 auto', maxWidth: '720px' }}>
          <div className="section-badge" style={{ justifyContent: 'center' }}>
            <Logo size="xs" emblemOnly /> Our Services
          </div>
          <h2 className="section-title">Five Focused Disciplines. Built to Work Together.</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 40px' }}>
            Technology, design, and creative production under one roof—clear, intentional, and tailored to your brand.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '20px',
            alignItems: 'stretch',
          }}
          className="services-grid"
        >
          {servicesData.map((svc, index) => {
            const isOpen = activeService === index;
            return (
              <div
                key={svc.id}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                className="interactive-card service-card"
                onClick={() => toggleService(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleService(index);
                  }
                }}
                style={{
                  padding: '28px 24px',
                  cursor: 'pointer',
                  borderRadius: 'var(--theme-border-radius)',
                  background: isOpen ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                  border: `1px solid ${isOpen ? 'var(--border-active)' : 'var(--border-color)'}`,
                  boxShadow: isOpen ? 'var(--card-shadow-hover)' : 'var(--card-shadow)',
                  transform: isOpen ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: 'var(--badge-bg)',
                        color: 'var(--accent-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      {svc.icon}
                    </div>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        color: 'var(--accent-secondary)',
                      }}
                    >
                      {svc.number}
                    </span>
                  </div>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isOpen ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                      color: isOpen ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'transform 0.3s ease, background 0.3s ease, color 0.3s ease',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ChevronDown size={18} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text-primary)' }}>
                  {svc.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '18px' }}>
                  {svc.shortDesc}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto', marginBottom: isOpen ? '16px' : '0' }}>
                  {svc.highlights.map((h) => (
                    <span
                      key={h}
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 600,
                        padding: '4px 10px',
                        borderRadius: '12px',
                        background: 'var(--pill-bg)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {isOpen && (
                  <div
                    style={{
                      paddingTop: '16px',
                      marginTop: '16px',
                      borderTop: '1px solid var(--border-color)',
                    }}
                  >
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '14px' }}>
                      {svc.fullDesc}
                    </p>

                    {svc.process && (
                      <div style={{ marginBottom: '14px' }}>
                        <div
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            color: 'var(--accent-primary)',
                            marginBottom: '8px',
                            letterSpacing: '0.06em',
                          }}
                        >
                          Design Flow
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {svc.process.map((step) => (
                            <span
                              key={step}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '0.74rem',
                                padding: '3px 8px',
                                borderRadius: '8px',
                                background: 'var(--bg-secondary)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)',
                              }}
                            >
                              <CheckCircle2 size={11} style={{ color: 'var(--accent-secondary)' }} /> {step}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <a
                      href="#contact"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: 'var(--accent-primary)',
                        paddingTop: '4px',
                      }}
                    >
                      Start a {svc.title} Project <ArrowUpRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-section {
            padding: 54px 0 !important;
          }
          .services-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .service-card {
            padding: 20px 18px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
