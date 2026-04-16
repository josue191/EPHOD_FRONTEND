import React from 'react';
import { motion } from 'framer-motion';
import { getStorageUrl } from '../../services/api';
import './Card.css';

const ProjectCard = ({ project }) => {
  return (
    <motion.div 
      className="project-card-premium"
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="card-image-wrapper">
        <img 
          src={getStorageUrl(project.image_path)} 
          alt={project.title_fr} 
          className="card-image"
        />
        <div className="card-overlay" />
        <div className={`card-status ${project.status === 'COMPLETED' ? 'completed' : 'ongoing'}`}>
          {project.status === 'COMPLETED' ? 'Terminé' : 'En cours'}
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{project.title_fr}</h3>
        <p className="card-description">
          {project.description_fr ? `${project.description_fr.substring(0, 110)}...` : ''}
        </p>
        <div className="card-footer">
          <span className="card-link">Consulter le dossier</span>
          <div className="card-arrow">→</div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
