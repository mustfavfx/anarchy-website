import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './styles/open-design-enhancements.css';
import './styles/identity-unified.css';
import './site/site.css';
import { Nav } from './site/Nav';
import { HomePage } from './site/HomePage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer, StickyCta } from './site/Footer';
import { PrivacyPage, TermsPage, DisclaimerPage } from './site/Legal';
import { Documentation } from './components/Documentation';
import { Changelog } from './components/Changelog';
import { LanguageProvider } from './contexts/LanguageContext';
import { PageTransition } from './components/PageTransition';

// Register service worker for PWA
function useServiceWorker() {
  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('[SW] Registered:', registration.scope);
        })
        .catch((error) => {
          console.log('[SW] Registration failed:', error);
        });
    }
  }, []);
}

function App() {
  useServiceWorker();
  const location = useLocation();

  return (
    <ErrorBoundary>
      <LanguageProvider>
      <div className="min-h-screen bg-anarchy-dark overflow-x-clip">
        <Nav />
        {/* initial={false}: no page fade on first load, so the hero shows immediately */}
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            } />
            <Route path="/docs" element={
              <PageTransition>
                <Documentation />
              </PageTransition>
            } />
            <Route path="/changelog" element={
              <PageTransition>
                <Changelog />
              </PageTransition>
            } />
            <Route path="/privacy" element={
              <PageTransition>
                <PrivacyPage />
              </PageTransition>
            } />
            <Route path="/terms" element={
              <PageTransition>
                <TermsPage />
              </PageTransition>
            } />
            <Route path="/disclaimer" element={
              <PageTransition>
                <DisclaimerPage />
              </PageTransition>
            } />
          </Routes>
        </AnimatePresence>
        <Footer />
        <StickyCta />
      </div>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
