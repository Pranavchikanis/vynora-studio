import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import lockupPng from '../assets/vynora-lockup.png';
import { BRAND } from '../config/brand';
import { SHOWCASES, ENGAGEMENT_SCOPES, PROCESS_STEPS } from '../data/showcases';

const STUDIO_CAPABILITIES = [
  {
    slug: 'social-media',
    title: 'Social Media Designs',
    summary:
      'Editorial grid systems, multi-slide carousels, and clean post architecture crafted for organic attention.',
  },
  {
    slug: 'promotional-posters',
    title: 'Promotional Posters',
    summary:
      'High-contrast launch posters, seasonal offer visuals, and typography-driven event creatives.',
  },
  {
    slug: 'reels-content',
    title: 'Reels & Content',
    summary:
      'Pacing-led vertical video edits, kinetic opening hooks, and cohesive cover artwork.',
  },
  {
    slug: 'creative-branding',
    title: 'Creative Branding',
    summary:
      'Foundational logotypes, typography rules, chromatic systems, and small-business visual kits.',
  },
];

const STUDIO_PILLARS = [
  {
    index: '01 / PILLAR',
    label: 'We Create',
    italicSuffix: null,
    copy: 'Original visual concepts anchored in classical proportion and modern restraint.',
  },
  {
    index: '02 / PILLAR',
    label: 'We Design',
    italicSuffix: null,
    copy: 'Precision posters, structured social systems, and kinetic storytelling crafted to convert.',
  },
  {
    index: '03 / PILLAR',
    label: 'We',
    italicSuffix: 'Elevate',
    copy: 'Elevating ambitious small businesses to look unmistakably confident across every touchpoint.',
  },
];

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

export default function StudioView({
  onOpenShowcase,
  onOpenBrief,
}) {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const mobileStageRef = useRef(null);
  const footerWatermarkRef = useRef(null);
  const [activePillar, setActivePillar] = useState(0);
  const [mobileActivePillar, setMobileActivePillar] = useState(0);
  const whatsappQuickUrl = `https://wa.me/${BRAND.whatsappNumber}`;

  const isFooterInView = useInView(footerWatermarkRef, {
    once: true,
    amount: 0.1,
  });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const { scrollYProgress: mobileScrollYProgress } = useScroll({
    target: mobileStageRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setActivePillar((prev) => (prev === next ? prev : next));
  });

  useMotionValueEvent(mobileScrollYProgress, 'change', (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setMobileActivePillar((prev) => (prev === next ? prev : next));
  });

  const apertureScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.5, 1.04]
  );

  const mobileApertureScale = useTransform(
    mobileScrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.62, 1.0]
  );

  const pillar = STUDIO_PILLARS[activePillar];
  const mobilePillar = STUDIO_PILLARS[mobileActivePillar];

  return (
    <section
      className="min-h-screen bg-[#08080A] text-[#F2F2F4] overflow-x-clip"
      aria-label="Vynora Studio Overview"
    >
      {/* 1. EDITORIAL MANIFESTO HERO */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 pt-32 sm:pt-40 pb-16 sm:pb-24">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[13px] text-[#6B6B76] mb-6">Studio</p>

          <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#F2F2F4] max-w-[1000px]">
            We create. We design. We{' '}
            <span className="font-serif-italic text-[#8B5CF6]">elevate.</span>
          </h1>

          {/* Concise Two-Column Swiss Text Block */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-5">
              <p className="text-[16px] sm:text-[18px] leading-[1.55] font-normal text-[#F2F2F4]">
                {BRAND.subline} {BRAND.positioning}
              </p>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <p className="text-[15px] leading-[1.65] font-normal text-[#8E8E98] max-w-[480px]">
                Vynora Studio partners with small businesses, independent founders, and emerging
                consumer labels to replace fragmented social graphics with disciplined, unmistakable
                visual craft—spanning social grids, launch posters, reels, and brand systems.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2A. DESKTOP SCROLL-DRIVEN STICKY APERTURE EXPANSION STAGE */}
      <div
        ref={stageRef}
        className="hidden lg:block relative h-[220vh] border-y border-white/[0.08]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          {/* Left-Pinned Swiss Pillar Caption (Single Active Pillar — Zero Overlap) */}
          <div className="absolute left-10 xl:left-16 top-1/2 -translate-y-1/2 z-20 w-[260px] pointer-events-none">
            <div className="overflow-hidden min-h-[76px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`left-${pillar.index}`}
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-[12px] text-[#8B5CF6] tabular-nums block mb-2">
                    {pillar.index}
                  </span>
                  <p className="text-[24px] font-normal tracking-[-0.02em] text-[#F2F2F4]">
                    {pillar.label}{' '}
                    {pillar.italicSuffix && (
                      <span className="font-serif-italic text-[#8B5CF6]">
                        {pillar.italicSuffix}
                      </span>
                    )}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Center Scaling Sticky Aperture */}
          <motion.div
            style={{ scale: apertureScale }}
            className="relative h-[60vh] max-h-[520px] aspect-[3/4] flex items-center justify-center will-change-transform"
          >
            {/* Outer Architectural Corner Brackets */}
            <div className="absolute -inset-3.5 pointer-events-none z-20">
              <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-white/40" />
              <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-white/40" />
              <FourPointStar className="absolute -top-1.5 -right-1.5 w-3 h-3 text-[#8B5CF6]" />
              <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-white/40" />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-white/40" />
            </div>

            {/* Crossfading Visual Pillars Inside Aperture */}
            <div className="relative w-full h-full overflow-hidden bg-[#08080A]">
              <motion.img
                initial={false}
                animate={{ opacity: activePillar === 0 ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                src={SHOWCASES[0].image}
                alt="01 We Create — Social Media Direction"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <motion.img
                initial={false}
                animate={{ opacity: activePillar === 1 ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                src={SHOWCASES[1].image}
                alt="02 We Design — Promotional Posters"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <motion.div
                initial={false}
                animate={{ opacity: activePillar === 2 ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center bg-[#08080A] px-6"
              >
                <div
                  className="absolute w-44 h-36 rounded-full bg-[#7C3AED] opacity-[0.12] blur-[60px] pointer-events-none"
                  aria-hidden="true"
                />
                <img
                  src={lockupPng}
                  alt="03 We Elevate — Vynora Studio Lockup"
                  className="relative z-10 w-[85%] max-w-[300px] h-auto object-contain mix-blend-screen"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right-Pinned Swiss Pillar Description (Single Active Pillar — Zero Overlap) */}
          <div className="absolute right-10 xl:right-16 top-1/2 -translate-y-1/2 z-20 w-[260px] text-right pointer-events-none">
            <div className="overflow-hidden min-h-[84px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`right-${pillar.index}`}
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[14px] leading-[1.6] text-[#8E8E98]"
                >
                  {pillar.copy}
                </motion.p>
              </AnimatePresence>
            </div>
            <span className="block mt-2 text-[12px] text-[#6B6B76]">Scroll to expand</span>
          </div>
        </div>
      </div>

      {/* 2B. MOBILE & TABLET SCROLL-DRIVEN STICKY APERTURE EXPANSION (<1024px) */}
      <div
        ref={mobileStageRef}
        className="lg:hidden relative h-[185dvh] border-y border-white/[0.08]"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-between px-5 pt-24 pb-8">
          {/* Top Slot: Pillar Index & Heading (Zero Overlap Above Aperture) */}
          <div className="w-full max-w-[320px] text-center overflow-hidden min-h-[58px] shrink-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={`mobile-pillar-top-${mobilePillar.index}`}
                initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-[11px] text-[#8B5CF6] tabular-nums block mb-1">
                  {mobilePillar.index}
                </span>
                <p className="text-[22px] font-normal tracking-[-0.02em] text-[#F2F2F4]">
                  {mobilePillar.label}{' '}
                  {mobilePillar.italicSuffix && (
                    <span className="font-serif-italic text-[#8B5CF6]">
                      {mobilePillar.italicSuffix}
                    </span>
                  )}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Scaling Sticky Aperture */}
          <motion.div
            style={{ scale: mobileApertureScale }}
            className="relative w-[68vw] max-w-[260px] aspect-[3/4] flex items-center justify-center will-change-transform my-auto shrink-0"
          >
            {/* Outer Architectural Corner Brackets */}
            <div className="absolute -inset-3 pointer-events-none z-20">
              <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/40" />
              <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/40" />
              <FourPointStar className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 text-[#8B5CF6]" />
              <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/40" />
              <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/40" />
            </div>

            {/* Crossfading Visual Pillars Inside Mobile Aperture */}
            <div className="relative w-full h-full overflow-hidden bg-[#08080A]">
              <motion.img
                initial={false}
                animate={{ opacity: mobileActivePillar === 0 ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                src={SHOWCASES[0].image}
                alt="01 We Create — Social Media Direction"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <motion.img
                initial={false}
                animate={{ opacity: mobileActivePillar === 1 ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                src={SHOWCASES[1].image}
                alt="02 We Design — Promotional Posters"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <motion.div
                initial={false}
                animate={{ opacity: mobileActivePillar === 2 ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center bg-[#08080A] px-5"
              >
                <div
                  className="absolute w-36 h-28 rounded-full bg-[#7C3AED] opacity-[0.12] blur-[50px] pointer-events-none"
                  aria-hidden="true"
                />
                <img
                  src={lockupPng}
                  alt="03 We Elevate — Vynora Studio Lockup"
                  className="relative z-10 w-[86%] max-w-[210px] h-auto object-contain mix-blend-screen"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom Slot: Concise Pillar Description (Zero Overlap Below Aperture) */}
          <div className="w-full max-w-[320px] text-center shrink-0">
            <div className="overflow-hidden min-h-[48px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`mobile-pillar-copy-${mobilePillar.index}`}
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[13px] leading-[1.55] text-[#8E8E98]"
                >
                  {mobilePillar.copy}
                </motion.p>
              </AnimatePresence>
            </div>
            <span className="block mt-2 text-[11px] text-[#6B6B76]">Scroll to expand</span>
          </div>
        </div>
      </div>

      {/* 3. BORDERLESS SWISS DIRECTORY */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10">
        {/* CAPABILITIES (4-column typographic layout, zero cards) */}
        <div className="py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="text-[13px] font-normal text-[#6B6B76]">Capabilities</h2>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {STUDIO_CAPABILITIES.map((cap, idx) => (
                <div key={cap.slug} className="flex flex-col justify-between">
                  <div>
                    <span className="block text-[12px] text-[#6B6B76] mb-3 tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="text-[18px] font-normal tracking-[-0.015em] text-[#F2F2F4]">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#8E8E98]">
                      {cap.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenShowcase(cap.slug)}
                    className="group inline-flex items-center gap-1.5 mt-6 text-[13px] text-[#F2F2F4] hover:text-white cursor-pointer w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                  >
                    <span className="border-b border-white/20 group-hover:border-[#8B5CF6] pb-0.5 transition-colors">
                      View work
                    </span>
                    <span className="text-[#8B5CF6] transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ENGAGEMENT SCOPES (3-column quiet editorial text layout, zero pricing cards) */}
        <div className="py-16 sm:py-24 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="text-[13px] font-normal text-[#6B6B76]">Engagement Scopes</h2>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
              {ENGAGEMENT_SCOPES.map((scope) => (
                <div key={scope.id} className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-[20px] font-normal tracking-[-0.02em] text-[#F2F2F4]">
                      {scope.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#8E8E98]">
                      {scope.summary}
                    </p>

                    <ul className="mt-6 space-y-2 text-[14px] text-[#B8B8C2]">
                      {scope.items.map((item) => (
                        <li key={item} className="leading-[1.5]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBrief(null, scope.id)}
                    className="group inline-flex items-center gap-1.5 mt-7 text-[13px] text-[#F2F2F4] hover:text-white cursor-pointer w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                  >
                    <span className="border-b border-[#8B5CF6]/60 group-hover:border-[#8B5CF6] pb-0.5 transition-colors">
                      Request Quote
                    </span>
                    <span className="text-[#8B5CF6]" aria-hidden="true">↗</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PROCESS (01 Brief / 02 Craft / 03 Launch) */}
        <div className="py-16 sm:py-24 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="text-[13px] font-normal text-[#6B6B76]">Process</h2>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number}>
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-[13px] text-[#8B5CF6] tabular-nums">{step.number}</span>
                    <h3 className="text-[18px] font-normal tracking-[-0.015em] text-[#F2F2F4]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[#8E8E98]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. MONUMENTAL OBYS-STYLE FOOTER */}
      <footer
        ref={footerWatermarkRef}
        className="border-t border-white/[0.08] pt-16 sm:pt-20 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-16 sm:pb-24">
            <div>
              <p className="text-[18px] sm:text-[22px] font-normal tracking-[-0.02em] text-[#F2F2F4]">
                Ready to shape your next visual chapter?
              </p>
              <p className="mt-1.5 text-[14px] text-[#6B6B76]">
                {BRAND.legalName} — {BRAND.handle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:gap-9 text-[14px] font-normal">
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F2F2F4] hover:text-[#8B5CF6] transition-colors inline-flex items-center gap-1"
              >
                <span>WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F2F2F4] hover:text-[#8B5CF6] transition-colors inline-flex items-center gap-1"
              >
                <span>Instagram {BRAND.handle}</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBrief()}
                className="group inline-flex items-center gap-2 text-[#F2F2F4] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
              >
                <span className="border-b border-[#8B5CF6] pb-0.5">Start a Brief</span>
                <span className="text-[#8B5CF6] transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 5. MASKED GIANT CROPPED EDGE-TO-EDGE VYNORA WATERMARK REVEAL */}
        <div
          className="w-full overflow-hidden select-none pointer-events-none text-center -mb-[3.5vw]"
          aria-hidden="true"
        >
          <motion.span
            initial={shouldReduceMotion ? false : { y: '100%' }}
            animate={
              shouldReduceMotion || isFooterInView
                ? { y: '0%' }
                : { y: '100%' }
            }
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="block font-normal text-[23vw] leading-[0.76] tracking-[-0.045em] text-[#F2F2F4]/[0.055] whitespace-nowrap will-change-transform"
          >
            VYNORA
          </motion.span>
        </div>
      </footer>
    </section>
  );
}
