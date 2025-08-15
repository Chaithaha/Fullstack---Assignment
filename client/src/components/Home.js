import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <div className="container-md">
          <div className="avatar">
            CG
          </div>
          <h1 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>
            Chait Gehi
          </h1>
          <h2 style={{ marginBottom: '2rem', opacity: 0.9 }}>
            Wannabe Full-Stack Developer
          </h2>
          <p style={{ marginBottom: '2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
            I build websites and apps that work well and look good. I like solving tricky problems with code.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/projects" className="btn btn-white">
              View My Work
            </Link>
            <Link to="/contact" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
              Get In Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="section">
        <div className="container">
          <h2 className="text-center mb-6">
            What I Do
          </h2>
          <div className="grid grid-3">
            <div className="card card-center">
              <div style={{ fontSize: '60px', color: '#1976d2', marginBottom: '1rem' }}>💻</div>
              <h3>
                Web Development
              </h3>
              <p className="text-secondary">
                I make websites that work on phones and computers. From simple pages to full apps.
              </p>
            </div>
            <div className="card card-center">
              <div style={{ fontSize: '60px', color: '#1976d2', marginBottom: '1rem' }}>🌐</div>
              <h3>
                Full Stack Solutions
              </h3>
              <p className="text-secondary">
                I handle both the front and back parts of websites. I make sure everything works together properly.
              </p>
            </div>
            <div className="card card-center">
              <div style={{ fontSize: '60px', color: '#1976d2', marginBottom: '1rem' }}>🎨</div>
              <h3>
                UI/UX Design
              </h3>
              <p className="text-secondary">
                I design interfaces that are easy to use and look good.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="section section-gray">
        <div className="container-md">
          <h2 className="text-center mb-6">
            About Me
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
            I'm a developer who likes building things with code. I know both frontend and backend stuff, so I can build complete apps.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
            When I'm not coding, I'm usually learning new stuff or working on side projects. I try to keep up with what's new in tech.
          </p>
          <div className="text-center mt-4">
            <Link to="/skills" className="btn btn-primary" style={{ marginRight: '1rem' }}>
              View My Skills
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Let's Connect
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
