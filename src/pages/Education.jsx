import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Tech University",
      period: "2019 - 2023",
      location: "New York, USA",
      description: "Graduated with honors. Coursework included Data Structures, Algorithms, Web Development, and Database Systems."
    },
    {
      degree: "High School Diploma",
      institution: "Global High School",
      period: "2017 - 2019",
      location: "California, USA",
      description: "Focused on Mathematics and Computer Science. Participated in various coding bootcamps and hackathons."
    }
  ];

  return (
    <PageTransition>
      <div className="education-container">
        <h1 className="heading-lg text-center text-gradient">Education</h1>
        
        <div className="timeline">
          {educationData.map((item, index) => (
            <motion.div 
              className="timeline-item"
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 + 0.2 }}
            >
              <div className="timeline-dot">
                <GraduationCap size={24} />
              </div>
              <div className="timeline-content glass-card">
                <h3>{item.degree}</h3>
                <h4 className="text-gradient">{item.institution}</h4>
                <div className="timeline-meta">
                  <span><Calendar size={16} /> {item.period}</span>
                  <span><MapPin size={16} /> {item.location}</span>
                </div>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="bg-glow"></div>
    </PageTransition>
  );
};

export default Education;
