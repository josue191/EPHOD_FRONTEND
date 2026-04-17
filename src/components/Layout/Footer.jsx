import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useSettings } from '../../contexts/SettingsContext';
import EPHOD_INFO from '../../data/ephod';
import './Footer.css';

const Footer = () => {
  const { settings } = useSettings();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* BRAND */}
        <div className="footer-brand">
          <NavLink to="/" className="footer-logo-link">
            <img src="/logo.png" alt="EPHOD" className="footer-logo" />
          </NavLink>
          <p className="footer-tagline">
            {settings.tagline || EPHOD_INFO.tagline}
          </p>
          <div className="footer-legal-info">
            <p><strong>RCCM:</strong> {EPHOD_INFO.rccm}</p>
            <p><strong>Id. Nat.:</strong> {EPHOD_INFO.idNat}</p>
            <p><strong>NIF:</strong> {EPHOD_INFO.idFisc}</p>
            <p><strong>INPP:</strong> {EPHOD_INFO.inpp}</p>
          </div>
          <div className="social-links">
            {(settings.linkedin_url || EPHOD_INFO.social.linkedin) && (
              <a href={settings.linkedin_url || EPHOD_INFO.social.linkedin} target="_blank" rel="noreferrer" className="social-icon" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* LIENS RAPIDES */}
        <div className="footer-nav-col">
          <h4 className="footer-title">Liens Rapides</h4>
          <nav aria-label="Navigation secondaire">
            <ul className="footer-list">
              <li><NavLink to="/qui-sommes-nous" className="footer-link">Qui sommes-nous ?</NavLink></li>
              <li><NavLink to="/nos-services" className="footer-link">Nos Services</NavLink></li>
              <li><NavLink to="/nos-realisations" className="footer-link">Réalisations</NavLink></li>
              <li><NavLink to="/offres-d-emploi" className="footer-link">Carrières</NavLink></li>
              <li><NavLink to="/contact" className="footer-link">Contact</NavLink></li>
            </ul>
          </nav>
        </div>

        {/* EXPERTISES */}
        <div className="footer-nav-col">
          <h4 className="footer-title">Nos Expertises</h4>
          <nav aria-label="Navigation des services">
            <ul className="footer-list">
              <li><NavLink to="/nos-services#etudes" className="footer-link">Études & Évaluations</NavLink></li>
              <li><NavLink to="/nos-services#formations" className="footer-link">Formations & Renforcement</NavLink></li>
              <li><NavLink to="/nos-services#suivi" className="footer-link">Suivi & Évaluation</NavLink></li>
              <li><NavLink to="/nos-services#protection" className="footer-link">Protection & Genre</NavLink></li>
              <li><NavLink to="/nos-services#logistique" className="footer-link">Logistique Complexe</NavLink></li>
            </ul>
          </nav>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h4 className="footer-title">Contactez-nous</h4>
          <address className="contact-address">
            <div className="contact-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{settings.address || EPHOD_INFO.offices[0].address}</span>
            </div>
            <div className="contact-item">
              <Phone size={16} aria-hidden="true" />
              <span>{settings.phone || EPHOD_INFO.phones[0]}</span>
            </div>
            <a href={`mailto:${settings.email || EPHOD_INFO.emails[0]}`} className="contact-item contact-link">
              <Mail size={16} aria-hidden="true" />
              <span>{settings.email || EPHOD_INFO.emails[0]}</span>
            </a>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {currentYear} {settings.company_name || EPHOD_INFO.name}. Tous droits réservés.</p>
          <div className="footer-legal-links">
            <Link to="/mentions-legales" className="legal-link">Mentions Légales</Link>
            <Link to="/politique-de-confidentialite" className="legal-link">Politique de Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
