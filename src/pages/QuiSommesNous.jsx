import React from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { teamApi, getStorageUrl } from '../services/api';
import { User, CheckCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import EPHOD_INFO from '../data/ephod';
import Skeleton from '../components/UI/Skeleton';
import './QuiSommesNous.css';

// Résolution d'icône Lucide depuis le nom texte
const Icon = ({ name, size = 32, className }) => {
  const Ic = LucideIcons[name] || LucideIcons['Lightbulb'];
  return <Ic size={size} className={className} />;
};

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const QuiSommesNous = () => {
  const { data, loading } = useFetch(teamApi);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      variants={containerVariants}
      className="team-page"
    >

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="qui-hero">
        <div className="container qui-hero-inner">
          <motion.span variants={itemVariants} className="qui-overline">
            À PROPOS DE NOUS
          </motion.span>
          <motion.h1 variants={itemVariants} className="section-title qui-title">
            QUI SOMMES-NOUS ?
          </motion.h1>
          <motion.p variants={itemVariants} className="qui-lead">
            {EPHOD_INFO.description}
          </motion.p>
        </div>
      </section>

      {/* ── MISSION ──────────────────────────────────────────────────── */}
      <section className="section qui-mission-section">
        <div className="container qui-mission-grid">
          <motion.div
            className="qui-mission-text"
            variants={itemVariants}
            viewport={{ once: true }}
          >
            <h2 className="qui-section-heading">NOTRE MISSION</h2>
            <p>{EPHOD_INFO.mission}</p>

            <ul className="qui-standards">
              {['OCDE-CAD', 'ANALP', 'CHS', 'UNGM N° 1175536'].map((s) => (
                <li key={s}><CheckCircle size={16} /> {s}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="qui-identity-card" variants={itemVariants} viewport={{ once: true }}>
            <h3>Informations légales</h3>
            <dl className="qui-identity-dl">
              <div><dt>RCCM</dt><dd>{EPHOD_INFO.rccm}</dd></div>
              <div><dt>N° Impôt</dt><dd>{EPHOD_INFO.idFisc}</dd></div>
              <div><dt>ID NAT</dt><dd>{EPHOD_INFO.idNat}</dd></div>
              <div><dt>INPP</dt><dd>{EPHOD_INFO.inpp}</dd></div>
              <div><dt>UNGM (Nations Unies)</dt><dd>{EPHOD_INFO.ungm}</dd></div>
            </dl>
          </motion.div>
        </div>
      </section>

      {/* ── DOMAINES ─────────────────────────────────────────────────── */}
      <section className="section bg-light">
        <div className="container">
          <motion.h2
            className="qui-section-heading centered"
            variants={itemVariants}
            viewport={{ once: true }}
          >
            NOS DOMAINES D'EXPERTISE
          </motion.h2>
          <div className="domains-grid">
            {EPHOD_INFO.domains.map((d, i) => (
              <motion.div
                key={i}
                className="domain-card"
                variants={itemVariants}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
              >
                <div className="domain-icon">
                  <Icon name={d.icon} size={30} />
                </div>
                <h3 className="domain-title">{d.title}</h3>
                <p className="domain-desc">{d.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUREAUX ──────────────────────────────────────────────────── */}
      <section className="section qui-offices-section">
        <div className="container">
          <motion.h2 className="qui-section-heading centered" variants={itemVariants} viewport={{ once: true }}>
            NOS BUREAUX
          </motion.h2>
          <div className="offices-grid">
            {EPHOD_INFO.offices.map((office) => (
              <motion.div
                key={office.city}
                className="office-card"
                variants={itemVariants}
                viewport={{ once: true }}
              >
                <span className="office-city">{office.city}</span>
                <p className="office-address">{office.address}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MOYENS LOGISTIQUES ────────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container">
          <motion.h2 className="qui-section-heading centered" variants={itemVariants} viewport={{ once: true }}>
            MOYENS LOGISTIQUES & MATÉRIELS
          </motion.h2>
          <div className="assets-grid">
            {EPHOD_INFO.assets.map((asset, i) => {
              const IconComp = LucideIcons[asset.icon] || LucideIcons.Package;
              return (
                <motion.div
                  key={i}
                  className="asset-item-card"
                  variants={itemVariants}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="asset-icon-box">
                    <IconComp size={24} />
                  </div>
                  <div className="asset-details">
                    <span className="asset-value-num">{asset.value}</span>
                    <span className="asset-label-text">{asset.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── EQUIPE (depuis BDD, avec fallback) ───────────────────────── */}
      <section className="section bg-light">
        <div className="container">
          <motion.h2 className="qui-section-heading centered" variants={itemVariants} viewport={{ once: true }}>
            NOTRE ÉQUIPE
          </motion.h2>
          <motion.p
            className="team-intro"
            variants={itemVariants}
            viewport={{ once: true }}
          >
            Une équipe pluridisciplinaire d'experts en suivi-évaluation, recherche et développement
            disposant d'une expérience avérée en contextes humanitaires et post-conflit.
          </motion.p>

          {loading ? (
            <div className="team-grid">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="consultant-card-skeleton" style={{ padding: '2rem', background: 'white', borderRadius: '4px' }}>
                  <Skeleton height="200px" borderRadius="50%" width="200px" className="mb-1" style={{ margin: '0 auto 1.5rem' }} />
                  <Skeleton width="60%" height="1.5rem" className="mb-05" style={{ margin: '0 auto 0.5rem' }} />
                  <Skeleton width="40%" height="1rem" style={{ margin: '0 auto' }} />
                </div>
              ))}
            </div>
          ) : data?.consultants?.length === 0 || !data?.consultants ? (
            /* ── Fallback statique (BDD vide) ─── */
            <div className="team-grid">
              {[
                {
                  nom: 'Robert MAOMBI BUSHU',
                  poste_fr: 'Chef de Mission / Expert Senior en Suivi & Évaluation',
                  bio_fr:
                    'Master en Coopération Humanitaire. Ex-Analyste S&E à UN OCHA RDC (2019–2025). ' +
                    'Expert en évaluations multisectorielles pour UNICEF, SCI, Mercy Corps et RACOJ ' +
                    'dans 16 provinces de la RDC.',
                  linkedin_url: null,
                  photo_path: null,
                },
                {
                  nom: 'KAMBALE MAKELELE Richard',
                  poste_fr: 'Assistant Principal — Gestionnaire de Bases de Données & Analyste',
                  bio_fr:
                    'Licence en Statistiques Appliquées (ENSEA Abidjan / ISSNT Goma). ' +
                    'Expert en collecte CAPI/KoboToolbox, STATA, SPSS et R. ' +
                    'Missions pour GIZ, OIM, IMC, ENABEL et Save the Children.',
                  linkedin_url: null,
                  photo_path: null,
                },
              ].map((c) => (
                <ConsultantCard key={c.nom} consultant={c} />
              ))}
            </div>
          ) : (
            /* ── Données depuis API ─── */
            <div className="team-grid">
              {data.consultants.map((c) => (
                <ConsultantCard key={c.id} consultant={c} />
              ))}
            </div>
          )}
        </div>
      </section>

    </motion.div>
  );
};

/* ── Carte consultant ────────────────────────────────────────────────────── */
const ConsultantCard = ({ consultant: c }) => (
  <motion.div
    className="consultant-card"
    variants={{
      hidden:  { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
    }}
    whileHover={{ y: -8 }}
  >
    <div className="consultant-image-wrapper">
      {c.photo_path ? (
        <img src={getStorageUrl(c.photo_path)} alt={c.nom} className="consultant-image" />
      ) : (
        <div className="consultant-image fallback-avatar">
          <User size={64} color="#999" />
        </div>
      )}
      {c.linkedin_url && (
        <a href={c.linkedin_url} target="_blank" rel="noreferrer" className="linkedin-overlay" aria-label={`LinkedIn de ${c.nom}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
            <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
          </svg>
        </a>
      )}
    </div>
    <div className="consultant-info">
      <h3 className="consultant-name">{c.nom}</h3>
      <p className="consultant-role">{c.poste_fr}</p>
      {c.bio_fr && <p className="consultant-bio">{c.bio_fr}</p>}
    </div>
  </motion.div>
);

export default QuiSommesNous;
