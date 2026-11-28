import { Code2, Lightbulb, Palette, MessageSquare, Wrench } from 'lucide-react';
import Logo from './Logo';

export const Philosophy = () => {
  const pillars = [
    {
      icon: <Code2 size={22} />,
      title: 'Thoughtful Engineering',
      desc: 'Clean, maintainable builds structured for speed, reliability, and long-term growth—not quick patches.',
    },
    {
      icon: <Lightbulb size={22} />,
      title: 'Creative Thinking',
      desc: 'Original visual direction and storytelling that give your brand its own distinct presence.',
    },
    {
      icon: <Palette size={22} />,
      title: 'User-Focused Design',
      desc: 'Every layout, button, and flow is built around how real people actually read, tap, and navigate.',
    },
    {
      icon: <MessageSquare size={22} />,
      title: 'Clear Communication',
      desc: 'Direct, honest updates without confusing jargon. You always know what is being built and why.',
    },
    {
      icon: <Wrench size={22} />,
      title: 'Practical Solutions',
      desc: 'We focus on what genuinely helps your business operate better, attract customers, and stand out.',
    },
  ];

  return (
    <section
      id="why-oberonvision"
      style={{
        padding: '84px 0',
        background: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        position: 'relative',
      }}
      className="philosophy-section"
    >
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 48px' }}>
          <div className="section-badge" style={{ justifyContent: 'center' }}>
            <Logo size="xs" emblemOnly /> Why OberonVision
          </div>
          <h2 className="section-title">Crafted With Clarity and Intent</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            We combine technical discipline with creative instinct—building digital work that feels effortless to use and
            unmistakably yours.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
          }}
          className="philosophy-grid"
        >
          {pillars.map((item) => (
            <div
              key={item.title}
              className="interactive-card"
              style={{
                padding: '26px 22px',
                borderRadius: 'var(--theme-border-radius)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform 0.25s ease, border-color 0.25s ease',
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'var(--badge-bg)',
                  color: 'var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border-color)',
                }}
              >
                {item.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .philosophy-section {
            padding: 54px 0 !important;
          }
          .philosophy-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Philosophy;
