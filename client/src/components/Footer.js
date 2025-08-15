import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: '🐙',
      url: 'https://github.com/yourusername',
      label: 'GitHub',
    },
    {
      icon: '💼',
      url: 'https://linkedin.com/in/yourprofile',
      label: 'LinkedIn',
    },
    {
      icon: '🐦',
      url: 'https://twitter.com/yourusername',
      label: 'Twitter',
    },
    {
      icon: '📧',
      url: 'mailto:chaitknight@proton.me',
      label: 'Email',
    },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>
              Chait Gehi
            </h3>
            <p style={{ color: '#ccc', marginBottom: '1rem' }}>
              Developer who builds websites and apps.
            </p>
            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3>
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Home', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link} style={{ marginBottom: '0.5rem' }}>
                  <a
                    href={`/${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`}
                    style={{
                      color: '#ccc',
                      textDecoration: 'none',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = '#ccc'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>
              Contact Info
            </h3>
            <p style={{ color: '#ccc', marginBottom: '0.5rem' }}>
              <strong>Email:</strong> chaitknight@proton.me
            </p>
            <p style={{ color: '#ccc', marginBottom: '0.5rem' }}>
              <strong>Location:</strong> Toronto, Canada
            </p>
            <p style={{ color: '#ccc' }}>
              <strong>Available for:</strong> Full-time, Freelance, Consulting
            </p>
          </div>
        </div>

        <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #555' }} />

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <p style={{ color: '#ccc', margin: 0 }}>
            © {currentYear} Chait. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
