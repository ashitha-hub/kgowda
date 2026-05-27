import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import './Home.css';

const Home = () => {
  return (
    <PageTransition>
      <div className="home-container">
        <div className="home-content glass-card">
          <motion.div 
            className="home-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="text-gradient">Hello, I'm</h2>
            <h1 className="heading-xl">Keerthana C</h1>
            <p className="home-subtitle">
              Passionate Web Developer & Designer creating beautiful, dynamic, and professional web experiences.
            </p>
            
            <div className="home-actions">
              <Link to="/projects" className="btn btn-primary">
                View My Work <ChevronRight size={20} />
              </Link>
              <a href="/resume.docx" download="Keerthana_C_Resume.docx" className="btn btn-outline">
                Download Resume <Download size={20} />
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            className="home-image-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5, type: 'spring' }}
          >
            <div className="image-wrapper">
              <img src="/photo.jpeg" alt="Keerthana C" className="home-image" />
              <div className="image-glow"></div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="bg-glow"></div>
    </PageTransition>
  );
};

export default Home;
