import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaSeedling, FaCodeBranch } from 'react-icons/fa';
import './About.css';

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="page-wrapper container section-padding about-page">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle">
            Who I am and the work I am looking for.
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div 
            className="about-text glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Hi, I’m Gnaneswar Raju</h3>
            <p>
              I like the part of analysis where a messy table turns into a decision: where the money comes from, what changed, and what someone should do about it.
            </p>
            <p>
              My main project analyses 1.07 million transactions from a UK online retailer. I cleaned the data in Python, answered 13 business questions in SQL, and reported the results in Excel and Power BI.
            </p>
            <p>
              I am studying for a B.Tech in Computer Science and Engineering and graduate in 2027. I am looking for roles in data, business, BI, MIS, reporting or operations analysis, and I am open to relocating within India.
            </p>
          </motion.div>

          <motion.div 
            className="about-highlights"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="highlight-card glass-card" variants={itemVariants}>
              <FaGraduationCap className="highlight-icon" />
              <h4>Education</h4>
              <p>Lovely Professional University</p>
              <span>B.Tech CSE (2023–2027)</span>
            </motion.div>
            
            <motion.div className="highlight-card glass-card" variants={itemVariants}>
              <FaCodeBranch className="highlight-icon" />
              <h4>Focus Area</h4>
              <p>Data analysis</p>
              <span>Retail, sales and customer data</span>
            </motion.div>

            <motion.div className="highlight-card glass-card" variants={itemVariants}>
              <FaSeedling className="highlight-icon" />
              <h4>Looking for</h4>
              <p>Analyst roles in India</p>
              <span>Internships and full-time, 2027</span>
            </motion.div>
          </motion.div>
        </div>
    </div>
  );
}

export default About;
