import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { servicesApi } from '../services/api';
import { Lightbulb } from 'lucide-react';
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

      <section className="section bg-light">
        <div className="container">
          <motion.div className="expertise-header-box" variants={itemVariants}>
            <h2 className="services-subtitle">NOTRE CŒUR DE MÉTIER</h2>
            <p className="expertise-lead">
              EPHOD Consulting s'appuie sur des piliers fondamentaux pour accompagner les acteurs humanitaires et de développement.
            </p>
          </motion.div>

          {loading ? (
            <div className="expertise-grid-services">
              {[...Array(6)].map((_, i) => <ServiceSkeleton key={i} />)}
            </div>
          ) : (
            <div className="expertise-grid-services">
              {data?.services?.map((service, index) => (
                <motion.div
                  key={service.id}
                  className="expertise-service-card"
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="expertise-service-icon">
                    <DynamicIcon name={service.icon_class} size={32} />
                  </div>
                  <h3>{service.title_fr}</h3>
                  {service.description_fr && (
                    <div className="service-description-small" dangerouslySetInnerHTML={{ __html: service.description_fr }} />
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Services;
