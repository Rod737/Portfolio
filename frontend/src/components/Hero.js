import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaChartLine, FaBrain, FaCog, FaCode, FaDatabase } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const specialties = [
    { icon: <FaRobot />, text: "Automation" },
    { icon: <FaChartLine />, text: "Data Analysis" },
    { icon: <FaBrain />, text: "Machine Learning" },
    { icon: <FaCog />, text: "Process Optimization" }
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="floating-elements">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`floating-element floating-element-${i % 3}`}></div>
          ))}
        </div>
      </div>
      
      <div className="hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span>✨ 7+ Anos de Experiência</span>
          </motion.div>
          
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="hero-greeting">Olá, eu sou</span>
            <span className="hero-name">Rodrigo Silva</span>
            <span className="hero-role">Automation Engineer</span>
          </motion.h1>
          
          <motion.div 
            className="hero-specialties"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {specialties.map((specialty, index) => (
              <motion.div
                key={index}
                className="specialty-item"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <div className="specialty-icon">{specialty.icon}</div>
                <span>{specialty.text}</span>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Especialista em automação de processos, análise de dados e machine learning, 
            criando soluções inteligentes que otimizam performance e potencializam resultados.
          </motion.p>
          
          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button 
              onClick={() => scrollToSection('projects')} 
              className="btn btn-primary"
            >
              <FaCog className="btn-icon" />
              Ver Projetos
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="btn btn-secondary"
            >
              Entre em Contato
            </button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="visual-container">
            <div className="visual-glow"></div>
            <div className="automation-icon">
              <FaRobot />
            </div>
            <div className="tech-orbits">
              <div className="orbit orbit-1">
                <div className="orbit-item"><FaRobot /></div>
              </div>
              <div className="orbit orbit-2">
                <div className="orbit-item"><FaBrain /></div>
              </div>
              <div className="orbit orbit-3">
                <div className="orbit-item"><FaChartLine /></div>
              </div>
              <div className="orbit orbit-4">
                <div className="orbit-item"><FaCog /></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;