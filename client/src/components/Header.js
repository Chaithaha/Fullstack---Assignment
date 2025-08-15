import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { text: 'Home', path: '/' },
    { text: 'Projects', path: '/projects' },
    { text: 'Skills', path: '/skills' },
    { text: 'Contact', path: '/contact' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <nav className="nav">
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit', fontWeight: 'bold', fontSize: '1.2rem' }}>
              Chait Gehi
            </Link>

            <div className="nav-links">
              {menuItems.map((item) => (
                <Link
                  key={item.text}
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.text}
                </Link>
              ))}
            </div>

            <button 
              className="mobile-toggle"
              onClick={handleDrawerToggle}
              style={{ 
                background: 'none', 
                border: 'none', 
                fontSize: '1.5rem', 
                cursor: 'pointer',
                color: '#1976d2'
              }}
            >
              ☰
            </button>
          </nav>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-menu">
          <button 
            onClick={handleDrawerToggle}
            style={{ 
              position: 'absolute', 
              top: '1rem', 
              right: '1rem', 
              background: 'none', 
              border: 'none', 
              fontSize: '1.5rem', 
              cursor: 'pointer' 
            }}
          >
            ×
          </button>
          <ul>
            {menuItems.map((item) => (
              <li key={item.text}>
                <Link 
                  to={item.path} 
                  onClick={handleDrawerToggle}
                  style={{ textDecoration: 'none', color: '#333' }}
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Header;
