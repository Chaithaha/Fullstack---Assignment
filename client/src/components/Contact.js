import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Here you would send the form data to your backend
    console.log('Form submitted:', formData);
    
    setSnackbar({
      open: true,
      message: 'Thanks for your message! I\'ll get back to you soon.',
      severity: 'success',
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const contactInfo = [
    {
      icon: '📧',
      primary: 'Email',
      secondary: 'chaitknight@proton.me',
      link: 'mailto:chaitknight@proton.me',
    },
    {
      icon: '📍',
      primary: 'Location',
      secondary: 'Toronto, Canada',
      link: null,
    },
    {
      icon: '💼',
      primary: 'LinkedIn',
      secondary: 'linkedin.com/in/chaitG',
      link: 'https://linkedin.com/in/chaitG',
    },
    {
      icon: '🐙',
      primary: 'GitHub',
      secondary: 'github.com/chaithaha',
      link: 'https://github.com/chaithaha',
    },
  ];

  return (
    <div className="section">
      <div className="container">
        <h1>
          Get In Touch
        </h1>
        <p className="text-secondary mb-6">
          I'm open to new projects and opportunities. Get in touch if you want to work together!
        </p>

        <div className="grid grid-2">
          {/* Contact Form */}
          <div>
            <div className="card p-4">
              <h2>
                Send Me a Message
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-2">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="Name"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="Email"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Subject"
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="form-input form-textarea"
                    placeholder="Message"
                  ></textarea>
                </div>
                <div className="form-group">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ minWidth: '200px' }}
                  >
                    📤 Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <div className="card p-4">
              <h2>
                Contact Information
              </h2>
              <p className="text-secondary">
                You can reach me through any of these. I usually reply within a day.
              </p>
              
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {contactInfo.map((item, index) => (
                  <li key={index} style={{ marginBottom: '1rem' }}>
                    {item.link ? (
                      <a 
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        style={{ 
                          textDecoration: 'none', 
                          color: 'inherit', 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.5rem',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                      >
                        <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600 }}>{item.primary}</div>
                          <div style={{ color: '#666' }}>{item.secondary}</div>
                        </div>
                      </a>
                    ) : (
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        padding: '0.5rem'
                      }}>
                        <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600 }}>{item.primary}</div>
                          <div style={{ color: '#666' }}>{item.secondary}</div>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Availability Card */}
            <div className="card p-4" style={{ marginTop: '1.5rem' }}>
              <h3>
                Availability
              </h3>
              <p className="text-secondary">
                I'm currently available for:
              </p>
              <ul style={{ paddingLeft: '1rem', margin: 0 }}>
                <li style={{ marginBottom: '0.5rem', color: '#666' }}>
                  Full-time opportunities
                </li>
                <li style={{ marginBottom: '0.5rem', color: '#666' }}>
                  Freelance projects
                </li>
                <li style={{ marginBottom: '0.5rem', color: '#666' }}>
                  Open source contributions
                </li>
                <li style={{ color: '#666' }}>
                  Technical consulting
                </li>
              </ul>
            </div>
          </div>
        </div>

        {snackbar.open && (
          <div style={{ 
            position: 'fixed', 
            bottom: '20px', 
            right: '20px', 
            padding: '1rem', 
            backgroundColor: snackbar.severity === 'success' ? '#4caf50' : '#f44336', 
            color: 'white', 
            borderRadius: '4px', 
            zIndex: 1000,
            maxWidth: '300px'
          }}>
            {snackbar.message}
            <button 
              onClick={handleCloseSnackbar} 
              style={{ 
                marginLeft: '1rem', 
                background: 'none', 
                border: 'none', 
                color: 'white', 
                cursor: 'pointer',
                fontSize: '1.2rem'
              }}
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
