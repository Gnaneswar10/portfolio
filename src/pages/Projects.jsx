import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'framer-motion';
import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'Retail Business Intelligence and Sales Analytics',
      featured: true,
      image: '/retail-dashboard.jpg',
      imageAlt: 'Power BI overview page showing net sales, orders, customers and return rate for the retail project',
      problemStatement: 'An online giftware retailer selling to 43 countries needs to know where revenue comes from, which customers and products matter most, and where value leaks out. I analysed 1.07 million transactions from a public dataset (UCI Online Retail II, 2009–2011).',
      insights: [
        'September to November brings in 37.5% of annual net sales.',
        'The top 10% of registered customers generate 63% of registered-customer sales.',
        'Orders above £1,000 are 9% of orders but 44% of sales.',
        '22% of products make 80% of sales.',
        'Limit: the data has no costs, so it measures sales, not profit.'
      ],
      tools: ['SQL', 'Python', 'Excel', 'Power Query', 'Power BI', 'DAX'],
      githubLink: 'https://github.com/Gnaneswar10/RETAIL-BUSINESS-INTELLIGENCE-AND-SALES-ANALYTICS',
      liveLink: '/retail-analysis.html',
      liveLabel: 'Read the case study'
    },
    {
      title: 'Global Electronics Retail Analytics',
      problemStatement: 'Which products, brands and countries drive revenue for a global electronics retailer? An interactive Power BI report with executive, product and customer pages.',
      insights: [
        'Computers are the largest category, at about 35% of revenue.',
        'Customers in the United States bring in about 54% of revenue.',
        'DAX measures cover sales, cost, profit, margin and revenue per customer.'
      ],
      tools: ['Power BI', 'Power Query', 'DAX'],
      githubLink: 'https://github.com/Gnaneswar10/PowerBI_Report_Retail_Analytics'
    },
    {
      title: 'Diabetes Prediction',
      problemStatement: 'Can basic health measurements flag diabetes risk? I explored a 97,297-row health and lifestyle dataset and compared five classification models.',
      insights: [
        'Near-perfect scores with all columns came from fields closely tied to the diagnosis, so they are not a realistic result.',
        'A Random Forest on age, BMI, fasting glucose and blood pressure reached 70% accuracy.',
        'This is a learning project, not a medical tool.'
      ],
      tools: ['Python', 'Pandas', 'Scikit-learn', 'Seaborn'],
      githubLink: 'https://github.com/Gnaneswar10/Predictive_Analytics_Diabetes'
    },
    {
      title: 'Intelligent CPU Scheduler (team project)',
      problemStatement: 'CPU scheduling algorithms are hard to picture from theory alone. Our team built a web simulator that shows them step by step.',
      insights: [
        'Covers FCFS, SJF, SRTF, Round Robin and Priority scheduling.',
        'Shows Gantt charts, the ready queue, and waiting and turnaround times.'
      ],
      tools: ['JavaScript', 'HTML', 'CSS'],
      githubLink: 'https://github.com/Gnaneswar10/Intelligent_CPU_scheduler',
      liveLink: 'https://intelligent-cpu-scheduler-theta.vercel.app'
    }
  ];

  return (
    <div className="page-wrapper container section-padding">
        <h2 className="section-title gradient-text">Featured Projects</h2>
        <p className="section-subtitle">
          Each project states the question, what I found, and the limits of the data.
        </p>

        <motion.div 
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className={project.featured ? 'project-featured' : undefined}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 12 } }
              }}
            >
              <ProjectCard {...project} index={index} />
            </motion.div>
          ))}
        </motion.div>
    </div>
  );
}

export default Projects;
