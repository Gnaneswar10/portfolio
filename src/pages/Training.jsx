import React from 'react';
import { FaLaptopCode, FaCheckCircle, FaCloud } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Training.css';

function Training() {
  const experiences = [
    {
      title: 'Java Maestro: GUI Application Training',
      organization: 'Lovely Professional University',
      status: 'Jun – Jul 2025',
      icon: <FaLaptopCode />,
      details: [
        "Built a time-tracking and daily activity system with Bootstrap, PHP and MySQL",
        "Added scheduling, reminders and task editing"
      ],
      tools: ['PHP', 'MySQL', 'Bootstrap']
    },
    {
      title: 'Introduction to Cloud Infrastructure',
      organization: 'Microsoft Learn',
      status: 'Completed',
      icon: <FaCloud />,
      details: [
        "Completed one introductory module on Azure architecture and services"
      ],
      tools: ['Azure basics']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="page-wrapper container section-padding">
        <h2 className="section-title gradient-text">Training</h2>
        <p className="section-subtitle">
          Structured training outside regular coursework.
        </p>

        <motion.div 
          className="timeline-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} className="timeline-item glass-card" variants={itemVariants}>
              <div className="timeline-icon">
                {exp.icon}
              </div>
              <div className="timeline-content">
                <h3 className="timeline-title">{exp.title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <span style={{ color: 'var(--text-color)', fontWeight: '500' }}>{exp.organization}</span>
                  <span className="timeline-duration">{exp.status}</span>
                </div>
                
                <ul className="timeline-details">
                  {exp.details.map((detail, idx) => (
                    <li key={idx}>
                      <FaCheckCircle className="check-icon" /> {detail}
                    </li>
                  ))}
                </ul>
                
                <div className="timeline-tools">
                  {exp.tools.map((tool, idx) => (
                    <span key={idx} className="tool-badge">{tool}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
    </div>
  );
}

export default Training;
