import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      closeMenu();
    }
  };

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Rodrigo Silva</h2>
        </div>
        
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <button 
              onClick={() => scrollToSection('home')} 
              className="nav-link"
            >
              Início
            </button>
          </li>
          <li className="nav-item">
            <button 
              onClick={() => scrollToSection('about')} 
              className="nav-link"
            >
              Sobre
            </button>
          </li>
          <li className="nav-item">
            <button 
              onClick={() => scrollToSection('projects')} 
              className="nav-link"
            >
              Projetos
            </button>
          </li>
          <li className="nav-item">
            <button 
              onClick={() => scrollToSection('contact')} 
              className="nav-link"
            >
              Contato
            </button>
          </li>
        </ul>
        
        <div 
          className={`nav-toggle ${isOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;