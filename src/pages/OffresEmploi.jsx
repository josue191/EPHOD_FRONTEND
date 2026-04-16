import React from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { jobsApi } from '../services/api';
import { Calendar, Briefcase, ArrowRight, AlertCircle } from 'lucide-react';
import Skeleton from '../components/UI/Skeleton';
import './OffresEmploi.css';

const formatDeadline = (dateStr) => {
  if (!dateStr) return 'Non définie';
  return new Date(dateStr).toLocaleDateString('fr-FR', {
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
  const { data, loading, error } = useFetch(jobsApi);

  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden:  { opacity: 0, y: 20 },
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
        <motion.h1 variants={itemVariants} className="section-title">REJOIGNEZ-NOUS</motion.h1>
        <motion.p variants={itemVariants} className="jobs-intro">
          Nous recherchons des talents passionnés par le conseil et le développement.
        </motion.p>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="jobs-list">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="job-card-skeleton" style={{ padding: '2rem', background: 'white', borderRadius: '4px', marginBottom: '1.5rem' }}>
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
                  whileHover={{ x: 8 }}
                >
                  <div className="job-main">
                    <h3 className="job-title">{job.position_fr}</h3>

                    <div className="job-meta">
                      <span>
                        <Briefcase size={16} />
                        {job.contract_type || 'CDI'}
                      </span>
                      <span className={isExpiringSoon(job.deadline) ? 'deadline-urgent' : ''}>
                        <Calendar size={16} />
                        Date limite : {formatDeadline(job.deadline)}
                        {isExpiringSoon(job.deadline) && (
                          <AlertCircle size={14} style={{ marginLeft: 4, color: '#e74c3c' }} />
                        )}
                      </span>
                    </div>

                    {job.description_fr && (
                      <p className="job-description">
                        {job.description_fr.replace(/<[^>]*>/g, '').substring(0, 200)}…
                      </p>
                    )}
                  </div>

                  <div className="job-action">
                    <button className="btn-text">
                      VOIR L'OFFRE <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="no-jobs">
                <h3>Aucune offre en cours</h3>
                <p>N'hésitez pas à nous envoyer une candidature spontanée.</p>
                <a href="/contact" className="btn btn-primary mt-2">CANDIDATURE SPONTANÉE</a>
              </div>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default OffresEmploi;
