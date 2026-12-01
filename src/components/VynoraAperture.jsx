import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import emblemPng from '../assets/vynora-emblem.png';

function FourPointStar({ className = '' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 0C8.35 4.85 11.15 7.65 16 8C11.15 8.35 8.35 11.15 8 16C7.65 11.15 4.85 8.35 0 8C4.85 7.65 7.65 4.85 8 0Z" />
    </svg>
  );
}

function measureViewportAperture() {
  if (typeof window === 'undefined') {
    return { isDesktop: true, w: 378, h: 496 };
  }
  const isDesktop = window.innerWidth >= 1024;
  if (!isDesktop) {
    const plateW = Math.min(window.innerWidth * 0.66, 270);
    const plateH = plateW * (4 / 3);
    return {
      isDesktop: false,
      w: Math.round(plateW + 18),
      h: Math.round(plateH + 18),
    };
  }
  const plateHeight = Math.min(window.innerHeight * 0.52, 480);
  const plateWidth = plateHeight * 0.75;
  return {
    isDesktop: true,
    w: Math.round(plateWidth + 28),
    h: Math.round(plateHeight + 28),
  };
}

export default function VynoraAperture({ view, isTransitioning, isVisible }) {
  const shouldReduceMotion = useReducedMotion();
  const [viewportBox, setViewportBox] = useState(measureViewportAperture);

  useEffect(() => {
    const handleResize = () => setViewportBox(measureViewportAperture());
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isVisible) return null;

  const { isDesktop } = viewportBox;

  // Desktop: tight emblem on transitions & settled #work, wide brackets on #home, fade out on #studio
  // Mobile: wide brackets on #home, tight 72x72 emblem during route transitions, fade out cleanly on settled #work / #studio
  const isClosedEmblem = isDesktop
    ? isTransitioning || view === 'work'
    : isTransitioning;

  const showAperture = isDesktop
    ? isTransitioning || view === 'home' || view === 'work'
    : isTransitioning || view === 'home';

  const closedSize = isDesktop ? (isTransitioning ? 108 : 92) : 72;
  const hiddenSize = isDesktop ? 88 : 64;

  const targetWidth = isClosedEmblem ? closedSize : viewportBox.w;
  const targetHeight = isClosedEmblem ? closedSize : viewportBox.h;

  const structuralDuration = shouldReduceMotion ? 0.01 : isTransitioning ? 0.28 : 0.36;

  return (
    <div
      className="fixed inset-x-0 top-0 h-[100dvh] z-30 pointer-events-none flex items-center justify-center"
      aria-hidden="true"
    >
      <motion.div
        initial={false}
        animate={{
          width: showAperture ? targetWidth : hiddenSize,
          height: showAperture ? targetHeight : hiddenSize,
          opacity: showAperture ? 1 : 0,
          scale: showAperture ? 1 : 0.92,
        }}
        transition={{
          duration: structuralDuration,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="relative flex items-center justify-center"
      >
        {/* Solid obsidian center backing when closed on split line / transitions */}
        <motion.div
          initial={false}
          animate={{ opacity: isClosedEmblem ? 1 : 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
          className="absolute inset-[1px] bg-[#08080A]"
        />

        {/* Razor-thin architectural corner brackets */}
        <span
          className={`z-10 absolute top-0 left-0 w-3.5 h-3.5 border-t border-l transition-colors duration-300 ${
            isClosedEmblem ? 'border-white/30' : 'border-white/40'
          }`}
        />
        <span
          className={`z-10 absolute top-0 right-0 w-3.5 h-3.5 border-t border-r transition-colors duration-300 ${
            isClosedEmblem ? 'border-white/30' : 'border-white/40'
          }`}
        />
        <FourPointStar className="z-10 absolute -top-1.5 -right-1.5 w-3 h-3 text-[#8B5CF6]" />
        <span
          className={`z-10 absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l transition-colors duration-300 ${
            isClosedEmblem ? 'border-white/30' : 'border-white/40'
          }`}
        />
        <span
          className={`z-10 absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r transition-colors duration-300 ${
            isClosedEmblem ? 'border-white/30' : 'border-white/40'
          }`}
        />

        {/* Centered Vynora Emblem inside tight square frame */}
        <motion.img
          initial={false}
          animate={{
            opacity: isClosedEmblem ? 1 : 0,
            scale: isClosedEmblem ? 1 : 0.72,
          }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.26,
            ease: [0.22, 1, 0.36, 1],
          }}
          src={emblemPng}
          alt=""
          className="relative z-10 h-6 lg:h-7 w-auto object-contain mix-blend-screen"
        />
      </motion.div>
    </div>
  );
}
