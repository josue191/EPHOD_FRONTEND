import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { completedProjectsApi, ongoingProjectsApi, getStorageUrl } from '../services/api';
import { ProjectSkeleton } from '../components/UI/Skeleton';
import EPHOD_INFO from '../data/ephod';
import './Realisations.css';

const statusLabel = {
  COMPLETED: 'Terminé',
  IN_PROGRESS: 'En cours',
};

const ProjectCard = ({ project }) => (
  <motion.div
    className="project-card"
    whileHover={{ y: -6 }}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className="card-image-wrapper">
      {project.image_path ? (
        <img
          src={getStorageUrl(project.image_path)}
          alt={project.title_fr}
          className="card-image"
        />
      ) : (
        <div className="card-image-placeholder" />
      )}
      <div className={`card-status ${project.status === 'COMPLETED' ? 'completed' : 'ongoing'}`}>
        {statusLabel[project.status] || project.status}
      </div>
    </div>
    <div className="card-content">
      <h3 className="card-title">{project.title_fr}</h3>
      {project.client_name && (
        <p className="card-client">Client : {project.client_name}</p>
      )}
      <p className="card-description">
        {project.description_fr
          ? project.description_fr.replace(/<[^>]*>/g, '').substring(0, 130) + '…'
          : ''}
      </p>
      <div className="card-actions">
        {project.pdf_path && (
          <a
            href={getStorageUrl(project.pdf_path)}
            target="_blank"
            rel="noreferrer"
            className="card-link pdf-link"
          >
            Télécharger le rapport ↗
          </a>
        )}
        <span className="card-link">En savoir plus +</span>
      </div>
    </div>
  </motion.div>
);

const Realisations = ({ initialTab = 'COMPLETED' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [projects, setProjects]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  useEffect(() => { setActiveTab(initialTab); }, [initialTab]);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = activeTab === 'COMPLETED'
          ? await completedProjectsApi()
          : await ongoingProjectsApi();
        setProjects(response.data.realisations || []);
      } catch (err) {
        setError('Impossible de charger les projets.');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [activeTab]);

  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      variants={containerVariants}
      className="realisations-page"
    >
      <section className="section realisations-header container">
        <motion.h1 variants={itemVariants} className="section-title">NOS RÉALISATIONS</motion.h1>
        <motion.p variants={itemVariants} className="realisations-intro">
          Une expertise reconnue au service du développement durable et de l'action humanitaire.
        </motion.p>
      </section>

      {/* ── PROJETS PHARES (Featured) ─────────────────────────────────── */}
      <section className="section featured-projects-section">
        <div className="container">
          <motion.h2 className="realisations-subtitle" variants={itemVariants}>
            NOS PROJETS PHARES
          </motion.h2>
          <div className="featured-grid">
            {EPHOD_INFO.featured_projects.map((fp, i) => (
              <motion.div 
                key={i} 
                className="featured-card"
                variants={itemVariants}
                viewport={{ once: true }}
                whileHover={{ scale: 1.01 }}
              >
                <div className="featured-card-content">
                  <div className="featured-badge">Projet Clé</div>
                  <h3 className="featured-title">{fp.title}</h3>
                  <p className="featured-client">Mandataire : {fp.client}</p>
                  <p className="featured-desc">{fp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TABS & LISTING ────────────────────────────────────────────── */}
      <div className="tab-container container">
        <motion.h2 className="realisations-subtitle no-margin" variants={itemVariants}>
          BIBLIOTHÈQUE DE PROJETS
        </motion.h2>
        <div className="tabs">
          <button
            id="tab-completed"
            className={`tab-btn ${activeTab === 'COMPLETED' ? 'active' : ''}`}
            onClick={() => setActiveTab('COMPLETED')}
          >
            TERMINÉES
          </button>
          <button
            id="tab-ongoing"
            className={`tab-btn ${activeTab === 'ONGOING' ? 'active' : ''}`}
            onClick={() => setActiveTab('ONGOING')}
          >
            EN COURS
          </button>
        </div>
      </div>

      <section className="section bg-light">
        <div className="container">
          {loading ? (
            <div className="projects-grid">
              {[...Array(3)].map((_, i) => <ProjectSkeleton key={i} />)}
            </div>
          ) : error ? (
            <p style={{ textAlign: 'center', color: '#c0392b' }}>{error}</p>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="projects-grid"
              >
                {projects.length > 0 ? (
                  projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))
                ) : (
                  <div className="empty-state">
                    <p className="no-projects">Consultez nos projets phares ci-dessus ou revenez bientôt pour plus de détails.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Realisations;
