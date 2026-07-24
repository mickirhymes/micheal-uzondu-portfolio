import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { SeoManager } from './components/SeoManager';

import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';

import { JmaAutosPage } from './pages/JmaAutosPage';
import { UxMasterPage } from './pages/UxMasterPage';
import { PersonalBrandPage } from './pages/PersonalBrandPage';

function AnimatedRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/cv" element={<ResumePage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Case Studies */}
          <Route path="/work/jma-autos" element={<JmaAutosPage />} />
          <Route path="/projects/jma-autos" element={<JmaAutosPage />} />
          <Route path="/work/ux-master" element={<UxMasterPage />} />
          <Route path="/projects/ux-master" element={<UxMasterPage />} />
          <Route path="/work/personal-brand" element={<PersonalBrandPage />} />
          <Route path="/projects/personal-brand" element={<PersonalBrandPage />} />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <SeoManager />
      <div className="min-h-screen bg-white text-[#1D1D1F] selection:bg-[#1D1D1F] selection:text-white font-sans antialiased flex flex-col">
        {/* Fixed Header / Navigation */}
        <Navbar />

        {/* Page Content Routes */}
        <main className="flex-1 w-full">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}
