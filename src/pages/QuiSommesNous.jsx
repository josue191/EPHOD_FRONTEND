import React from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { useSettings } from '../contexts/SettingsContext';
import { teamApi, getStorageUrl } from '../services/api';
import EPHOD_INFO from '../data/ephod';
import { User, CheckCircle, Shield, Target, Briefcase, Building2, Globe2, MapPin, Truck, Laptop, Smartphone, Radio, Navigation, Star, Scale, Zap, Fingerprint } from 'lucide-react';
import Skeleton from '../components/UI/Skeleton';
import './QuiSommesNous.css';

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const QuiSommesNous = () => {
  const { data, loading } = useFetch(teamApi);
  const { settings, loadingSettings } = useSettings();

  // Données dynamiques depuis le backend (avec fallbacks)
  const description = settings.about_description || EPHOD_INFO.description;
  const mission     = settings.about_mission || EPHOD_INFO.mission;
  const fullContent = `${description} ${mission}`;
  


  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="about-page-modern"
    >
      {/* ── CINEMATIC HERO ────────────────────────────────────────────────── */}
      <section className="about-hero">
        <div className="container overflow-hidden">
          <motion.div variants={itemVariants} className="about-hero-content">
            <h1 className="h1-display">ARCHITECTES DE LA <br/><span className="text-outline">REDEVABILITÉ</span></h1>
          </motion.div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="mouse-wheel"></div>
        </div>
      </section>

      {/* ── CORE IDENTITY (MISSION & VISION) ─────────────────────────────── */}
      <section className="section bg-white border-y border-gray-100">
        <div className="container grid-two-cols">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="identity-block pr-8 border-r border-gray-50"
          >
            <div className="icon-badge">
              <Target size={20} />
            </div>
            <h2 className="h2-subtitle">NOTRE MISSION</h2>
            <p className="p-classic">{fullContent}</p>
            <div className="certifications-list">
              {['OCDE-CAD', 'ANALP', 'CHS', 'UNGM'].map(cert => (
                <span key={cert} className="cert-tag">{cert}</span>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="about-team-photo-wrapper"
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
              alt="L'équipe EPHOD Consulting" 
              className="about-team-photo"
            />
          </motion.div>
        </div>
      </section>




      {/* ── NOS PRINCIPES (VALEURS) ───────────────────────────────────────── */}
      <section className="section bg-light border-y border-gray-100">
        <div className="container">
          <div className="section-header-center">
            <span className="overline-red">NOS PRINCIPES</span>
            <h2 className="h2-standard">Les Valeurs <span className="text-thin">qui nous guident</span></h2>
            <p className="p-hero-large text-gray-600 mt-4 mx-auto" style={{ maxWidth: '800px' }}>
              Chaque décision que nous prenons est guidée par ces quatre piliers fondamentaux qui définissent notre approche et garantissent l'excellence de nos services.
            </p>
          </div>
          
          <div className="principles-grid-modern">
            {[
              { 
                icon: Shield, 
                title: 'Intégrité', 
                desc: 'Une éthique irréprochable et une transparence totale dans toutes nos interventions.' 
              },
              { 
                icon: Star, 
                title: 'Excellence', 
                desc: 'La quête permanente de la qualité supérieure et de la précision analytique.' 
              },
              { 
                icon: Scale, 
                title: 'Indépendance', 
                desc: 'Des évaluations objectives et impartiales pour une redevabilité réelle envers les bénéficiaires.' 
              },
              { 
                icon: Zap, 
                title: 'Performance', 
                desc: 'Des recommandations stratégiques orientées vers l\'impact et l\'amélioration durable.' 
              }
            ].map((principle, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="principle-card-architect"
              >
                <div className="principle-icon-box">
                  <principle.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="principle-title">{principle.title}</h3>
                <p className="principle-desc">{principle.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTRE ÉQUIPE ─────────────────────────────────────────────────── */}
      <section className="section bg-white team-section-light">
        <div className="container">
          <div className="section-header-center">
            <span className="overline-gold">NOTRE ÉQUIPE</span>
          </div>

          <div className="team-grid-architectural">
            {loading ? (
              [1, 2].map(i => <div key={i} className="skeleton-team-card" />)
            ) : data?.consultants?.map(member => (
              <ConsultantDisplay key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const ConsultantDisplay = ({ member }) => (
  <motion.div 
    variants={itemVariants}
    className="consultant-architect-card"
  >
    <div className="member-photo-frame">
      {member.photo_path ? (
        <img src={getStorageUrl(member.photo_path)} alt={member.nom} />
      ) : (
        <div className="photo-fallback">
          <User size={60} strokeWidth={1} />
        </div>
      )}
      {member.linkedin_url && (
        <a href={member.linkedin_url} target="_blank" className="linkedin-button">
          LINKEDIN
        </a>
      )}
    </div>
    <div className="member-data">
      <h3 className="member-name">{member.nom}</h3>
      <span className="member-role text-red">{member.poste_fr}</span>
      <p className="member-bio line-clamp-3">{member.bio_fr}</p>
    </div>
  </motion.div>
);

export default QuiSommesNous;
