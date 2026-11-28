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
        padding: '24px 0 16px',
        borderTop: '1px solid var(--border-color)',
        position: 'relative',
      }}
      className="site-footer"
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr 0.9fr 1.1fr 1.1fr',
            gap: '18px',
            marginBottom: '16px',
          }}
          className="footer-grid"
        >
          <div className="footer-brand-col">
            <div style={{ marginBottom: '6px' }}>
              <Logo size="small" onDark />
            </div>
            <p style={{ fontSize: '0.8rem', color: footerMuted, lineHeight: 1.45, maxWidth: '260px', marginBottom: '6px' }}>
              Technology, design, and creative stories built to stand out.
            </p>
            <span style={{ fontSize: '0.75rem', fontStyle: 'italic', color: footerGold }}>
              &quot;Engineering the Next Possibility.&quot;
            </span>
          </div>

          <div>
            <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: footerText, marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
              Quick Links
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    style={{ fontSize: '0.78rem', color: footerMuted, transition: 'color 0.25s ease' }}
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
            <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: footerText, marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
              Services
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {servicesList.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    style={{ fontSize: '0.78rem', color: footerMuted, transition: 'color 0.25s ease' }}
                    onMouseEnter={(e) => (e.target.style.color = footerText)}
                    onMouseLeave={(e) => (e.target.style.color = footerMuted)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact-col">
            <h4 style={{ fontSize: '0.82rem', fontWeight: 700, color: footerText, marginBottom: '8px', fontFamily: 'var(--font-body)' }}>
              Contact
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>
                <a
                  href="tel:9360220140"
                  style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.78rem', color: footerMuted }}
                >
                  <Phone size={13} style={{ color: footerGold }} /> 9360220140
                </a>
              </li>
              <li>
                <a
                  href="mailto:oberonvision@gmail.com"
                  style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.78rem', color: footerMuted }}
                >
                  <Mail size={13} style={{ color: footerGold }} /> oberonvision@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/oberonvison"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.78rem', color: footerMuted }}
                >
                  <svg
                    width="13"
                    height="13"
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
            paddingTop: '12px',
            borderTop: '1px solid rgba(245, 240, 230, 0.12)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '6px',
            fontSize: '0.74rem',
            color: footerMuted,
          }}
        >
          <div>&copy; 2026 OberonVision. All rights reserved.</div>
          <div>Engineering the Next Possibility.</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 16px !important;
          }
        }
        @media (max-width: 600px) {
          .site-footer {
            padding: 20px 0 calc(80px + env(safe-area-inset-bottom, 0px)) !important;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 14px !important;
          }
          .footer-brand-col,
          .footer-contact-col {
            grid-column: 1 / -1;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
