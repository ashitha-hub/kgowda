import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A modern, responsive dashboard for managing online store inventory, sales, and user data. Features interactive charts and dark mode.',
      tags: ['React', 'Tailwind CSS', 'Chart.js'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Social Media App',
      description: 'A full-stack social platform allowing users to share posts, like, comment, and connect with others in real-time.',
      tags: ['MERN Stack', 'Socket.io', 'Redux'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Weather Application',
      description: 'A beautiful weather forecasting app that provides real-time data and a 7-day forecast using global weather APIs.',
      tags: ['JavaScript', 'API', 'CSS3'],
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <PageTransition>
      <div className="projects-container">
        <h1 className="heading-lg text-center text-gradient">My Projects</h1>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              className="project-card glass-card"
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <button className="btn-icon"><Github size={20} /></button>
                  <button className="btn-icon"><ExternalLink size={20} /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="bg-glow"></div>
    </PageTransition>
  );
};

export default Projects;
