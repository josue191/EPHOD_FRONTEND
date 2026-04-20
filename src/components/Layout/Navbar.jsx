import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../data/translations';
import './Navbar.css';

const Navbar = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: t(translations, 'nav_home'),     path: '/' },
    { name: t(translations, 'nav_about'),    path: '/qui-sommes-nous' },
    { name: t(translations, 'nav_services'), path: '/nos-services' },
    { name: t(translations, 'nav_projects'), path: '/nos-realisations' },
    { name: t(translations, 'nav_careers'),  path: '/offres-d-emploi' },
    { name: t(translations, 'nav_contact'),  path: '/contact' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.3 } 
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : 'transparent'}`}>
      <div className="container nav-container">
        <NavLink to="/" className="logo-container" onClick={closeMenu}>
          <img src="/logo.png" alt="EPHOD" className="nav-logo" />
        </NavLink>

        <motion.div 
          className={`nav-links ${isOpen ? 'open' : ''}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {navLinks.map((link) => (
            <motion.div key={link.path} variants={linkVariants}>
              <NavLink
                to={link.path}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            </motion.div>
          ))}
          
          <div className="nav-utils" onClick={toggleLanguage} style={{ cursor: 'pointer' }}>
            <Globe size={18} className="util-icon" />
            <span className="lang-toggle">{language.toUpperCase()}</span>
          </div>
        </motion.div>

        <button className="mobile-toggle" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
