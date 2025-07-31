import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaExternalLinkAlt, FaGithub, FaShoppingCart, FaTasks, FaChartLine, FaRobot } from 'react-icons/fa';
import axios from 'axios';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('/api/projects');
        setProjects(response.data);
      } catch (error) {
        console.error('Erro ao carregar projetos:', error);
        setProjects(getDefaultProjects());
      }
    };

    fetchProjects();
  }, []);

  const getDefaultProjects = () => [
    {
      id: 1,
      title: 'InSyncs Platform',
      description: 'Plataforma completa de automação e sincronização de dados desenvolvida para a startup InSyncs, com pipelines inteligentes e processamento em tempo real.',
      icon: <FaRobot />,
      image: '/project3.png',
      technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
      demoUrl: 'https://insyncs.com',
      githubUrl: 'https://github.com/rod737/insyncs-platform'
    },
    {
      id: 2,
      title: 'Terapia Rogéria Moraes Dutra',
      description: 'Website profissional para consultório de terapia, com sistema de agendamento online, gestão de pacientes e interface responsiva.',
      icon: <FaChartLine />,
      image: '/project4.png',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      demoUrl: 'https://terapiarogeria.com.br',
      githubUrl: 'https://github.com/rod737/terapia-rogeria'
    },
    {
      id: 3,
      title: 'Smart Analytics Dashboard',
      description: 'Dashboard inteligente com análise em tempo real, métricas automatizadas e insights preditivos para tomada de decisão empresarial.',
      icon: <FaChartLine />,
      image: '/project6.png',
      technologies: ['React', 'Python', 'TensorFlow', 'PostgreSQL'],
      demoUrl: '#',
      githubUrl: 'https://github.com/rod737/smart-analytics-dashboard'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Meus Projetos
        </motion.h2>
        
        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className="project-card"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div className="project-image">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="project-img"
                  />
                ) : (
                  <div className="project-icon">
                    {project.icon}
                  </div>
                )}
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.demoUrl} 
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaExternalLinkAlt />
                      <span>Demo</span>
                    </a>
                    <a 
                      href={project.githubUrl} 
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub />
                      <span>Código</span>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p>Interessado em ver mais projetos?</p>
          <a 
            href="https://github.com/rod737" 
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
            Ver no GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;