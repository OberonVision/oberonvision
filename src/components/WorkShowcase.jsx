import { useState } from 'react';
import Logo from './Logo';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const WorkShowcase = () => {
  const [selectedConcept, setSelectedConcept] = useState(null);

  const concepts = [
    {
      id: 'web-concept',
      category: 'Web Development • Concept Demonstration',
      title: 'Modern Commerce & Brand Platform',
      image: '/assets/work-web-concept.webp',
      summary:
        'A responsive web architecture concept built for fast page loads, clear product storytelling, and clean checkout flows.',
      focus: ['Responsive Grid System', 'Performance-First Frontend', 'Clear Navigation'],
    },
    {
      id: 'mobile-concept',
      category: 'Mobile App Development • Concept Demonstration',
      title: 'Everyday Service Companion App',
      image: '/assets/work-mobile-concept.webp',
      summary:
        'A practical mobile application concept designed around quick booking, clear status tracking, and effortless thumb-reach navigation.',
      focus: ['iOS & Android UI Patterns', 'Streamlined User Flows', 'Lightweight Interactions'],
    },
    {
      id: 'uiux-concept',
      category: 'UI/UX Design • Concept Demonstration',
      title: 'Editorial Product Design System',
      image: '/assets/work-uiux-concept.webp',
      summary:
        'A unified interface system combining warm typography, accessible contrast tokens, and reusable component states.',
      focus: ['Design Tokens & Contrast', 'Component Consistency', 'Accessible Typography'],
    },
  ];

  return (
    <section
      id="work"
      style={{ padding: '84px 0', background: 'var(--bg-secondary)', position: 'relative' }}
      className="work-section"
    >
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <div className="section-badge" style={{ justifyContent: 'center' }}>
            <Logo size="xs" emblemOnly /> Our Work
          </div>
          <h2 className="section-title">Concept Demonstrations &amp; Craft</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Explore internal design and engineering concepts that show how we structure interfaces, web platforms, and
            mobile experiences.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '24px',
          }}
          className="work-grid"
        >
          {concepts.map((item) => {
            const isExpanded = selectedConcept === item.id;
            return (
              <article
                key={item.id}
                className="interactive-card"
                onClick={() => setSelectedConcept(isExpanded ? null : item.id)}
                style={{
                  borderRadius: 'var(--theme-border-radius)',
                  background: 'var(--bg-card)',
                  border: `1px solid ${isExpanded ? 'var(--border-active)' : 'var(--border-color)'}`,
                  boxShadow: isExpanded ? 'var(--card-shadow-hover)' : 'var(--card-shadow)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', background: 'var(--bg-tertiary)' }}>
                  <img
                    src={item.image}
                    alt={`${item.title} concept preview`}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.45s ease',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      padding: '5px 10px',
                      borderRadius: '20px',
                      background: 'var(--bg-nav)',
                      color: 'var(--accent-primary)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    Concept Demo
                  </span>
                </div>

                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, gap: '10px' }}>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent-secondary)', letterSpacing: '0.04em' }}>
                    {item.category}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.summary}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto', paddingTop: '8px' }}>
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.73rem',
                          fontWeight: 600,
                          padding: '4px 10px',
                          borderRadius: '12px',
                          background: 'var(--pill-bg)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isExpanded && (
                    <div style={{ paddingTop: '14px', marginTop: '10px', borderTop: '1px solid var(--border-color)' }}>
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
                        }}
                      >
                        <Sparkles size={14} /> Build Something Similar <ArrowUpRight size={15} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .work-section {
            padding: 54px 0 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default WorkShowcase;

