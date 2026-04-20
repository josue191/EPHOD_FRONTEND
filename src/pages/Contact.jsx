import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { contactApi } from '../services/api';
import { useSettings } from '../contexts/SettingsContext';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
import EPHOD_INFO from '../data/ephod';
import './Contact.css';

// Reparation des icones Leaflet (probleme connu avec Vite/Webpack)
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const Contact = () => {
  const { language, t } = useLanguage();
  const { settings } = useSettings();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    content: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: language === 'en' ? 'Sending...' : 'Envoi en cours...' });

    try {
      const response = await contactApi(formData);
      setStatus({ type: 'success', message: language === 'en' ? t(translations, 'contact_success') : (response.data.success || t(translations, 'contact_success')) });
      setFormData({ name: '', email: '', phone: '', subject: '', content: '' });
    } catch (err) {
      if (err.response?.status === 422) {
        const firstError = Object.values(err.response.data.errors)[0][0];
        setStatus({ type: 'error', message: firstError });
      } else if (err.response?.status === 429) {
        setStatus({ type: 'error', message: language === 'en' ? 'Too many messages. Please try again later.' : 'Trop de messages envoyés. Veuillez patienter une minute.' });
      } else {
        setStatus({ type: 'error', message: t(translations, 'contact_error') });
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Données dynamiques issues des settings, avec fallback local
  const phone = settings.phone || EPHOD_INFO.phones[0];
  const email = settings.email || EPHOD_INFO.emails[0];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      className="contact-page"
    >
      <section className="section contact-header container">
        <motion.h1 variants={itemVariants} className="section-title">{t(translations, 'contact_page_title')}</motion.h1>
        <motion.p variants={itemVariants} className="contact-intro">
          {t(translations, 'contact_intro')}
        </motion.p>
      </section>

      <section className="section bg-light">
        <div className="container contact-content">
          {/* Infos de contact réelles (3 bureaux) */}
          <motion.div className="contact-info-grid" variants={itemVariants}>
            <div className="contact-info-item offices-list-contact">
              <div className="icon-circle">
                <MapPin size={24} className="info-icon" />
              </div>
              <div>
                <h4>{language === 'en' ? 'Our Offices' : 'Nos Bureaux'}</h4>
                {EPHOD_INFO.offices.map((office, idx) => (
                  <div key={idx} className="office-item-contact">
                    <strong>{language === 'en' ? (office.city_en || office.city) : office.city} :</strong> {language === 'en' ? (office.address_en || office.address) : office.address}
                  </div>
                ))}
              </div>
            </div>
            <div className="contact-info-item">
              <div className="icon-circle">
                <Phone size={24} className="info-icon" />
              </div>
              <div>
                <h4>{t(translations, 'label_phone')}</h4>
                {EPHOD_INFO.phones.map((p, idx) => (
                  <a key={idx} href={`tel:${p.replace(/\s/g, '')}`} className="info-link block-link">{p}</a>
                ))}
              </div>
            </div>
            <div className="contact-info-item">
              <div className="icon-circle">
                <Mail size={24} className="info-icon" />
              </div>
              <div>
                <h4>Email</h4>
                {EPHOD_INFO.emails.map((e, idx) => (
                  <a key={idx} href={`mailto:${e}`} className="info-link block-link">{e}</a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Formulaire */}
          <motion.div className="contact-form-wrapper" variants={itemVariants}>
            <h3 className="form-title-contact">{t(translations, 'contact_form_title')}</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name">{t(translations, 'label_name')} *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Jean Dupont"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">{t(translations, 'label_email')} *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="jean.dupont@email.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-phone">{t(translations, 'label_phone')}</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="0102030405"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">{t(translations, 'label_subject')}</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Demande de devis"
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="contact-content">{t(translations, 'label_message')} *</label>
                  <textarea
                    id="contact-content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder={language === 'en' ? 'Tell us about your needs...' : 'Expliquez-nous votre besoin...'}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status.type && (
                  <motion.div 
                    key={status.type}
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: 10 }}
                    className={`form-status ${status.type}`}
                  >
                    {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

                <button
                type="submit"
                className={`btn btn-primary submit-btn ${status.type === 'loading' ? 'loading' : ''}`}
                disabled={status.type === 'loading'}
              >
                {status.type === 'loading' ? (language === 'en' ? 'SENDING...' : 'ENVOI...') : (
                  <>{language === 'en' ? 'SEND MESSAGE' : 'ENVOYER LE MESSAGE'} <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ── MAP SECTION ──────────────────────────────────────────────────── */}
      <section className="section map-section">
        <div className="container">
          <motion.div 
            className="section-header-centered"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">{t(translations, 'map_title')}</h2>
          </motion.div>
          
          <motion.div 
            className="map-wrapper-leaflet"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <MapContainer center={[-4.3217, 15.3048]} zoom={13} scrollWheelZoom={false} style={{ height: '450px', width: '100%', borderRadius: '12px' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[-4.3217, 15.3048]}>
                <Popup>
                  <strong>EPHOD Consulting</strong><br />
                  Kinshasa, DRC
                </Popup>
              </Marker>
            </MapContainer>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contact;
