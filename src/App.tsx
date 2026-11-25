import { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './styles/open-design-enhancements.css';
import './styles/identity-unified.css';
import { NavbarUnified } from './components/NavbarUnified';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomeHero } from './components/home/HomeHero';
import { ModelStrip } from './components/home/ModelStrip';
import { MoodSwitcher } from './components/home/MoodSwitcher';
import { FeatureBento } from './components/home/FeatureBento';
import { HowItWorks } from './components/home/HowItWorks';
import { BeforeAfter } from './components/BeforeAfter';
import { Pricing } from './components/Pricing';
import { FAQ as FaqSection } from './components/FAQ';
import { CTASection } from './components/CTASection';
import DirectAccess from './components/EarlyAccess';
import { FooterEnhanced } from './components/FooterEnhanced';
import { PrivacyPolicy, TermsOfService, Disclaimer } from './components/LegalPages';
import { Documentation } from './components/Documentation';
import { Changelog } from './components/Changelog';
import { LanguageProvider } from './contexts/LanguageContext';
import { PageTransition } from './components/PageTransition';

function HomePage() {
  return (
    <main>
      <HomeHero />
      <ModelStrip />
      <MoodSwitcher />
      <BeforeAfter />
      <FeatureBento />
      <HowItWorks />
      <DirectAccess />
      <Pricing />
      <FaqSection />
      <CTASection />
    </main>
  );
}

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

// Wrapper component to provide navigate function to legal pages
function LegalPageWrapper({ Component }: { Component: React.ComponentType<{ onBack: () => void }> }) {
  const navigate = useNavigate();
  return <Component onBack={() => navigate(-1)} />;
}

function App() {
  useServiceWorker();
  const location = useLocation();

  return (
    <ErrorBoundary>
      <LanguageProvider>
      <div className="min-h-screen bg-anarchy-dark overflow-x-hidden">
        <NavbarUnified />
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
                <LegalPageWrapper Component={PrivacyPolicy} />
              </PageTransition>
            } />
            <Route path="/terms" element={
              <PageTransition>
                <LegalPageWrapper Component={TermsOfService} />
              </PageTransition>
            } />
            <Route path="/disclaimer" element={
              <PageTransition>
                <LegalPageWrapper Component={Disclaimer} />
              </PageTransition>
            } />
          </Routes>
        </AnimatePresence>
        <FooterEnhanced />
      </div>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
