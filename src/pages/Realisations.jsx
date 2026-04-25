import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { completedProjectsApi, ongoingProjectsApi, getStorageUrl } from '../services/api';
import { ProjectSkeleton } from '../components/UI/Skeleton';
import { Download } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
import './Realisations.css';

const getStatusLabel = (t, status) => {
  return status === 'COMPLETED' ? t(translations, 'status_completed') : t(translations, 'status_ongoing');
};

const ProjectCard = ({ project, t, language }) => (
  <motion.div
    className="project-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className="card-image-wrapper">
      {project.image_path ? (
        <img
          src={getStorageUrl(project.image_path)}
          alt={language === 'en' ? (project.title_en || project.title_fr) : project.title_fr}
          className="card-image"
        />
      ) : (
        <div className="card-image-placeholder" />
      )}
      <div className={`card-status ${project.status === 'COMPLETED' ? 'completed' : 'ongoing'}`}>
        {getStatusLabel(t, project.status)}
      </div>
    </div>
    <div className="card-content">
      <h3 className="card-title">{language === 'en' ? (project.title_en || project.title_fr) : project.title_fr}</h3>
      {project.client_name && (
        <p className="card-client">{t(translations, 'label_client')} : {project.client_name}</p>
      )}
      <p className="card-description">
        {(language === 'en' ? (project.description_en || project.description_fr) : project.description_fr)
          ? (language === 'en' ? (project.description_en || project.description_fr) : project.description_fr).replace(/<[^>]*>/g, '').substring(0, 130) + '…'
          : ''}
      </p>
      <div className="card-actions">
        {project.pdf_path && (
          <a
            href={getStorageUrl(project.pdf_path)}
            target="_blank"
            rel="noreferrer"
            className="btn-download"
          >
            <Download size={18} />
            {t(translations, 'download_report')}
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const Realisations = ({ initialTab = 'COMPLETED' }) => {
  const { language, t } = useLanguage();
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
        setError(t(translations, 'error_load_projects'));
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
        <motion.h1 variants={itemVariants} className="section-title">{t(translations, 'realisations_page_title')}</motion.h1>
        <motion.p variants={itemVariants} className="realisations-intro">
          {t(translations, 'realisations_intro')}
        </motion.p>
      </section>

      {/* ── TABS & LISTING ────────────────────────────────────────────── */}
      <div className="tab-container container">
        <motion.h2 className="realisations-subtitle no-margin" variants={itemVariants}>
          {t(translations, 'realisations_library_title')}
        </motion.h2>
        <div className="tabs">
          <button
            id="tab-completed"
            className={`tab-btn ${activeTab === 'COMPLETED' ? 'active' : ''}`}
            onClick={() => setActiveTab('COMPLETED')}
          >
            {t(translations, 'tab_completed')}
          </button>
          <button
            id="tab-ongoing"
            className={`tab-btn ${activeTab === 'ONGOING' ? 'active' : ''}`}
            onClick={() => setActiveTab('ONGOING')}
          >
            {t(translations, 'tab_ongoing')}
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
                    <ProjectCard key={project.id} project={project} t={t} language={language} />
                  ))
                ) : (
                  <div className="empty-state">
                    <p className="no-projects">{t(translations, 'no_projects_msg')}</p>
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
