import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Layout, Server } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import './About.css';

const About = () => {
  const skills = [
    { name: 'Frontend Development', icon: <Layout />, desc: 'HTML, CSS, React, JS' },
    { name: 'UI/UX Design', icon: <Palette />, desc: 'Figma, Adobe XD' },
    { name: 'Backend Basics', icon: <Server />, desc: 'Node.js, Express' },
    { name: 'Clean Code', icon: <Code />, desc: 'Modern patterns & practices' }
  ];

  return (
    <PageTransition>
      <div className="about-container">
        <h1 className="heading-lg text-center text-gradient">About Me</h1>
        
        <div className="about-content glass-card">
          <div className="about-text">
            <p>
              Hi! I'm Keerthana C, a creative and detail-oriented developer with a strong passion for building visually stunning and highly functional web applications. 
            </p>
            <p>
              My journey in web development started with a curiosity for how things work on the internet, which quickly turned into a dedicated career path. I specialize in front-end technologies, focusing on creating seamless user experiences using modern frameworks like React.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new design trends, working on personal projects, and continuously expanding my skill set to stay at the forefront of the ever-evolving tech landscape.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div 
                className="skill-card" 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                whileHover={{ y: -5, borderColor: 'var(--color-yellow)' }}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.name}</h3>
                <p>{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-glow"></div>
    </PageTransition>
  );
};

export default About;
