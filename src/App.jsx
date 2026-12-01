import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import TopBar from './components/TopBar';
import HomeSpatialReel from './components/HomeSpatialReel';
import WorkSplitView from './components/WorkSplitView';
import StudioView from './components/StudioView';
import BriefDrawer from './components/BriefDrawer';
import IntroPreloader from './components/IntroPreloader';
import VynoraAperture from './components/VynoraAperture';
import { SHOWCASES } from './data/showcases';

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === 'home') {
    return { view: 'home', slug: SHOWCASES[0].slug };
  }
  if (raw === 'studio') {
    return { view: 'studio', slug: SHOWCASES[0].slug };
  }
  if (raw.startsWith('work/')) {
    const slug = raw.slice('work/'.length);
    const match = SHOWCASES.find((s) => s.slug === slug);
    return { view: 'work', slug: match ? match.slug : SHOWCASES[0].slug };
  }
  if (raw === 'work') {
    return { view: 'work', slug: SHOWCASES[0].slug };
  }
  return { view: 'home', slug: SHOWCASES[0].slug };
}

function checkShouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('replay') === '1') return true;
  try {
    return !sessionStorage.getItem('vynora_intro_seen');
  } catch {
    return false;
  }
}

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const initial = parseHashRoute();
  const [currentView, setCurrentView] = useState(initial.view);
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = SHOWCASES.findIndex((s) => s.slug === initial.slug);
    return idx >= 0 ? idx : 0;
  });

  const [showIntro, setShowIntro] = useState(checkShouldPlayIntro);
  const [introRevealed, setIntroRevealed] = useState(() => !checkShouldPlayIntro());

  const [isRouteTransitioning, setIsRouteTransitioning] = useState(false);
  const transitionTimerRef = useRef(null);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState(['social-media']);
  const [selectedScope, setSelectedScope] = useState(null);

  const triggerRouteAperture = useCallback(() => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }
    setIsRouteTransitioning(true);
    transitionTimerRef.current = setTimeout(() => {
      setIsRouteTransitioning(false);
    }, shouldReduceMotion ? 20 : 320);
  }, [shouldReduceMotion]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  // Enforce instant scroll reset before browser paint whenever route/view changes
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView, activeIndex]);

  // Sync with browser hashchange (Back/Forward buttons or manual hash URLs)
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      triggerRouteAperture();
      setCurrentView(parsed.view);
      if (parsed.view === 'work') {
        const idx = SHOWCASES.findIndex((s) => s.slug === parsed.slug);
        if (idx >= 0) setActiveIndex(idx);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [triggerRouteAperture]);

  const navigateToHome = useCallback(() => {
    if (currentView !== 'home') {
      triggerRouteAperture();
    }
    if (window.location.hash !== '#home') {
      window.location.hash = 'home';
    }
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView, triggerRouteAperture]);

  const navigateToWork = useCallback(
    (slug) => {
      const targetSlug = slug || SHOWCASES[activeIndex]?.slug || SHOWCASES[0].slug;
      const idx = SHOWCASES.findIndex((s) => s.slug === targetSlug);
      triggerRouteAperture();
      if (idx >= 0) setActiveIndex(idx);
      if (window.location.hash !== `#work/${targetSlug}`) {
        window.location.hash = `work/${targetSlug}`;
      }
      setCurrentView('work');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [activeIndex, triggerRouteAperture]
  );

  const navigateToStudio = useCallback(() => {
    if (currentView !== 'studio') {
      triggerRouteAperture();
    }
    if (window.location.hash !== '#studio') {
      window.location.hash = 'studio';
    }
    setCurrentView('studio');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView, triggerRouteAperture]);

  const handleOpenBrief = useCallback((serviceId = null, scopeId = null) => {
    if (serviceId) {
      setSelectedServices((prev) =>
        prev.includes(serviceId) ? prev : [...prev, serviceId]
      );
    }
    if (scopeId) {
      setSelectedScope(scopeId);
    }
    setIsDrawerOpen(true);
  }, []);

  const handleToggleService = useCallback((serviceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  }, []);

  const activeShowcase = SHOWCASES[activeIndex] || SHOWCASES[0];

  return (
    <div className="relative min-h-screen bg-[#08080A] text-[#F2F2F4] overflow-x-clip">
      {/* Subtle tactile print grain */}
      <div className="studio-grain" aria-hidden="true" />

      {/* 1. Choreographed Opening Sequence (fresh visit or ?replay=1) */}
      {showIntro && (
        <IntroPreloader
          onRevealStart={() => setIntroRevealed(true)}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* Persistent Minimal Top Bar */}
      <TopBar
        currentView={currentView}
        activeSlug={activeShowcase.slug}
        onNavigateHome={navigateToHome}
        onNavigateWork={navigateToWork}
        onNavigateStudio={navigateToStudio}
        onOpenBrief={() => handleOpenBrief()}
        isRevealed={introRevealed}
      />

      {/* 2. Persistent Morphing Aperture Conductor Across Routes (Desktop) */}
      <VynoraAperture
        view={currentView}
        isTransitioning={isRouteTransitioning}
        isVisible={!showIntro}
      />

      {/* Seamless 3-View Transitions */}
      <main>
        <AnimatePresence
          mode="wait"
          onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}
        >
          {currentView === 'home' && (
            <motion.div
              key="view-home"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <HomeSpatialReel
                activeIndex={activeIndex}
                onChangeIndex={setActiveIndex}
                onOpenShowcase={navigateToWork}
                isDrawerOpen={isDrawerOpen}
                introRevealed={introRevealed}
              />
            </motion.div>
          )}

          {currentView === 'work' && (
            <motion.div
              key={`view-work-${activeShowcase.slug}`}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <WorkSplitView
                showcase={activeShowcase}
                onBackHome={navigateToHome}
                onOpenShowcase={navigateToWork}
                onEnquireService={(serviceId) => handleOpenBrief(serviceId, null)}
              />
            </motion.div>
          )}

          {currentView === 'studio' && (
            <motion.div
              key="view-studio"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <StudioView
                onOpenShowcase={navigateToWork}
                onOpenBrief={handleOpenBrief}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Minimal Slide-Over Brief Drawer */}
      <BriefDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        selectedServices={selectedServices}
        onToggleService={handleToggleService}
        selectedScope={selectedScope}
        onSelectScope={setSelectedScope}
      />
    </div>
  );
}
