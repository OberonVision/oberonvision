import Logo from './Logo';
import { Phone, Mail } from 'lucide-react';

export const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ];
  const servicesList = [
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'Digital Marketing',
    'Creative & Freelance Services',
  ];

  const footerText = '#f5f0e6';
  const footerMuted = '#c9d4ce';
  const footerGold = '#c8a96e';

  return (
    <footer
      style={{
        background: 'var(--bg-footer)',
        color: footerText,
        padding: '36px 0 22px',
        borderTop: '1px solid var(--border-color)',
        position: 'relative',
      }}
      className="site-footer"
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1.2fr',
            gap: '24px',
            marginBottom: '24px',
          }}
          className="footer-grid"
        >
          <div>
            <div style={{ marginBottom: '10px' }}>
              <Logo size="small" onDark />
            </div>
            <p style={{ fontSize: '0.84rem', color: footerMuted, lineHeight: 1.5, maxWidth: '290px', marginBottom: '10px' }}>
              Technology, design, and creative stories—built for businesses ready to stand out.
            </p>
            <span style={{ fontSize: '0.78rem', fontStyle: 'italic', color: footerGold }}>
              &quot;Engineering the Next Possibility.&quot;
            </span>
          </div>

          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: footerText, marginBottom: '10px', fontFamily: 'var(--font-body)' }}>
              Quick Links
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    style={{ fontSize: '0.82rem', color: footerMuted, transition: 'color 0.25s ease' }}
                    onMouseEnter={(e) => (e.target.style.color = footerText)}
                    onMouseLeave={(e) => (e.target.style.color = footerMuted)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: footerText, marginBottom: '10px', fontFamily: 'var(--font-body)' }}>
              Services
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {servicesList.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    style={{ fontSize: '0.82rem', color: footerMuted, transition: 'color 0.25s ease' }}
                    onMouseEnter={(e) => (e.target.style.color = footerText)}
                    onMouseLeave={(e) => (e.target.style.color = footerMuted)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: footerText, marginBottom: '10px', fontFamily: 'var(--font-body)' }}>
              Contact Us
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>
                <a
                  href="tel:9360220140"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: footerMuted }}
                >
                  <Phone size={14} style={{ color: footerGold }} /> 9360220140
                </a>
              </li>
              <li>
                <a
                  href="mailto:oberonvision@gmail.com"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: footerMuted }}
                >
                  <Mail size={14} style={{ color: footerGold }} /> oberonvision@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/oberonvison"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: footerMuted }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ color: footerGold }}
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  @oberonvison
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: '16px',
            borderTop: '1px solid rgba(245, 240, 230, 0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            fontSize: '0.78rem',
            color: footerMuted,
          }}
        >
          <div>&copy; 2026 OberonVision. All rights reserved.</div>
          <div>Built with ideas, design and technology.</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 600px) {
          .site-footer {
            padding: 32px 0 calc(84px + env(safe-area-inset-bottom, 0px)) !important;
          }
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 18px !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
