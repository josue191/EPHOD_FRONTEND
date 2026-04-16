import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { servicesApi } from '../services/api';
import { Lightbulb } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import EPHOD_INFO from '../data/ephod';
import { ServiceSkeleton } from '../components/UI/Skeleton';
import './Services.css';

// ─── Résolution dynamique d'icône Lucide ─────────────────────────────────────
const iconCache = {};
const loadIcon = async (name) => {
  if (!name) return Lightbulb;
  if (iconCache[name]) return iconCache[name];
  try {
    const mod = await import('lucide-react');
    const Icon = mod[name] || mod['Lightbulb'];
    iconCache[name] = Icon;
    return Icon;
  } catch {
    return Lightbulb;
  }
};

const DynamicIcon = ({ name, size = 52 }) => {
  const [Icon, setIcon] = useState(() => Lightbulb);

  useEffect(() => {
    let active = true;
    loadIcon(name).then((Ic) => { if (active) setIcon(() => Ic); });
    return () => { active = false; };
  }, [name]);

  return <Icon size={size} />;
};

const Services = () => {
  const { data, loading, error } = useFetch(servicesApi);

  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      variants={containerVariants}
      className="services-page"
    >
      <section className="section services-header container">
        <motion.h1 variants={itemVariants} className="section-title">NOS SERVICES</motion.h1>
        <motion.p variants={itemVariants} className="services-intro">
          Une gamme complète de solutions de conseil stratégique adaptées à vos besoins en RDC.
        </motion.p>
      </section>

      {/* ── SERVICES PUBLIÉS (Backend) ─────────────────────────────────── */}
      <section className="section bg-light">
        <div className="container">
          <motion.h2 className="services-subtitle" variants={itemVariants}>
            SOLUTIONS SUR MESURE
          </motion.h2>
          {loading ? (
            <div className="expertise-grid-services">
              {[...Array(6)].map((_, i) => <ServiceSkeleton key={i} />)}
            </div>
          ) : (
            <div className="services-list">
              {data?.services?.map((service, index) => (
                <motion.div
                  key={service.id}
                  className={`service-item ${index % 2 !== 0 ? 'reverse' : ''}`}
                  variants={itemVariants}
                  viewport={{ once: true }}
                >
                  <div className="service-image-container icon-container">
                    <DynamicIcon name={service.icon_class} />
                  </div>
                  <div className="service-text">
                    <span className="service-number">{String(index + 1).padStart(2, '0')}.</span>
                    <h3 className="service-name">{service.title_fr}</h3>
                    {service.description_fr && (
                      <div className="service-description" dangerouslySetInnerHTML={{ __html: service.description_fr }} />
                    )}
                    <button className="btn btn-outline">EN SAVOIR PLUS</button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── DOMAINES D'EXPERTISE INSTITUTIONNELS ───────────────────────── */}
      <section className="section expertise-details-section">
        <div className="container">
          <motion.div className="expertise-header-box" variants={itemVariants}>
            <h2 className="services-subtitle">NOTRE CŒUR DE MÉTIER</h2>
            <p className="expertise-lead">
              EPHOD Consulting s'appuie sur six piliers fondamentaux pour accompagner les acteurs humanitaires et de développement.
            </p>
          </motion.div>

          <div className="expertise-grid-services">
            {EPHOD_INFO.domains.map((domain, i) => {
              const IconComp = LucideIcons[domain.icon] || LucideIcons.Activity;
              return (
                <motion.div 
                  key={i} 
                  className="expertise-service-card"
                  variants={itemVariants}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="expertise-service-icon">
                    <IconComp size={32} />
                  </div>
                  <h3>{domain.title}</h3>
                  <p>{domain.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Services;
