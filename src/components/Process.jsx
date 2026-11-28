import { Search, ClipboardList, Compass, Code2, ShieldCheck, Rocket, LifeBuoy } from 'lucide-react';
import Logo from './Logo';

export const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      desc: 'Understand your business, audience, and what needs to be solved.',
      icon: <Search size={20} />,
    },
    {
      number: '02',
      title: 'Plan',
      desc: 'Define the scope, architecture, and a clear roadmap before building.',
      icon: <ClipboardList size={20} />,
    },
    {
      number: '03',
      title: 'Design',
      desc: 'Shape clean interfaces, visual hierarchy, and intuitive user flows.',
      icon: <Compass size={20} />,
    },
    {
      number: '04',
      title: 'Develop',
      desc: 'Write fast, maintainable code and produce crisp creative assets.',
      icon: <Code2 size={20} />,
    },
    {
      number: '05',
      title: 'Test',
      desc: 'Verify responsiveness, contrast, speed, and edge cases across devices.',
      icon: <ShieldCheck size={20} />,
    },
    {
      number: '06',
      title: 'Deploy',
      desc: 'Launch cleanly to production with proper hosting and domain setup.',
      icon: <Rocket size={20} />,
    },
    {
      number: '07',
      title: 'Support',
      desc: 'Stay available for updates, refinements, and ongoing technical care.',
      icon: <LifeBuoy size={20} />,
    },
  ];

  return (
    <section id="process" style={{ padding: '84px 0', background: 'var(--bg-primary)', position: 'relative' }} className="process-section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 52px' }}>
          <div className="section-badge" style={{ justifyContent: 'center' }}>
            <Logo size="xs" emblemOnly /> Our Development Process
          </div>
          <h2 className="section-title">Seven Clear Steps From Idea to Launch</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A transparent workflow designed to keep your project focused, predictable, and moving forward.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '18px',
          }}
          className="process-grid"
        >
          {steps.map((item) => (
            <div
              key={item.number}
              className="interactive-card"
              style={{
                padding: '26px 22px',
                borderRadius: 'var(--theme-border-radius)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'var(--badge-bg)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--accent-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </div>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: 'var(--accent-secondary)',
                  }}
                >
                  {item.number}
                </span>
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .process-section {
            padding: 54px 0 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Process;
