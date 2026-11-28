import { Compass, Eye, Target, Users } from 'lucide-react';
import Logo from './Logo';

export const About = () => {
  const pillars = [
    {
      icon: <Users size={20} style={{ color: 'var(--accent-primary)' }} />,
      title: 'Who We Are',
      desc: 'OberonVision is a creative technology company bringing software engineering, UI/UX design, digital marketing, and creative production together in one place.',
    },
    {
      icon: <Target size={20} style={{ color: 'var(--accent-secondary)' }} />,
      title: 'Our Mission',
      desc: 'Turn bold business ideas into clear, dependable digital products and visual stories that people genuinely enjoy using.',
    },
    {
      icon: <Eye size={20} style={{ color: 'var(--accent-primary)' }} />,
      title: 'Our Vision',
      desc: 'To engineer the next possibility—setting a higher bar for how modern businesses look, feel, and connect online.',
    },
    {
      icon: <Compass size={20} style={{ color: 'var(--accent-secondary)' }} />,
      title: 'Our Approach',
      desc: 'No copy-paste templates. We listen first, plan with precision, design with taste, and build software that holds up in the real world.',
    },
  ];

  return (
    <section id="about" style={{ padding: '84px 0', background: 'var(--bg-secondary)' }} className="about-section">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.1fr',
            gap: '48px',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          <div>
            <div className="section-badge">
              <Logo size="xs" emblemOnly /> About OberonVision
            </div>
            <h2 className="section-title">
              Where Engineering Meets <span style={{ color: 'var(--accent-primary)' }}>Creative Direction</span>
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
              OberonVision was built on a simple idea: great digital work shouldn&apos;t feel fragmented. Too often, code,
              design, marketing, and creative media are handled by separate teams that don&apos;t speak the same language.
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.7 }}>
              We unite all five disciplines under one roof—so your website, mobile app, brand voice, and visual stories
              move in the exact same direction.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}
            className="about-pillars-grid"
          >
            {pillars.map((item) => (
              <div
                key={item.title}
                className="interactive-card"
                style={{
                  padding: '24px 20px',
                  borderRadius: 'var(--theme-border-radius)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--card-shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'var(--badge-bg)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-section {
            padding: 28px 0 42px !important;
          }
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 560px) {
          .about-pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
