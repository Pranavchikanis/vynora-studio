import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import emblemPng from '../assets/vynora-emblem.png';
import { SHOWCASES } from '../data/showcases';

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

function getTargetOpenBox() {
  if (typeof window === 'undefined') return { w: 378, h: 496 };
  const isDesktop = window.innerWidth >= 1024;
  if (!isDesktop) {
    const plateW = Math.min(window.innerWidth * 0.66, 270);
    const plateH = plateW * (4 / 3);
    return { w: Math.round(plateW + 18), h: Math.round(plateH + 18) };
  }
  const plateH = Math.min(window.innerHeight * 0.52, 480);
  const plateW = plateH * 0.75;
  return { w: Math.round(plateW + 28), h: Math.round(plateH + 28) };
}

export default function IntroPreloader({ onRevealStart, onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [counter, setCounter] = useState(0);
  const [stage, setStage] = useState('emblem'); // 'emblem' | 'flicker' | 'split'
  const [activePlateIdx, setActivePlateIdx] = useState(0);
  const [openBox, setOpenBox] = useState(getTargetOpenBox);

  // Store callbacks in refs so inline parent handlers never restart the animation effect
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  const skippedRef = useRef(false);

  const finishImmediately = useCallback(() => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    try {
      sessionStorage.setItem('vynora_intro_seen', '1');
    } catch {
      // Ignore restricted storage
    }
    setCounter(100);
    onRevealStartRef.current?.();
    onCompleteRef.current?.();
  }, []);

  // Preload plate images and track open aperture target size on resize
  useEffect(() => {
    SHOWCASES.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
    const updateBox = () => setOpenBox(getTargetOpenBox());
    window.addEventListener('resize', updateBox);
    return () => window.removeEventListener('resize', updateBox);
  }, []);

  // Keyboard Escape skip
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        finishImmediately();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [finishImmediately]);

  // Single StrictMode-safe rAF timeline driving counter, plate cuts, split, and unmount
  useEffect(() => {
    if (shouldReduceMotion) {
      finishImmediately();
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let maxPct = 0;
    let splitTriggered = false;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    const stageAEnd = isMobile ? 280 : 400; // 00 -> 45
    const cutMs = isMobile ? 85 : 120; // 5 plates flicker
    const stageBEnd = stageAEnd + SHOWCASES.length * cutMs; // 45 -> 95
    const reach100At = stageBEnd + 160; // 95 -> 100
    const splitDuration = isMobile ? 420 : 500;
    const totalDuration = reach100At + splitDuration;

    const startTime = performance.now();

    const frame = (now) => {
      if (cancelled || skippedRef.current) return;
      const elapsed = now - startTime;

      // Monotonic counter computation (00 -> 100)
      let rawPct = 0;
      if (elapsed < stageAEnd) {
        rawPct = Math.floor((elapsed / stageAEnd) * 45);
      } else if (elapsed < stageBEnd) {
        rawPct = Math.floor(45 + ((elapsed - stageAEnd) / (stageBEnd - stageAEnd)) * 50);
      } else if (elapsed < reach100At) {
        rawPct = Math.floor(95 + ((elapsed - stageBEnd) / (reach100At - stageBEnd)) * 5);
      } else {
        rawPct = 100;
      }

      const clampedPct = Math.min(100, Math.max(maxPct, rawPct));
      if (clampedPct !== maxPct) {
        maxPct = clampedPct;
        setCounter(clampedPct);
      }

      // Stage transitions driven deterministically from the same rAF elapsed clock
      if (elapsed < stageAEnd) {
        setStage('emblem');
      } else if (elapsed < reach100At) {
        const plateIdx = Math.min(
          SHOWCASES.length - 1,
          Math.floor((elapsed - stageAEnd) / cutMs)
        );
        setStage('flicker');
        setActivePlateIdx(plateIdx);
      } else {
        if (!splitTriggered) {
          splitTriggered = true;
          maxPct = 100;
          setCounter(100);
          setStage('split');
          try {
            sessionStorage.setItem('vynora_intro_seen', '1');
          } catch {
            // Ignore restricted storage
          }
          onRevealStartRef.current?.();
        }
      }

      if (elapsed < totalDuration) {
        rafId = requestAnimationFrame(frame);
      } else {
        skippedRef.current = true;
        onCompleteRef.current?.();
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion, finishImmediately]);

  const formattedCounter = String(counter).padStart(2, '0');

  const frameSize =
    stage === 'emblem'
      ? { width: 156, height: 156, scale: 1 }
      : stage === 'flicker'
        ? { width: 184, height: 224, scale: 1.06 }
        : { width: openBox.w, height: openBox.h, scale: 1 };

  // Keep backdrop 100% opaque #08080A until counter reaches 100 and stage enters 'split'
  const isSplitting = stage === 'split' && counter === 100;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isSplitting ? 0 : 1 }}
      transition={{
        duration: isSplitting ? 0.44 : 0,
        delay: isSplitting ? 0.06 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={finishImmediately}
      className="fixed inset-x-0 top-0 h-[100dvh] z-50 bg-[#08080A] flex items-center justify-center cursor-pointer select-none"
      role="status"
      aria-label="Loading Vynora Studio"
    >
      {/* Centered Morphing Aperture Frame */}
      <motion.div
        animate={{
          width: frameSize.width,
          height: frameSize.height,
          scale: frameSize.scale,
        }}
        transition={{
          duration: isSplitting ? 0.46 : 0.24,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="relative flex items-center justify-center"
      >
        {/* Corner Brackets [ ] */}
        <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-white/45" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-white/45" />
        <FourPointStar className="absolute -top-1.5 -right-1.5 w-3 h-3 text-[#8B5CF6]" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-white/45" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-white/45" />

        {/* Stage A: Centered Vynora Emblem */}
        {stage === 'emblem' && (
          <motion.img
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            src={emblemPng}
            alt="Vynora Studio"
            className="h-11 w-auto object-contain mix-blend-screen"
          />
        )}

        {/* Stage B: Rapid-fire Artwork Plate Cuts */}
        {stage === 'flicker' && (
          <div className="absolute inset-3 overflow-hidden bg-[#0B0B0E]">
            <img
              src={SHOWCASES[activePlateIdx].image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </motion.div>

      {/* Minimal Right-Edge Numerical Counter (00 -> 100) */}
      <div className="fixed right-5 sm:right-8 md:right-10 bottom-8 sm:bottom-12 flex items-baseline gap-4 pointer-events-none">
        <span className="text-[12px] text-[#6B6B76] hidden sm:inline">Click to skip</span>
        <span className="text-[20px] sm:text-[24px] font-normal tracking-[-0.02em] text-[#F2F2F4] tabular-nums">
          {formattedCounter}
        </span>
      </div>
    </motion.div>
  );
}
