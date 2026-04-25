import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { jobsApi } from '../services/api';
import { Calendar, Briefcase, ArrowRight, AlertCircle, X, Upload, Send, CheckCircle2, Info } from 'lucide-react';
import Skeleton from '../components/UI/Skeleton';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
import { postulerApi } from '../services/api';
import './OffresEmploi.css';

const formatDeadline = (dateStr, language) => {
  if (!dateStr) return language === 'en' ? 'Not defined' : 'Non définie';
  return new Date(dateStr).toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const isExpiringSoon = (dateStr) => {
  if (!dateStr) return false;
  const diff = new Date(dateStr) - new Date();
  return diff > 0 && diff < 7 * 24 * 60 * 60 * 1000; // < 7 jours
};

const OffresEmploi = () => {
  const { language, t } = useLanguage();
  const { data, loading, error } = useFetch(jobsApi);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      variants={containerVariants}
      className="jobs-page"
    >
      <section className="section jobs-header container">
        <motion.h1 variants={itemVariants} className="section-title">{t(translations, 'careers_page_title')}</motion.h1>
        <motion.p variants={itemVariants} className="jobs-intro">
          {t(translations, 'careers_intro')}
        </motion.p>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="jobs-list">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="job-card-skeleton">
                  <Skeleton width="40%" height="2rem" className="mb-1" />
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Skeleton width="100px" height="1rem" />
                    <Skeleton width="150px" height="1rem" />
                  </div>
                  <Skeleton width="90%" height="1rem" style={{ marginTop: '1.5rem' }} />
                </div>
              ))
            ) : data?.offres?.length > 0 ? (
              <div className="jobs-grid">
                {data.offres.map((job) => (
                  <motion.div
                    key={job.id}
                    className="job-card-square"
                    variants={itemVariants}
                    viewport={{ once: true }}
                  >
                    <div className="card-badge">{job.contract_type || 'CDI'}</div>
                    <div className="job-card-content">
                      <h3 className="job-title-square">{language === 'en' ? (job.position_en || job.position_fr) : job.position_fr}</h3>
                      
                      <div className="job-meta-square">
                        <span className={isExpiringSoon(job.deadline) ? 'deadline-urgent' : ''}>
                          <Calendar size={14} />
                          {formatDeadline(job.deadline, language)}
                        </span>
                      </div>

                      <p className="job-excerpt">
                        {(language === 'en' ? (job.description_en || job.description_fr) : job.description_fr)
                          ? (language === 'en' ? (job.description_en || job.description_fr) : job.description_fr).replace(/<[^>]*>/g, '').substring(0, 100) + '...'
                          : ''}
                      </p>
                    </div>

                    <div className="job-card-footer">
                      <Link to={`/offres-d-emploi/${job.id}`} className="btn-more">
                        {t(translations, 'learn_more')} <Info size={16} />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="no-jobs">
                <h3>{t(translations, 'no_offers_msg')}</h3>
                <Link to="/contact" className="btn btn-primary mt-2">{language === 'en' ? 'SPONTANEOUS APPLICATION' : 'CANDIDATURE SPONTANÉE'}</Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default OffresEmploi;
