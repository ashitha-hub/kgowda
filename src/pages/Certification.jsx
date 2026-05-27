import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import './Certification.css';

const Certification = () => {
  const certifications = [
    {
      title: "Advanced React Patterns",
      issuer: "Frontend Masters",
      date: "August 2023",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "#"
    },
    {
      title: "Full Stack Web Development",
      issuer: "Coursera",
      date: "May 2022",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "#"
    },
    {
      title: "UI/UX Design Fundamentals",
      issuer: "Google",
      date: "January 2022",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "#"
    }
  ];

  return (
    <PageTransition>
      <div className="certification-container">
        <h1 className="heading-lg text-center text-gradient">Certifications</h1>
        
        <div className="certification-grid">
          {certifications.map((cert, index) => (
            <motion.div 
              className="cert-card glass-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 + 0.2 }}
            >
              <div className="cert-image">
                <img src={cert.image} alt={cert.title} />
                <div className="cert-overlay">
                  <a href={cert.link} className="btn-icon view-btn">
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
              <div className="cert-info">
                <div className="cert-header">
                  <Award className="cert-icon" size={24} />
                  <h3>{cert.title}</h3>
                </div>
                <p className="cert-issuer text-gradient">{cert.issuer}</p>
                <p className="cert-date">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="upcoming-certs glass-card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3>More certifications coming soon!</h3>
          <p>I am continuously learning and will add more certificates here later.</p>
        </motion.div>
      </div>
      <div className="bg-glow"></div>
    </PageTransition>
  );
};

export default Certification;
