import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';
import './styles/theme.css';

// Components
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

// Pages
// Pages - Lazy Loaded
const Home           = lazy(() => import('./pages/Home'));
const QuiSommesNous  = lazy(() => import('./pages/QuiSommesNous'));
const Services       = lazy(() => import('./pages/Services'));
const Realisations   = lazy(() => import('./pages/Realisations'));
const OffresEmploi   = lazy(() => import('./pages/OffresEmploi'));
const Contact        = lazy(() => import('./pages/Contact'));
import BackToTop from './components/UI/BackToTop';
import Breadcrumbs from './components/UI/Breadcrumbs';
import CustomCursor from './components/UI/CustomCursor';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="app-wrapper">
          <CustomCursor />
          <Navbar />
          <main>
            <Breadcrumbs />
            <AnimatePresence mode="wait">
              <Suspense fallback={<div className="loader-container"><div className="loader" /></div>}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/qui-sommes-nous" element={<QuiSommesNous />} />
                  <Route path="/nos-services" element={<Services />} />
                  <Route path="/nos-realisations" element={<Realisations initialTab="COMPLETED" />} />
                  <Route path="/en-cours-de-realisation" element={<Realisations initialTab="ONGOING" />} />
                  <Route path="/offres-d-emploi" element={<OffresEmploi />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </Suspense>
            </AnimatePresence>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
