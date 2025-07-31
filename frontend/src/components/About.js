import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaPython, 
  FaJs, 
  FaNodeJs, 
  FaGitAlt,
  FaDatabase,
  FaDocker,
  FaRobot,
  FaChartLine,
  FaBrain,
  FaCode,
  FaReact
} from 'react-icons/fa';
import { 
  SiTypescript, 
  SiMongodb, 
  SiPostgresql, 
  SiSelenium,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiJupyter,
  SiMysql,
  SiExpress,
  SiTailwindcss,
  SiBootstrap,
  SiPhp,
  SiHtml5,
  SiCss3
} from 'react-icons/si';
import './About.css';

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const skillsData = [
    // Linguagens de Programação
    { icon: <FaPython />, name: 'Python', color: '#3776ab', category: 'language' },
    { icon: <FaJs />, name: 'JavaScript', color: '#f7df1e', category: 'language' },
    { icon: <SiTypescript />, name: 'TypeScript', color: '#3178c6', category: 'language' },
    { icon: <SiPhp />, name: 'PHP', color: '#777bb4', category: 'language' },
    
    // Frameworks & Libraries
    { icon: <FaReact />, name: 'React', color: '#61dafb', category: 'framework' },
    { icon: <FaNodeJs />, name: 'Node.js', color: '#339933', category: 'framework' },
    { icon: <SiExpress />, name: 'Express.js', color: '#000000', category: 'framework' },
    
    // Frontend
    { icon: <SiHtml5 />, name: 'HTML5', color: '#e34f26', category: 'frontend' },
    { icon: <SiCss3 />, name: 'CSS3', color: '#1572b6', category: 'frontend' },
    { icon: <SiTailwindcss />, name: 'Tailwind', color: '#06b6d4', category: 'frontend' },
    
    // Data Science & ML
    { icon: <SiPandas />, name: 'Pandas', color: '#150458', category: 'data' },
    { icon: <SiNumpy />, name: 'NumPy', color: '#013243', category: 'data' },
    { icon: <SiScikitlearn />, name: 'Scikit-learn', color: '#f7931e', category: 'data' },
    { icon: <SiJupyter />, name: 'Jupyter', color: '#f37626', category: 'data' },
    
    // Tools & Databases
    { icon: <SiSelenium />, name: 'Selenium', color: '#43b02a', category: 'tool' },
    { icon: <FaDocker />, name: 'Docker', color: '#2496ed', category: 'tool' },
    { icon: <FaGitAlt />, name: 'Git', color: '#f05032', category: 'tool' },
    { icon: <SiMongodb />, name: 'MongoDB', color: '#47a248', category: 'database' },
    { icon: <SiPostgresql />, name: 'PostgreSQL', color: '#336791', category: 'database' },
    { icon: <SiMysql />, name: 'MySQL', color: '#4479a1', category: 'database' }
  ];

  const experiences = [
    {
      year: "2021 - Atual",
      company: "Insyncs",
      role: "Engenheiro de Software",
      type: "Startup",
      description: "Responsável por projetar e desenvolver sistemas automatizados, pipelines de dados e modelos inteligentes que otimizam processos internos e potencializam resultados."
    },
    {
      year: "2021",
      company: "Rootweb",
      role: "Desenvolvedor",
      type: "Startup",
      description: "Participei ativamente da construção de produtos digitais do zero, com forte presença em decisões técnicas e inovação."
    }
  ];

  return (
    <section id="about" className="about-premium" ref={ref}>
      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="about-header"
        >
          <h2 className="about-title">Sobre Mim</h2>
          <div className="about-subtitle">
            <FaRobot className="title-icon" />
            <span>Automation Engineer</span>
          </div>
        </motion.div>

        <div className="about-content-grid">
          <motion.div 
            className="about-text-section"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="about-intro">
              <h3>
                <FaBrain className="section-icon" />
                Engenheiro de Software
              </h3>
              <p>
                Sou <strong>Engenheiro de Software</strong> com mais de <span className="highlight">7 anos de experiência</span> prática 
                em desenvolvimento de soluções inteligentes voltadas para <strong>automação de processos, análise de dados e machine learning</strong>. 
                Atuo principalmente no ecossistema de startups, com entregas ágeis, escaláveis e orientadas à performance.
              </p>
            </div>

            <div className="about-current">
              <h4>
                <FaChartLine className="section-icon" />
                Experiência Atual
              </h4>
              <p>
                Atualmente trabalho na <strong>Insyncs (startup)</strong>, onde sou responsável por projetar e desenvolver 
                sistemas automatizados, pipelines de dados e modelos inteligentes que otimizam processos internos 
                e potencializam resultados. Minha atuação abrange desde a arquitetura da solução até a entrega final, 
                sempre com foco em robustez e eficiência.
              </p>
            </div>

            <div className="about-experience">
              <p>
                Em 2021, integrei o time da <strong>Rootweb</strong>, participando ativamente da construção de produtos digitais 
                do zero, com forte presença em decisões técnicas e inovação.
              </p>
            </div>

            <div className="about-expertise">
              <h4>
                <FaCode className="section-icon" />
                Expertise Técnica
              </h4>
              <p>
                Tenho domínio de tecnologias como <strong>Python, JavaScript, TypeScript, Node.js</strong>, e ferramentas como 
                <strong>Selenium, Pandas, NumPy, Scikit-learn, Docker</strong> e bancos de dados <strong>SQL/NoSQL</strong>. 
                Experiência sólida em web scraping, integração com APIs, automação de tarefas repetitivas e análise preditiva.
              </p>
              <p>
                Sou <strong>autodidata, proativo e orientado a resultados</strong>. Valorizo a inovação e busco sempre 
                entregar soluções que fazem a diferença.
              </p>
            </div>

            {/* Experience Timeline */}
            <div className="experience-timeline">
              <h4>
                <FaDatabase className="section-icon" />
                Trajetória Profissional
              </h4>
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                >
                  <div className="timeline-year">{exp.year}</div>
                  <div className="timeline-content">
                    <h5>{exp.role}</h5>
                    <div className="company-info">
                      <span className="company">{exp.company}</span>
                      <span className="company-type">{exp.type}</span>
                    </div>
                    <p>{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="skills-showcase"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3>
              <FaRobot className="section-icon" />
              Arsenal Tecnológico
            </h3>
            
            <div className="skills-grid-premium">
              {skillsData.map((skill, index) => (
                <motion.div
                  key={index}
                  className={`skill-card ${skill.category}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.6 + index * 0.05,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    boxShadow: `0 10px 25px ${skill.color}20`
                  }}
                >
                  <div 
                    className="skill-icon-premium"
                    style={{ color: skill.color }}
                  >
                    {skill.icon}
                  </div>
                  <span className="skill-name-premium">{skill.name}</span>
                  <div 
                    className="skill-glow"
                    style={{ background: `${skill.color}15` }}
                  ></div>
                </motion.div>
              ))}
            </div>

            <div className="specialties-badge">
              <FaBrain className="badge-icon" />
              <span>Automation | Data Analysis | Machine Learning</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;