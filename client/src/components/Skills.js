import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/skills');
        setSkills(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load skills. Please try again later.');
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // Example skills (replace these with your real ones)
  const sampleSkills = [
    { _id: '1', name: 'JavaScript', level: 'Advanced' },
    { _id: '2', name: 'React', level: 'Advanced' },
    { _id: '3', name: 'Node.js', level: 'Intermediate' },
    { _id: '4', name: 'MongoDB', level: 'Intermediate' },
    { _id: '5', name: 'HTML/CSS', level: 'Advanced' },
    { _id: '6', name: 'Python', level: 'Intermediate' },
    { _id: '7', name: 'Git', level: 'Advanced' },
    { _id: '8', name: 'Express.js', level: 'Intermediate' },
  ];

  const displaySkills = skills.length > 0 ? skills : sampleSkills;

  const getLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case 'advanced':
        return '#4caf50';
      case 'intermediate':
        return '#ff9800';
      case 'beginner':
        return '#2196f3';
      default:
        return '#9e9e9e';
    }
  };

  const getProgressValue = (level) => {
    switch (level.toLowerCase()) {
      case 'advanced':
        return 90;
      case 'intermediate':
        return 70;
      case 'beginner':
        return 40;
      default:
        return 50;
    }
  };

  if (loading) {
    return (
      <div className="section">
        <div className="container text-center">
          <div className="spinner"></div>
          <h3 style={{ marginTop: '1rem' }}>
            Loading skills...
          </h3>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <h1>
          My Skills
        </h1>
        <p className="text-secondary mb-6">
          Here's what I know how to use. I'm still learning new things.
        </p>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* Skills Grid */}
        <div className="grid grid-3 mb-6">
          {displaySkills.map((skill) => (
            <div key={skill._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3>
                  {skill.name}
                </h3>
                <span 
                  className="tag"
                  style={{ 
                    backgroundColor: getLevelColor(skill.level),
                    color: 'white',
                    border: 'none'
                  }}
                >
                  {skill.level}
                </span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${getProgressValue(skill.level)}%`,
                    backgroundColor: getLevelColor(skill.level)
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Categories */}
        <div style={{ marginTop: '4rem' }}>
          <h2 className="mb-4">
            Skills by Category
          </h2>
          
          <div className="grid grid-2">
            <div className="card">
              <h3>
                Frontend Development
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Bootstrap'].map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <h3>
                Backend Development
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Node.js', 'Express.js', 'Python', 'MongoDB', 'PostgreSQL', 'REST APIs'].map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <h3>
                Tools & Technologies
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'AWS', 'Heroku'].map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <h3>
                Soft Skills
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Problem Solving', 'Team Collaboration', 'Communication', 'Time Management', 'Agile/Scrum'].map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Learning Section */}
        <div style={{ marginTop: '4rem', padding: '2rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <h2>
            Currently Learning
          </h2>
          <p className="text-secondary">
            I'm always trying to learn new stuff.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {['Next.js', 'GraphQL', 'Machine Learning', 'AWS Lambda', 'Kubernetes'].map((skill) => (
              <span key={skill} className="tag" style={{ backgroundColor: '#1976d2', color: 'white', border: 'none' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
