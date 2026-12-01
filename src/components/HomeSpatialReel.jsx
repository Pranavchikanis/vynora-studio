import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SHOWCASES } from '../data/showcases';
import { BRAND } from '../config/brand';

const PLATE_GAP = 40;
const MOBILE_PLATE_GAP = 28;
const TOTAL_SLIDES = SHOWCASES.length;
const SLOT_OFFSETS = [-2, -1, 0, 1, 2];

function wrapIndex(value) {
  return ((value % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
}

function shortestCircularDiff(fromMod, toMod) {
  let diff = toMod - fromMod;
  if (diff > TOTAL_SLIDES / 2) diff -= TOTAL_SLIDES;
  if (diff < -TOTAL_SLIDES / 2) diff += TOTAL_SLIDES;
  return diff;
}

function getInitialMobilePlateHeight() {
  if (typeof window === 'undefined') return 330;
  return Math.round(Math.min(window.innerWidth * 0.66, 270) * (4 / 3));
}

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

export default function HomeSpatialReel({
  activeIndex,
  onChangeIndex,
  onOpenShowcase,
  isDrawerOpen,
  introRevealed = true,
}) {
  const shouldReduceMotion = useReducedMotion();
  const plateMeasureRef = useRef(null);
  const mobilePlateMeasureRef = useRef(null);
  const [plateHeight, setPlateHeight] = useState(440);
  const [mobilePlateHeight, setMobilePlateHeight] = useState(getInitialMobilePlateHeight);
  const [virtualIndex, setVirtualIndex] = useState(activeIndex);
  const wheelAccumRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const touchStartYRef = useRef(null);
  const pointerStartYRef = useRef(null);
  const justSwipedRef = useRef(false);

  // Sync virtualIndex whenever activeIndex updates externally
  useEffect(() => {
    setVirtualIndex((prev) => {
      const mod = wrapIndex(prev);
      if (mod === activeIndex) return prev;
      return prev + shortestCircularDiff(mod, activeIndex);
    });
  }, [activeIndex]);

  // Single authoritative source of truth for left row, bottom caption, and right counter
  const activeShowcase = SHOWCASES[activeIndex] || SHOWCASES[0];

  // Measure center plate height dynamically for exact viewport centering at any desktop & mobile resolution
  useEffect(() => {
    const updateHeights = () => {
      if (plateMeasureRef.current) {
        const rect = plateMeasureRef.current.getBoundingClientRect();
        if (rect.height > 100) {
          setPlateHeight(rect.height);
        }
      }
      if (mobilePlateMeasureRef.current) {
        const mRect = mobilePlateMeasureRef.current.getBoundingClientRect();
        if (mRect.height > 100) {
          setMobilePlateHeight(mRect.height);
        } else {
          setMobilePlateHeight(getInitialMobilePlateHeight());
        }
      } else {
        setMobilePlateHeight(getInitialMobilePlateHeight());
      }
    };
    updateHeights();
    window.addEventListener('resize', updateHeights);
    return () => window.removeEventListener('resize', updateHeights);
  }, []);

  const stepCircular = useCallback(
    (delta) => {
      setVirtualIndex((prev) => prev + delta);
      onChangeIndex(wrapIndex(activeIndex + delta));
    },
    [activeIndex, onChangeIndex]
  );

  const jumpToTargetCircular = useCallback(
    (targetIdx) => {
      if (activeIndex === targetIdx) return;
      const diff = shortestCircularDiff(activeIndex, targetIdx);
      setVirtualIndex((prev) => prev + diff);
      onChangeIndex(targetIdx);
    },
    [activeIndex, onChangeIndex]
  );

  // Circular wheel navigation (desktop and locked 100dvh mobile stage) with ~320ms inertia cooldown
  const handleWheel = useCallback(
    (e) => {
      if (isDrawerOpen) return;
      const now = Date.now();
      if (now < wheelLockUntilRef.current) {
        wheelAccumRef.current = 0;
        return;
      }

      wheelAccumRef.current += e.deltaY;
      if (Math.abs(wheelAccumRef.current) >= 32) {
        const direction = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        wheelLockUntilRef.current = now + 320;
        stepCircular(direction);
      }
    },
    [isDrawerOpen, stepCircular]
  );

  // Touch swipe handlers for mobile 100dvh circular filmstrip
  const handleTouchStart = useCallback((e) => {
    if (e.touches && e.touches.length > 0) {
      touchStartYRef.current = e.touches[0].clientY;
    }
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (isDrawerOpen || touchStartYRef.current === null) return;
      const endY = e.changedTouches?.[0]?.clientY;
      if (typeof endY !== 'number') return;

      const deltaY = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (Math.abs(deltaY) >= 36) {
        justSwipedRef.current = true;
        setTimeout(() => {
          justSwipedRef.current = false;
        }, 120);

        const now = Date.now();
        if (now >= wheelLockUntilRef.current) {
          wheelLockUntilRef.current = now + 320;
          stepCircular(deltaY > 0 ? 1 : -1);
        }
      }
    },
    [isDrawerOpen, stepCircular]
  );

  // Non-touch pointer drag fallback on mobile viewport tests
  const handlePointerDown = useCallback((e) => {
    if (e.pointerType === 'touch') return;
    pointerStartYRef.current = e.clientY;
  }, []);

  const handlePointerUp = useCallback(
    (e) => {
      if (e.pointerType === 'touch' || isDrawerOpen || pointerStartYRef.current === null) {
        return;
      }
      const deltaY = pointerStartYRef.current - e.clientY;
      pointerStartYRef.current = null;

      if (Math.abs(deltaY) >= 36) {
        justSwipedRef.current = true;
        setTimeout(() => {
          justSwipedRef.current = false;
        }, 120);

        const now = Date.now();
        if (now >= wheelLockUntilRef.current) {
          wheelLockUntilRef.current = now + 320;
          stepCircular(deltaY > 0 ? 1 : -1);
        }
      }
    },
    [isDrawerOpen, stepCircular]
  );

  // Keyboard navigation (ArrowUp / ArrowDown / Enter)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isDrawerOpen) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepCircular(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepCircular(-1);
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        onOpenShowcase(activeShowcase.slug);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, stepCircular, onOpenShowcase, activeShowcase.slug]);

  const stride = plateHeight + PLATE_GAP;
  const trackOffsetY = -virtualIndex * stride;

  const mobileStride = mobilePlateHeight + MOBILE_PLATE_GAP;
  const mobileTrackOffsetY = -virtualIndex * mobileStride;

  return (
    <section
      onWheel={handleWheel}
      className="relative w-full h-[100dvh] lg:h-screen overflow-hidden bg-[#08080A]"
      aria-label="Vynora Studio Spatial Showcase"
    >
      {/* DESKTOP 100vh SPATIAL STAGE (LOCKED >= 1024px) */}
      <div className="hidden lg:grid grid-cols-12 items-center h-full max-w-[1600px] mx-auto px-10">
        {/* LEFT COLUMN: Quiet Capability Index driven strictly by activeIndex */}
        <div className="col-span-4 flex flex-col justify-center pr-6 z-20">
          <ul className="space-y-4" aria-label="Capabilities index">
            {SHOWCASES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={item.id} className="overflow-hidden">
                  <motion.div
                    initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                    animate={
                      introRevealed
                        ? { y: '0%', opacity: 1 }
                        : { y: '100%', opacity: 0 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.55,
                      delay: shouldReduceMotion ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => jumpToTargetCircular(idx)}
                      onFocus={() => jumpToTargetCircular(idx)}
                      onClick={() => {
                        if (isActive) {
                          onOpenShowcase(item.slug);
                        } else {
                          jumpToTargetCircular(idx);
                        }
                      }}
                      className="relative flex items-baseline gap-5 text-left w-full py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                    >
                      {/* Tiny violet indicator strictly synced to activeIndex */}
                      <span className="w-3 flex items-center justify-center shrink-0">
                        <span
                          className={`transition-all duration-150 ${
                            isActive
                              ? 'opacity-100 scale-100 text-[#8B5CF6]'
                              : 'opacity-0 scale-50 text-[#6B6B76]'
                          }`}
                        >
                          <FourPointStar className="w-2.5 h-2.5" />
                        </span>
                      </span>

                      <div
                        className={`flex flex-col sm:flex-row sm:items-baseline sm:gap-3.5 transition-transform duration-150 ease-out ${
                          isActive ? 'translate-x-1' : 'translate-x-0'
                        }`}
                      >
                        <span
                          className={`text-[18px] xl:text-[20px] font-normal tracking-[-0.02em] transition-colors duration-150 ${
                            isActive ? 'text-[#F2F2F4]' : 'text-[#6B6B76]'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span
                          className={`text-[13px] font-normal transition-colors duration-150 ${
                            isActive ? 'text-[#6B6B76]' : 'text-[#6B6B76]/55'
                          }`}
                        >
                          {item.subtitle}
                        </span>
                      </div>
                    </button>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* CENTER FOCAL COLUMN: Circular Vertical Filmstrip */}
        <div className="col-span-4 relative h-full flex items-center justify-center">
          {/* Reference Anchor Box (measures exact plate height & hosts subtle caption below aperture) */}
          <div
            ref={plateMeasureRef}
            className="relative h-[min(52vh,480px)] aspect-[3/4] pointer-events-none z-20"
          >
            {/* Subtle prompt right below the persistent aperture */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-9 left-0 right-0 flex items-center justify-between text-[12px] text-[#6B6B76]"
            >
              <span>{activeShowcase.title}</span>
              <span className="text-[#F2F2F4]">View showcase ↗</span>
            </motion.div>
          </div>

          {/* Continuous Circular Translating Filmstrip Track */}
          <div
            className="absolute inset-x-0 z-10 pointer-events-none"
            style={{
              top: `calc(50% - ${plateHeight / 2}px)`,
            }}
          >
            <motion.div
              animate={{ y: trackOffsetY }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { type: 'spring', stiffness: 180, damping: 27, mass: 0.85 }
              }
              className="relative w-full"
            >
              {SLOT_OFFSETS.map((offset) => {
                const slotIndex = virtualIndex + offset;
                const itemIndex = wrapIndex(slotIndex);
                const item = SHOWCASES[itemIndex];
                const isActive = offset === 0;

                return (
                  <button
                    key={slotIndex}
                    type="button"
                    onClick={() => {
                      if (isActive) {
                        onOpenShowcase(item.slug);
                      } else {
                        stepCircular(offset);
                      }
                    }}
                    style={{ top: `${slotIndex * stride}px` }}
                    className={`pointer-events-auto absolute left-1/2 -translate-x-1/2 h-[min(52vh,480px)] aspect-[3/4] overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] ${
                      isActive
                        ? 'opacity-100 grayscale-0 scale-100'
                        : 'opacity-30 grayscale-[65%] scale-[0.92]'
                    }`}
                    aria-label={`${item.title} — ${item.subtitle}`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.subtitle}`}
                      className="w-full h-full object-cover select-none bg-[#0D0D11]"
                      loading="eager"
                      decoding={itemIndex === 0 ? 'sync' : 'async'}
                      fetchPriority={itemIndex === 0 ? 'high' : 'auto'}
                      draggable={false}
                    />
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Soft vertical edge fades so peeking plates dissolve cleanly beneath TopBar and viewport bottom */}
          <div
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#08080A] via-[#08080A]/70 to-transparent pointer-events-none z-20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08080A] via-[#08080A]/70 to-transparent pointer-events-none z-20"
            aria-hidden="true"
          />
        </div>

        {/* RIGHT COLUMN: Masked Context & Active Index */}
        <div className="col-span-4 h-full flex flex-col justify-between py-28 xl:py-32 pl-8 xl:pl-12 z-20">
          {/* Upper-Right: Calm Studio Intro with Masked Reveal */}
          <div className="max-w-[330px] ml-auto text-left">
            <div className="overflow-hidden">
              <motion.p
                initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                animate={
                  introRevealed
                    ? { y: '0%', opacity: 1 }
                    : { y: '100%', opacity: 0 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.55,
                  delay: shouldReduceMotion ? 0 : 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[14px] xl:text-[15px] leading-[1.6] font-normal text-[#F2F2F4]"
              >
                {BRAND.subline}
              </motion.p>
            </div>
            <div className="overflow-hidden mt-1.5">
              <motion.p
                initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                animate={
                  introRevealed
                    ? { y: '0%', opacity: 1 }
                    : { y: '100%', opacity: 0 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.55,
                  delay: shouldReduceMotion ? 0 : 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[14px] xl:text-[15px] leading-[1.6] font-normal text-[#6B6B76]"
              >
                {BRAND.positioning}
              </motion.p>
            </div>
          </div>

          {/* Lower-Right: Crisp Masked Index Counter & Capability Summary */}
          <div className="max-w-[330px] ml-auto w-full overflow-hidden">
            <motion.div
              initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
              animate={
                introRevealed
                  ? { y: '0%', opacity: 1 }
                  : { y: '100%', opacity: 0 }
              }
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div className="flex items-baseline gap-1 text-[13px] font-normal text-[#F2F2F4] tabular-nums">
                  <div className="overflow-hidden h-[20px] inline-flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeShowcase.index}
                        initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block"
                      >
                        {activeShowcase.index}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="text-[#6B6B76]">/ 0{SHOWCASES.length}</span>
                </div>
                <span className="text-[12px] text-[#6B6B76]">Scroll or use arrows</span>
              </div>

              <div className="pt-4 min-h-[112px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeShowcase.id}
                    initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-[14px] leading-[1.6] text-[#B8B8C2] font-normal">
                      {activeShowcase.shortDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenShowcase(activeShowcase.slug)}
                      className="group inline-flex items-center gap-2 mt-4 text-[14px] font-normal text-[#F2F2F4] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                    >
                      <span className="relative pb-0.5">
                        Explore capability
                        <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white/25 group-hover:bg-[#8B5CF6] transition-colors" />
                      </span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1 text-[#8B5CF6]">
                        →
                      </span>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET 100dvh SPATIAL CIRCULAR FILMSTRIP (< 1024px) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="lg:hidden relative h-[100dvh] w-full overflow-hidden touch-none overscroll-none select-none flex items-center justify-center"
      >
        {/* Reference Anchor Box matching mobile VynoraAperture center */}
        <div
          ref={mobilePlateMeasureRef}
          className="relative w-[66vw] max-w-[270px] aspect-[3/4] pointer-events-none z-0"
          aria-hidden="true"
        />

        {/* Continuous Circular Translating Filmstrip Track */}
        <div
          className="absolute inset-x-0 z-10 pointer-events-none"
          style={{
            top: `calc(50% - ${mobilePlateHeight / 2}px)`,
          }}
        >
          <motion.div
            animate={{ y: mobileTrackOffsetY }}
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : { type: 'spring', stiffness: 180, damping: 27, mass: 0.85 }
            }
            className="relative w-full"
          >
            {SLOT_OFFSETS.map((offset) => {
              const slotIndex = virtualIndex + offset;
              const itemIndex = wrapIndex(slotIndex);
              const item = SHOWCASES[itemIndex];
              const isActive = offset === 0;

              return (
                <button
                  key={`mobile-${slotIndex}`}
                  type="button"
                  onClick={() => {
                    if (justSwipedRef.current) return;
                    if (isActive) {
                      onOpenShowcase(item.slug);
                    } else {
                      stepCircular(offset);
                    }
                  }}
                  style={{ top: `${slotIndex * mobileStride}px` }}
                  className={`pointer-events-auto absolute left-1/2 -translate-x-1/2 w-[66vw] max-w-[270px] aspect-[3/4] overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] ${
                    isActive
                      ? 'opacity-100 grayscale-0 scale-100'
                      : 'opacity-30 grayscale-[65%] scale-[0.9]'
                  }`}
                  aria-label={`${item.title} — ${item.subtitle}`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    className="w-full h-full object-cover select-none bg-[#0D0D11]"
                    loading="eager"
                    decoding={itemIndex === 0 ? 'sync' : 'async'}
                    fetchPriority={itemIndex === 0 ? 'high' : 'auto'}
                    draggable={false}
                  />
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Soft top gradient mask so peeking top plate dissolves cleanly below TopBar */}
        <div
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#08080A] via-[#08080A]/80 to-transparent pointer-events-none z-20"
          aria-hidden="true"
        />

        {/* Compact Editorial Footer Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-5 pt-12 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#08080A] via-[#08080A]/94 to-transparent">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top row: Active Title + Subtitle & Explore link */}
            <div className="flex items-end justify-between gap-4">
              <div className="overflow-hidden min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`mobile-title-${activeShowcase.id}`}
                    initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-[18px] leading-[1.2] font-normal tracking-[-0.02em] text-[#F2F2F4] truncate">
                      {activeShowcase.title}
                    </p>
                    <p className="mt-1 text-[13px] font-normal text-[#6B6B76] truncate">
                      {activeShowcase.subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => onOpenShowcase(activeShowcase.slug)}
                className="shrink-0 inline-flex items-center gap-1.5 text-[14px] font-normal text-[#F2F2F4] pb-0.5 border-b border-white/25 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
              >
                <span>Explore</span>
                <span className="text-[#8B5CF6]" aria-hidden="true">→</span>
              </button>
            </div>

            {/* Bottom strip: 01 / 05 counter + 01..05 direct selectors */}
            <div className="mt-3.5 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <div className="flex items-baseline gap-1 text-[13px] font-normal text-[#F2F2F4] tabular-nums">
                <div className="overflow-hidden h-[19px] inline-flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`mobile-num-${activeShowcase.index}`}
                      initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block"
                    >
                      {activeShowcase.index}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="text-[#6B6B76]">/ 0{SHOWCASES.length}</span>
              </div>

              <nav className="flex items-center gap-3.5" aria-label="Showcase selectors">
                {SHOWCASES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`mobile-nav-${item.id}`}
                      type="button"
                      onClick={() => jumpToTargetCircular(idx)}
                      className={`relative pb-1 text-[13px] tabular-nums transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] ${
                        isActive ? 'text-[#F2F2F4]' : 'text-[#6B6B76]'
                      }`}
                      aria-label={`Select ${item.index} ${item.title}`}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <span>{item.index}</span>
                      {isActive && (
                        <span
                          className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#8B5CF6]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
