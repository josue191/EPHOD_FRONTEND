import React from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { useSettings } from '../contexts/SettingsContext';
import { teamApi, getStorageUrl } from '../services/api';
import EPHOD_INFO from '../data/ephod';
import { User, CheckCircle, Shield, Target, Briefcase, Building2, Globe2, MapPin, Truck, Laptop, Smartphone, Radio, Navigation } from 'lucide-react';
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
  const description = settings.about_description || "EPHOD Consulting est un cabinet de consultance spécialisé dans l'évaluation indépendante et l'appui stratégique.";
  const mission     = settings.about_mission || "Accompagner nos partenaires avec rigueur et indépendance analytique.";
  
  const legalInfo = [
    { label: 'RCCM', value: settings.legal_rccm || '-' },
    { label: 'ID National', value: settings.legal_id_nat || '-' },
    { label: 'ID Fiscal', value: settings.legal_id_fisc || '-' },
    { label: 'INPP', value: settings.legal_inpp || '-' },
    { label: 'UNGM', value: settings.legal_ungm || '-' },
  ];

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
            <span className="overline-gold">INSTITUTIONNEL</span>
            <h1 className="h1-display">ARCHITECTES DE LA <br/><span className="text-outline">REDEVABILITÉ</span></h1>
            <p className="p-hero-large">{description}</p>
          </motion.div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="mouse-wheel"></div>
        </div>
      </section>

      {/* ── CORE IDENTITY (MISSION & VISION) ─────────────────────────────── */}
      <section className="section bg-white border-y border-gray-100">
        <div className="container grid-two-cols">
          <motion.div variants={itemVariants} className="identity-block pr-8 border-r border-gray-50">
            <div className="icon-badge">
              <Target size={20} />
            </div>
            <h2 className="h2-subtitle">NOTRE MISSION</h2>
            <p className="p-classic">{mission}</p>
            <div className="certifications-list">
              {['OCDE-CAD', 'ANALP', 'CHS', 'UNGM'].map(cert => (
                <span key={cert} className="cert-tag">{cert}</span>
              ))}
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="legal-identity-card">
            <h3 className="h3-mono">IDENTIFICATION LÉGALE</h3>
            <div className="legal-grid">
              {legalInfo.map((info, idx) => (
                <div key={idx} className="legal-item">
                  <span className="legal-label">{info.label}</span>
                  <span className="legal-value">{info.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── DOMAINES D'EXPERTISE (DESIGN ARCHITECTURAL) ──────────────────── */}
      <section className="section expertise-section">
        <div className="container">
          <div className="section-header-left">
            <span className="overline-red">COMPÉTENCES</span>
            <h2 className="h2-standard">Domaines <span className="text-thin">d'Expertise</span></h2>
          </div>
          
          <div className="expertise-grid-modern">
            {[
              { icon: Globe2, title: 'Études & Évaluations', desc: 'Analyses multisectorielles et diagnostics organisationnels.' },
              { icon: Shield, title: 'Protection & Genre', desc: 'Intégration des dimensions transversales et redevabilité.' },
              { icon: Briefcase, title: 'Suivi & Évaluation (MEAL)', desc: 'Conception de systèmes MEAL et cadres logiques.' },
              { icon: Building2, title: 'Appui Stratégique', desc: 'Accompagnement institutionnel et renforcement de capacités.' }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                viewport={{ once: true }}
                className="expertise-card-minimal"
              >
                <item.icon size={24} className="card-icon" />
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* ── NOS BUREAUX (REINTEGRATION) ───────────────────────────────────── */}
      <section className="section bg-white border-t border-gray-100">
        <div className="container">
          <div className="section-header-left">
            <span className="overline-gold">DÉPLOIEMENT</span>
            <h2 className="h2-standard">Nos Points <span className="text-thin">de Présence</span></h2>
          </div>
          
          <div className="offices-grid-premium">
            {EPHOD_INFO.offices.map((office, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className="office-card-architect"
              >
                <div className="office-header">
                  <MapPin size={24} className="text-red" />
                  <h3 className="office-city">{office.city}</h3>
                </div>
                <p className="office-address">{office.address}</p>
                <div className="office-line"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MOYENS LOGISTIQUES (REINTEGRATION) ────────────────────────────── */}
      <section className="section section-assets-fade">
        <div className="container">
          <div className="section-header-left">
            <span className="overline-red">INFRASTRUCTURE</span>
            <h2 className="h2-standard">Moyens <span className="text-thin">Logistiques & Techniques</span></h2>
          </div>
          
          <div className="assets-technical-grid">
            {[
              { label: 'Véhicules 4x4', value: '01', icon: Truck },
              { label: 'Motos tout-terrain', value: '03', icon: Navigation },
              { label: 'Ordinateurs Portables', value: '08', icon: Laptop },
              { label: 'Tablettes (Collecte)', value: '40', icon: Smartphone },
              { label: 'GPS Haute Précision', value: '03', icon: Navigation },
              { label: 'Matériel Audiovisuel', value: '04', icon: Radio }
            ].map((asset, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="asset-mini-card"
              >
                <div className="asset-icon-box">
                  <asset.icon size={18} />
                </div>
                <div className="asset-info">
                  <span className="asset-value">{asset.value}</span>
                  <span className="asset-label">{asset.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTRE ÉQUIPE ─────────────────────────────────────────────────── */}
      <section className="section bg-black text-white team-section-dark">
        <div className="container">
          <div className="text-center mb-16">
            <span className="overline-gold">LEADERSHIP</span>
            <h2 className="h2-display text-white">L'Excellence <span className="text-red">Humaine</span></h2>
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
