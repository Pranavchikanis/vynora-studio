import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import emblemPng from '../assets/vynora-emblem.png';
import { BRAND } from '../config/brand';

function formatISTTime() {
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: BRAND.timezone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
    return `IST ${formatted}`;
  } catch {
    return 'IST';
  }
}

export default function TopBar({
  currentView,
  activeSlug,
  onNavigateHome,
  onNavigateWork,
  onNavigateStudio,
  onOpenBrief,
  isRevealed = true,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [istTime, setIstTime] = useState(formatISTTime);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIstTime(formatISTTime());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const isWorkActive = currentView === 'work';
  const isStudioActive = currentView === 'studio';
  const isScrollingView = currentView !== 'home';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 px-5 sm:px-6 md:px-10 py-5 md:py-6 transition-colors duration-200 pointer-events-none ${
        scrolled
          ? 'bg-[#08080A] border-b border-white/[0.06]'
          : isScrollingView
            ? 'bg-[#08080A] border-b border-transparent'
            : 'max-lg:bg-[#08080A] lg:bg-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle top matte fade only on unscrolled Desktop Home */}
      {!scrolled && !isScrollingView && (
        <div
          className="hidden lg:block absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#08080A] via-[#08080A]/75 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      )}

      <div className="relative overflow-hidden max-w-[1600px] mx-auto pointer-events-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
          animate={
            isRevealed
              ? { y: '0%', opacity: 1 }
              : { y: '100%', opacity: 0 }
          }
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex items-center justify-between"
        >
        {/* Left: Emblem + Quiet Vynora Studio Link */}
        <div className="flex items-center gap-4 sm:gap-6 md:gap-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="group inline-flex items-center gap-2 sm:gap-2.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
            aria-label="Vynora Studio Home"
          >
            <img
              src={emblemPng}
              alt="Vynora Studio Emblem"
              className="h-6 sm:h-7 w-auto object-contain mix-blend-screen transition-opacity duration-300 group-hover:opacity-85"
            />
            <span className="text-[13px] sm:text-[14px] font-normal tracking-[-0.01em] text-[#F2F2F4] whitespace-nowrap">
              {BRAND.name}
            </span>
          </a>

          {/* Center-Left: Quiet Inline Nav Links */}
          <nav className="flex items-center gap-3.5 sm:gap-6" aria-label="Primary Navigation">
            <a
              href={`#work/${activeSlug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateWork(activeSlug);
              }}
              className={`group relative py-0.5 text-[13px] sm:text-[14px] font-normal transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] ${
                isWorkActive ? 'text-[#F2F2F4]' : 'text-[#6B6B76] hover:text-[#F2F2F4]'
              }`}
            >
              <span>Work</span>
              <span
                className={`absolute left-0 bottom-0 h-[1px] bg-[#8B5CF6] transition-all duration-300 ${
                  isWorkActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </a>

            <a
              href="#studio"
              onClick={(e) => {
                e.preventDefault();
                onNavigateStudio();
              }}
              className={`group relative py-0.5 text-[13px] sm:text-[14px] font-normal transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] ${
                isStudioActive ? 'text-[#F2F2F4]' : 'text-[#6B6B76] hover:text-[#F2F2F4]'
              }`}
            >
              <span>Studio</span>
              <span
                className={`absolute left-0 bottom-0 h-[1px] bg-[#8B5CF6] transition-all duration-300 ${
                  isStudioActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </a>
          </nav>
        </div>

        {/* Center-Right (Desktop): Understated Live IST Clock */}
        <div className="hidden lg:block text-[13px] font-normal text-[#6B6B76] tabular-nums tracking-tight select-none">
          {istTime}
        </div>

        {/* Right: Start a Brief + @vynora.studio14 */}
        <div className="flex items-center gap-5 md:gap-7">
          <button
            type="button"
            onClick={() => onOpenBrief()}
            className="group relative py-0.5 text-[13px] sm:text-[14px] font-normal text-[#F2F2F4] hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
              <span className="hidden sm:inline">Start a Brief</span>
              <span className="sm:hidden">Brief</span>
            </span>
            <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#8B5CF6] group-hover:w-full transition-all duration-300" />
          </button>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-[13px] md:text-[14px] font-normal text-[#6B6B76] hover:text-[#F2F2F4] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
          >
            <span>{BRAND.handle}</span>
            <span className="text-[12px]" aria-hidden="true">↗</span>
          </a>
        </div>
        </motion.div>
      </div>
    </header>
  );
}
