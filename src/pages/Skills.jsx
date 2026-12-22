import React from 'react';
import SkillBadge from '../components/SkillBadge';
import { FaPython, FaJava, FaHtml5, FaDatabase, FaChartBar, FaChartPie, FaGithub, FaLaptopCode } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Skills.css';

function Skills() {
  const technicalSkills = [
    { name: 'SQL', icon: <FaDatabase color="#4479A1" />, detail: 'MySQL and SQLite: joins, CTEs, window functions' },
    { name: 'Power BI', icon: <FaChartPie color="#F2C811" />, detail: 'DAX measures, star schema, Power Query, slicers' },
    { name: 'Excel', icon: <FaChartBar color="#217346" />, detail: 'PivotTables, SUMIFS, INDEX/MATCH, Power Query' },
    { name: 'Python', icon: <FaPython color="#3776AB" />, detail: 'Pandas, NumPy, Matplotlib, Seaborn, scikit-learn' },
  ];

  const otherSkills = [
    { name: 'Java', icon: <FaJava color="#ed8b00" />, detail: 'Coursework' },
    { name: 'Django', icon: <FaLaptopCode color="#44b78b" />, detail: 'Coursework' },
    { name: 'HTML, CSS, JavaScript', icon: <FaHtml5 color="#E34F26" />, detail: 'Team and personal web projects' },
    { name: 'Git, Jira, MS Project', icon: <FaGithub />, detail: 'Version control and project planning' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, scale: 1, y: 0, 
      transition: { type: 'spring', stiffness: 100, damping: 12 } 
    }
  };

  return (
    <div className="page-wrapper container section-padding">
        <h2 className="section-title gradient-text">My Skills</h2>
        <p className="section-subtitle">
          The tools I use for analysis, and what I have used them for.
        </p>

        <div className="skills-grid-wrapper">
          <div className="skills-section">
            <h3 className="skills-category-title">Analysis Tools</h3>
            <motion.div className="skills-grid" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {technicalSkills.map(skill => (
                <motion.div key={skill.name} variants={itemVariants}>
                  <SkillBadge {...skill} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="skills-section">
            <h3 className="skills-category-title">Also Used</h3>
            <motion.div className="skills-grid" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {otherSkills.map(skill => (
                <motion.div key={skill.name} variants={itemVariants}>
                  <SkillBadge {...skill} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
    </div>
  );
}

export default Skills;
