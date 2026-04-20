import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { jobsApi } from '../services/api';
import { Calendar, Briefcase, ArrowRight, AlertCircle, X, Upload, Send, CheckCircle2 } from 'lucide-react';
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

  // Modal & Form State
  const [selectedJob, setSelectedJob] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    cv: null,
    lettre: null
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const handleApply = (job) => {
    setSelectedJob(job);
    setSubmitStatus(null);
    setFormData({ nom: '', email: '', cv: null, lettre: null });
  };

  const closeModal = () => {
    if (!isSubmitting) setSelectedJob(null);
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const submission = new FormData();
    submission.append('nom', formData.nom);
    submission.append('email', formData.email);
    submission.append('cv', formData.cv);
    if (formData.lettre) submission.append('lettre', formData.lettre);

    try {
      await postulerApi(selectedJob.id, submission);
      setSubmitStatus('success');
      setTimeout(() => setSelectedJob(null), 3000);
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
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
              data.offres.map((job) => (
                <motion.div
                  key={job.id}
                  className="job-card"
                  variants={itemVariants}
                  viewport={{ once: true }}
                >
                  <div className="job-main">
                    <h3 className="job-title">{language === 'en' ? (job.position_en || job.position_fr) : job.position_fr}</h3>

                    <div className="job-meta">
                      <span>
                        <Briefcase size={16} />
                        {job.contract_type || 'CDI'}
                      </span>
                      <span className={isExpiringSoon(job.deadline) ? 'deadline-urgent' : ''}>
                        <Calendar size={16} />
                        {language === 'en' ? 'Deadline' : 'Date limite'} : {formatDeadline(job.deadline, language)}
                        {isExpiringSoon(job.deadline) && (
                          <AlertCircle size={14} style={{ marginLeft: 4, color: '#e74c3c' }} />
                        )}
                      </span>
                    </div>

                    {(language === 'en' ? (job.description_en || job.description_fr) : job.description_fr) && (
                      <p className="job-description">
                        {(language === 'en' ? (job.description_en || job.description_fr) : job.description_fr).replace(/<[^>]*>/g, '').substring(0, 200)}…
                      </p>
                    )}
                  </div>

                  <div className="job-action">
                    <button className="btn-text" onClick={() => handleApply(job)}>
                      {language === 'en' ? 'APPLY NOW' : 'POSTULER MAINTENANT'} <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="no-jobs">
                <h3>{t(translations, 'no_offers_msg')}</h3>
                <Link to="/contact" className="btn btn-primary mt-2">{language === 'en' ? 'SPONTANEOUS APPLICATION' : 'CANDIDATURE SPONTANÉE'}</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── APPLICATION MODAL ────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeModal}><X size={24} /></button>

              <div className="modal-header">
                <h2>{t(translations, 'apply_modal_title')}</h2>
                <h3 className="text-red">{language === 'en' ? (selectedJob.position_en || selectedJob.position_fr) : selectedJob.position_fr}</h3>
              </div>

              {submitStatus === 'success' ? (
                <div className="submit-feedback success">
                  <CheckCircle2 size={48} />
                  <p>{t(translations, 'form_success')}</p>
                </div>
              ) : (
                <form className="apply-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>{t(translations, 'form_name')}</label>
                    <input
                      type="text" name="nom" required
                      value={formData.nom} onChange={handleInputChange}
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="form-group">
                    <label>{t(translations, 'form_email')}</label>
                    <input
                      type="email" name="email" required
                      value={formData.email} onChange={handleInputChange}
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label>{t(translations, 'form_cv')}</label>
                    <div className="file-input-wrapper">
                      <Upload size={18} />
                      <input type="file" name="cv" accept=".pdf,.doc,.docx" required onChange={handleInputChange} />
                      <span>{formData.cv ? formData.cv.name : 'Choisir un fichier...'}</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>{t(translations, 'form_letter')}</label>
                    <div className="file-input-wrapper">
                      <Upload size={18} />
                      <input type="file" name="lettre" accept=".pdf,.doc,.docx" onChange={handleInputChange} />
                      <span>{formData.lettre ? formData.lettre.name : 'Choisir un fichier...'}</span>
                    </div>
                  </div>

                  {submitStatus === 'error' && (
                    <div className="submit-feedback error">
                      <p>{t(translations, 'form_error')}</p>
                    </div>
                  )}

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>{t(translations, 'form_sending')}</>
                      ) : (
                        <>{t(translations, 'form_submit')} <Send size={18} /></>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default OffresEmploi;
