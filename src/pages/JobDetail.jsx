import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Upload, Send, CheckCircle2, ChevronLeft, MapPin, Briefcase, Clock } from 'lucide-react';
import { jobDetailApi, postulerApi } from '../services/api';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
import Skeleton from '../components/UI/Skeleton';
import './JobDetail.css';

const JobDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    cv: null,
    lettre: null
  });

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const response = await jobDetailApi(id);
        setJob(response.data.offre);
      } catch (err) {
        setError(t(translations, 'error_loading'));
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, t]);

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
      await postulerApi(id, submission);
      setSubmitStatus('success');
      setFormData({ nom: '', email: '', cv: null, lettre: null });
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDeadline = (dateStr) => {
    if (!dateStr) return language === 'en' ? 'Not defined' : 'Non définie';
    return new Date(dateStr).toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="job-detail-page container section">
        <Skeleton width="200px" height="2rem" className="mb-2" />
        <div className="job-detail-layout">
          <div className="job-info-skeleton">
            <Skeleton width="60%" height="3rem" className="mb-2" />
            <Skeleton width="100%" height="20rem" />
          </div>
          <div className="job-form-skeleton">
            <Skeleton width="100%" height="30rem" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="job-detail-error container section">
        <p>{error || 'Job not found'}</p>
        <Link to="/offres-d-emploi" className="btn btn-primary mt-2">
          <ChevronLeft size={18} /> {language === 'en' ? 'Back to listings' : 'Retour aux offres'}
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="job-detail-page"
    >
      <div className="job-detail-banner">
        <div className="container">
          <Link to="/offres-d-emploi" className="back-link">
            <ChevronLeft size={20} /> {language === 'en' ? 'Back to all jobs' : 'Toutes les offres'}
          </Link>
          <div className="banner-content">
            <h1 className="job-title-main">{language === 'en' ? (job.position_en || job.position_fr) : job.position_fr}</h1>
            <div className="job-meta-banner">
              <span><Briefcase size={18} /> {job.contract_type || 'CDI'}</span>
              <span><Clock size={18} /> {language === 'en' ? 'Deadline: ' : 'Clôture : '} {formatDeadline(job.deadline)}</span>
              {job.location && <span><MapPin size={18} /> {job.location}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="job-detail-layout">
          {/* ── LEFT: DESCRIPTION ────────────────────────────────────── */}
          <div className="job-description-side">
            <div className="description-card">
              <h2 className="detail-subtitle">{language === 'en' ? 'Job Description' : 'Description du poste'}</h2>
              <div 
                className="rich-text-content"
                dangerouslySetInnerHTML={{ 
                  __html: language === 'en' ? (job.description_en || job.description_fr) : job.description_fr 
                }} 
              />
            </div>
          </div>

          {/* ── RIGHT: FORM ──────────────────────────────────────────── */}
          <div className="job-form-side">
            <div className="apply-card">
              <h2 className="detail-subtitle">{t(translations, 'apply_now')}</h2>
              
              {submitStatus === 'success' ? (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="submit-feedback success"
                >
                  <CheckCircle2 size={48} />
                  <p>{t(translations, 'form_success')}</p>
                </motion.div>
              ) : (
                <form className="apply-form-page" onSubmit={handleSubmit}>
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
                    <div className="file-input-wrapper-page">
                      <Upload size={18} />
                      <input type="file" name="cv" accept=".pdf,.doc,.docx" required onChange={handleInputChange} />
                      <span>{formData.cv ? formData.cv.name : (language === 'en' ? 'Choose PDF file...' : 'Choisir un fichier PDF...')}</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>{t(translations, 'form_letter')}</label>
                    <div className="file-input-wrapper-page">
                      <Upload size={18} />
                      <input type="file" name="lettre" accept=".pdf,.doc,.docx" onChange={handleInputChange} />
                      <span>{formData.lettre ? formData.lettre.name : (language === 'en' ? 'Choose cover letter...' : 'Choisir une lettre...')}</span>
                    </div>
                  </div>

                  {submitStatus === 'error' && (
                    <div className="submit-feedback error">
                      <p>{t(translations, 'form_error')}</p>
                    </div>
                  )}

                  <div className="form-actions-page">
                    <button type="submit" className="btn btn-primary btn-full-page" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>{t(translations, 'form_sending')}</>
                      ) : (
                        <>{t(translations, 'form_submit')} <Send size={18} /></>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default JobDetail;
