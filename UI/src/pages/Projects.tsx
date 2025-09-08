import React from 'react';
import '../styles/Projects.scss';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Modern Dormer Loft',
      description: 'A spacious dormer loft conversion with en-suite bathroom',
      location: 'Brighton, Sussex',
      imageUrl: '/project-1.jpg',
    },
    {
      title: 'Hip to Gable Conversion',
      description: 'Full width dormer with two bedrooms and bathroom',
      location: 'Guildford, Surrey',
      imageUrl: '/project-2.jpg',
    },
    {
      title: 'Velux Conversion',
      description: 'Bright and airy loft room with skylights',
      location: 'Tunbridge Wells, Kent',
      imageUrl: '/project-3.jpg',
    },
  ];

  return (
    <div className="projects">
      <h1>Our Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <img src={project.imageUrl} alt={project.title} />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-location">{project.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
