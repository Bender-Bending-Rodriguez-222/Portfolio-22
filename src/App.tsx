import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ParticleField } from '@/src/components/ParticleField';
import { HudHeader } from '@/src/components/HudHeader';
import { HomePage } from '@/src/pages/HomePage';
import { CaseStudyPage } from '@/src/pages/CaseStudyPage';
import { ContactPage } from '@/src/pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
          <ParticleField />
          <HudHeader />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
