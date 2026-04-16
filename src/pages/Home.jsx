import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { homeApi, getStorageUrl } from '../services/api';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import EPHOD_INFO from '../data/ephod';
import './Home.css';

// ─── Logos partenaires locaux (fallback si BDD vide) ────────────────────────
import benevolencia from '../assets/BENEVOLENCIA GRAND LAC.png';
import follereau    from '../assets/FONDATION FOLLEREAU.png';
import ghovodi      from '../assets/GHOVODIasbl.png';
import jrs          from '../assets/JRS.png';
import mercyCorps   from '../assets/MERCY CORPS.png';
import odh          from '../assets/ODH.png';
import pariss       from '../assets/PARISS.png';
import racoj        from '../assets/RACOJ NORD-KIVU.png';
import saveChildren from '../assets/SAVE THE CHILDREN.png';
import unhcr        from '../assets/UNHCR.png';
import unicef       from '../assets/UNICEF.png';
import umoja        from '../assets/Umoja in action.png';
import christianAid from '../assets/christian aid.png';

const LOCAL_PARTNERS = [
  { id: 'benevolencia', name: 'Bénévolencia Grand Lac',      logo: benevolencia },
  { id: 'follereau',    name: 'Fondation Follereau',          logo: follereau },
  { id: 'ghovodi',      name: 'GHOVODI ASBL',                 logo: ghovodi },
  { id: 'jrs',          name: 'JRS',                          logo: jrs },
  { id: 'mercy',        name: 'Mercy Corps',                  logo: mercyCorps },
  { id: 'odh',          name: 'ODH',                          logo: odh },
  { id: 'pariss',       name: 'PARISS',                       logo: pariss },
  { id: 'racoj',        name: 'RACOJ Nord-Kivu',              logo: racoj },
  { id: 'save',         name: 'Save The Children',            logo: saveChildren },
  { id: 'unhcr',        name: 'UNHCR',                        logo: unhcr },
  { id: 'unicef',       name: 'UNICEF',                       logo: unicef },
  { id: 'umoja',        name: 'Umoja In Action',              logo: umoja },
  { id: 'christian',    name: 'Christian Aid',                logo: christianAid },
];

// Duplique pour le défilement infini
const MARQUEE_PARTNERS = [...LOCAL_PARTNERS, ...LOCAL_PARTNERS];

// ─── Composant Marquee Partenaires ───────────────────────────────────────────
const PartnersMarquee = () => (
  <div className="marquee-wrapper" aria-label="Nos partenaires">
    <div className="marquee-track">
      {MARQUEE_PARTNERS.map((p, i) => (
        <div key={`${p.id}-${i}`} className="marquee-item">
          <img src={p.logo} alt={p.name} className="partner-logo" />
        </div>
      ))}
    </div>
  </div>
);

// ─── Composant SpotlightCard (Silicon Valley Micro-interaction) ─────────────
const SpotlightCard = ({ children, className }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="spotlight-layer"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(168, 28, 58, 0.1),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </motion.div>
  );
};

// ─── Page Home ───────────────────────────────────────────────────────────────
const Home = () => {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const { data, loading } = useFetch(homeApi);

  const newsItems = data?.latestProjects || [];

  useEffect(() => {
    if (newsItems.length === 0) return;
    const interval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [newsItems.length]);

  const handleNext = () => setCurrentNewsIndex((prev) => (prev + 1) % newsItems.length);
  const handlePrev = () => setCurrentNewsIndex((prev) => (prev - 1 + newsItems.length) % newsItems.length);
  const handleDot  = (index) => setCurrentNewsIndex(index);

  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const itemVariants = {
    hidden:  { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
  };

  const sentence = EPHOD_INFO.tagline.toUpperCase();
  const letterVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };

  if (loading) return (
    <div className="loader-container"><div className="loader" /></div>
  );

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="home-page"
    >
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="hero-rmda-photo">
        <div className="mesh-gradient-overlay" />
        <div className="container hero-content-rmda">
          <motion.h1
            className="hero-headline"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.05, delayChildren: 0.4 }}
          >
            {sentence.split("").map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 10, filter: 'blur(10px)' },
                  visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div 
            variants={itemVariants} 
            className="hero-description-rmda"
            transition={{ delay: 0.8, duration: 1.2 }}
          >
            <p>
              {EPHOD_INFO.tagline}
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-actions">
            <Link to="/nos-services" className="btn btn-primary-burgundy">Nos Services →</Link>
            <Link to="/contact"      className="btn btn-outline-white">Nous contacter</Link>
          </motion.div>
        </div>
      </section>


      {/* ── DOMAINES D'EXPERTISE (Summary on Home) ───────────────────────── */}
      <section className="section expertise-summary">
        <div className="container">
          <motion.div 
            className="section-header-centered"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">NOS DOMAINES D'EXPERTISE</h2>
            <p className="section-subtitle">
              Une expertise multisectorielle pour répondre aux défis complexes du développement et de l'action humanitaire.
            </p>
          </motion.div>

          <div className="expertise-grid-standard">
            {EPHOD_INFO.domains.slice(0, 4).map((domain, i) => {
              const IconComp = LucideIcons[domain.icon] || LucideIcons.Activity;
              return (
                <SpotlightCard 
                  key={i}
                  className="expertise-card-elite"
                >
                  <div className="expertise-icon-home">
                    <IconComp size={32} />
                  </div>
                  <h3>{domain.title}</h3>
                  <p>{domain.description.substring(0, 100)}...</p>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="view-all-services">
            <Link to="/nos-services" className="btn btn-outline">Voir tous nos services</Link>
          </div>
        </div>
      </section>

      {/* ── SLIDER ACTUALITÉS ────────────────────────────────────────────── */}
      <section className="news-section">
        <div className="container news-flex">
          <div className="news-left">
            <h2 className="news-gold-title">
              RETROUVEZ ICI<br />
              NOS DERNIÈRES<br />
              ACTUALITÉS..
            </h2>
            <Link to="/nos-realisations" className="btn btn-primary-burgundy">
              Toutes nos réalisations →
            </Link>
          </div>

          <div className="news-right">
            <div className="featured-news-card">
              <AnimatePresence mode="wait">
                {newsItems.length > 0 ? (
                  <motion.div
                    key={newsItems[currentNewsIndex].id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, filter: 'blur(8px)' }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="slider-item"
                  >
                    <div className="news-image-overlay" />
                    <img
                      src={getStorageUrl(newsItems[currentNewsIndex].image_path)}
                      alt={newsItems[currentNewsIndex].title_fr}
                      className="news-image"
                    />
                    <div className="news-card-content">
                      <h3>{newsItems[currentNewsIndex].title_fr}</h3>
                      <p>
                        {newsItems[currentNewsIndex].description_fr
                          ?.replace(/<[^>]*>/g, '')
                          .substring(0, 150)}...
                      </p>
                      <Link to="/nos-realisations" className="btn btn-teal-solid">
                        En savoir plus
                      </Link>
                    </div>
                    <motion.div
                      key={`progress-${currentNewsIndex}`}
                      className="slider-progress-bar"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 5, ease: 'linear' }}
                    />
                  </motion.div>
                ) : (
                  /* Placeholder quand BDD vide */
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="slider-item slider-placeholder"
                  >
                    <div className="news-card-content">
                      <h3>Bientôt disponible</h3>
                      <p>Les dernières réalisations d'Ephod Consulting apparaîtront ici.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {newsItems.length > 1 && (
                <>
                  <div className="news-nav-arrows">
                    <span className="arrow-left" onClick={handlePrev} role="button" aria-label="Précédent">‹</span>
                    <span className="arrow-right" onClick={handleNext} role="button" aria-label="Suivant">›</span>
                  </div>
                  <div className="news-nav-dots">
                    {newsItems.map((_, idx) => (
                      <span
                        key={idx}
                        className={`dot ${idx === currentNewsIndex ? 'active' : ''}`}
                        onClick={() => handleDot(idx)}
                        role="button"
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTENAIRES — Marquee infini ─────────────────────────────────── */}
      <section className="partners-section">
        <div className="container">
          <motion.h2
            className="partners-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            ILS NOUS FONT CONFIANCE
          </motion.h2>
          <p className="partners-subtitle">
            Des organisations internationales, ONG et institutions qui nous accordent leur confiance.
          </p>
        </div>
        <PartnersMarquee />
      </section>

    </motion.div>
  );
};

export default Home;
