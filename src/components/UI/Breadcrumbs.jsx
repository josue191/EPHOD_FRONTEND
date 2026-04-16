import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import './Breadcrumbs.css';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (location.pathname === '/' || pathnames.length === 0) return null;

  const routeNameMap = {
    'qui-sommes-nous': 'À Propos',
    'nos-services': 'Services',
    'nos-realisations': 'Réalisations',
    'en-cours-de-realisation': 'Projets en cours',
    'offres-d-emploi': 'Recrutement',
    'contact': 'Contact'
  };

  return (
    <motion.nav 
      className="breadcrumbs-container container"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    >
      <ol className="breadcrumbs-list">
        <li>
          <Link to="/" className="breadcrumb-link home-icon">
            <Home size={14} />
            <span>Accueil</span>
          </Link>
        </li>
        
        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const label = routeNameMap[value] || value.charAt(0).toUpperCase() + value.slice(1);

          return (
            <li key={to}>
              <ChevronRight size={14} className="breadcrumb-separator" />
              {last ? (
                <span className="breadcrumb-current">{label}</span>
              ) : (
                <Link to={to} className="breadcrumb-link">{label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </motion.nav>
  );
};

export default Breadcrumbs;
