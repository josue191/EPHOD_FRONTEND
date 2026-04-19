import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { contactApi } from '../services/api';
import { useSettings } from '../contexts/SettingsContext';
import EPHOD_INFO from '../data/ephod';
import './Contact.css';

const Contact = () => {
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
    setStatus({ type: 'loading', message: 'Envoi en cours...' });

    try {
      const response = await contactApi(formData);
      setStatus({ type: 'success', message: response.data.success });
      setFormData({ name: '', email: '', phone: '', subject: '', content: '' });
    } catch (err) {
      if (err.response?.status === 422) {
        const firstError = Object.values(err.response.data.errors)[0][0];
        setStatus({ type: 'error', message: firstError });
      } else if (err.response?.status === 429) {
        setStatus({ type: 'error', message: 'Trop de messages envoyés. Veuillez patienter une minute.' });
      } else {
        setStatus({ type: 'error', message: "Une erreur est survenue lors de l'envoi du message." });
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
        <motion.h1 variants={itemVariants} className="section-title">CONTACTEZ-NOUS</motion.h1>
        <motion.p variants={itemVariants} className="contact-intro">
          Discutons de vos projets et découvrons comment nous pouvons vous aider à atteindre vos objectifs.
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
                <h4>Nos Bureaux</h4>
                {EPHOD_INFO.offices.map((office, idx) => (
                  <div key={idx} className="office-item-contact">
                    <strong>{office.city} :</strong> {office.address}
                  </div>
                ))}
              </div>
            </div>
            <div className="contact-info-item">
              <div className="icon-circle">
                <Phone size={24} className="info-icon" />
              </div>
              <div>
                <h4>Téléphone</h4>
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
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name">Nom complet *</label>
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
                  <label htmlFor="contact-email">Email *</label>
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
                  <label htmlFor="contact-phone">Téléphone</label>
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
                  <label htmlFor="contact-subject">Sujet</label>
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
                  <label htmlFor="contact-content">Message *</label>
                  <textarea
                    id="contact-content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Expliquez-nous votre besoin..."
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
                {status.type === 'loading' ? 'ENVOI...' : (
                  <>ENVOYER LE MESSAGE <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contact;
