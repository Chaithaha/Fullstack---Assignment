import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/projects');
        setProjects(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load projects. Please try again later.');
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Example projects (replace these with your real ones)
  const sampleProjects = [
    {
      _id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.',
      link: 'https://github.com/yourusername/ecommerce-platform',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
    },
    {
      _id: '2',
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      link: 'https://github.com/yourusername/task-manager',
      technologies: ['React', 'Socket.io', 'Node.js', 'PostgreSQL'],
    },
    {
      _id: '3',
      title: 'Weather Dashboard',
      description: 'A responsive weather dashboard that displays current weather conditions and forecasts using OpenWeatherMap API.',
      link: 'https://github.com/yourusername/weather-dashboard',
      technologies: ['React', 'JavaScript', 'CSS3', 'OpenWeatherMap API'],
    },
  ];

  const displayProjects = projects.length > 0 ? projects : sampleProjects;

  if (loading) {
    return (
      <div className="section">
        <div className="container text-center">
          <div className="spinner"></div>
          <h3 style={{ marginTop: '1rem' }}>
            Loading projects...
          </h3>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="section">
        <div className="container">
          <div className="alert alert-error">
            {error}
          </div>
          <h1>
            My Projects
          </h1>
          <p className="text-secondary">
            Here are some projects I've worked on. Each one taught me something different.
          </p>
          <div className="grid grid-3">
            {sampleProjects.map((project) => (
              <div key={project._id} className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ flex: 1 }}>
                  <h3>
                    {project.title}
                  </h3>
                  <p className="text-secondary">
                    {project.description}
                  </p>
                  <div style={{ marginBottom: '1rem' }}>
                    {project.technologies?.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ fontSize: '0.9rem', padding: '8px 16px' }}
                  >
                    📁 View Code
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ fontSize: '0.9rem', padding: '8px 16px' }}
                  >
                    🌐 Live Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <h1>
          My Projects
        </h1>
        <p className="text-secondary mb-6">
          Here are some projects I've worked on. Each one taught me something different.
        </p>

        <div className="grid grid-3">
          {displayProjects.map((project) => (
            <div key={project._id} className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div style={{ flex: 1 }}>
                <h3>
                  {project.title}
                </h3>
                <p className="text-secondary">
                  {project.description}
                </p>
                <div style={{ marginBottom: '1rem' }}>
                  {project.technologies?.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ fontSize: '0.9rem', padding: '8px 16px' }}
                >
                  📁 View Code
                </a>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ fontSize: '0.9rem', padding: '8px 16px' }}
                >
                  🌐 Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center mt-4">
            <p className="text-secondary">
              No projects found. Check back soon for updates!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
