import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';
import './styles/theme.css';

// Components
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

// Pages
import Home from './pages/Home';
import QuiSommesNous from './pages/QuiSommesNous';
import Services from './pages/Services';
import Realisations from './pages/Realisations';
import OffresEmploi from './pages/OffresEmploi';
import Contact from './pages/Contact';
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
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/qui-sommes-nous" element={<QuiSommesNous />} />
                <Route path="/nos-services" element={<Services />} />
                <Route path="/nos-realisations" element={<Realisations initialTab="COMPLETED" />} />
                <Route path="/en-cours-de-realisation" element={<Realisations initialTab="ONGOING" />} />
                <Route path="/offres-d-emploi" element={<OffresEmploi />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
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
