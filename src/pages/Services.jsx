import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import { servicesApi } from '../services/api';
import { Lightbulb } from 'lucide-react';
import { ServiceSkeleton } from '../components/UI/Skeleton';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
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
  const { language, t } = useLanguage();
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
        <motion.h1 variants={itemVariants} className="section-title">{t(translations, 'services_page_title')}</motion.h1>
        <motion.p variants={itemVariants} className="services-intro">
          {t(translations, 'services_intro')}
        </motion.p>
      </section>

      <section className="section bg-light">
        <div className="container">
          <motion.div className="expertise-header-box" variants={itemVariants}>
            <h2 className="services-subtitle">{t(translations, 'services_core_title')}</h2>
            <p className="expertise-lead">
              {t(translations, 'services_core_lead')}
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
                  <h3>{language === 'en' ? (service.title_en || service.title_fr) : service.title_fr}</h3>
                  {(language === 'en' ? (service.description_en || service.description_fr) : service.description_fr) && (
                    <div 
                      className="service-description-small" 
                      dangerouslySetInnerHTML={{ __html: (language === 'en' ? (service.description_en || service.description_fr) : service.description_fr) }} 
                    />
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
