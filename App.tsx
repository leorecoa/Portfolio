import React, { lazy, Suspense, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import SplashScreen from './components/ui/SplashScreen';
import { AnimatePresence, motion } from 'framer-motion';

const About = lazy(() => import('./components/sections/About'));
const Process = lazy(() => import('./components/sections/Process'));
const TechStack = lazy(() => import('./components/sections/TechStack'));
const Projects = lazy(() => import('./components/sections/Projects'));
const CaseStudies = lazy(() => import('./components/sections/CaseStudies'));
const Contact = lazy(() => import('./components/sections/Contact'));

const SectionFallback = () => <div className="min-h-[40vh] bg-[#f7f7f5]" aria-hidden="true" />;

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(() => typeof window === 'undefined' || typeof window.matchMedia !== 'function' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <div className="relative min-h-screen bg-[#f7f7f5] text-[#17201b] selection:bg-[#17452f]/15">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <SplashScreen key="splash" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div key="main-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <Navbar />
            <main>
              <Hero />
              <Suspense fallback={<SectionFallback />}>
                <About />
                <Process />
                <TechStack />
                <Projects />
                <CaseStudies />
                <Contact />
              </Suspense>
            </main>
            <div className="fixed bottom-10 left-10 z-50 hidden xl:block pointer-events-none" aria-hidden="true">
              <div className="flex flex-col gap-4">
                <div className="h-32 w-px bg-[#17452f]/40" />
                <span className="rotate-90 origin-left text-[10px] font-bold uppercase tracking-[0.4em] text-[#17452f]/60">
                  Desenvolvedor de produtos com IA
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
