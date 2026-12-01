import React from 'react';
import { motion } from 'framer-motion';
import lockupPng from '../assets/vynora-lockup.png';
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

export default function WorkSplitView({
  showcase,
  onBackHome,
  onOpenShowcase,
  onEnquireService,
}) {
  const currentIndex = SHOWCASES.findIndex((s) => s.slug === showcase.slug);
  const nextShowcase = SHOWCASES[(currentIndex + 1) % SHOWCASES.length];

  return (
    <section
      className="min-h-screen bg-[#08080A] text-[#F2F2F4]"
      aria-label={`${showcase.title} Showcase`}
    >
      <div className="lg:grid lg:grid-cols-2 min-h-screen max-w-[1600px] mx-auto">
        {/* LEFT HALF: Sticky 100vh Specification & Narrative */}
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between px-5 sm:px-8 lg:px-12 xl:px-16 pt-28 pb-10 lg:border-r lg:border-white/[0.08]">
          {/* Top Navigation Bar inside split */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBackHome}
              className="group inline-flex items-center gap-2 text-[13px] font-normal text-[#6B6B76] hover:text-[#F2F2F4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              <span>Back to index</span>
            </button>

            <span className="text-[13px] font-normal text-[#6B6B76] tabular-nums">
              {showcase.index} / 0{SHOWCASES.length}
            </span>
          </div>

          {/* Middle Narrative & Borderless Swiss Specifications */}
          <motion.div
            key={showcase.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="my-12 lg:my-auto"
          >
            <p className="text-[13px] text-[#6B6B76] mb-3">{showcase.subtitle}</p>

            <h1 className="text-[clamp(2.2rem,3.8vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#F2F2F4]">
              {showcase.title}
            </h1>

            <p className="mt-6 text-[15px] leading-[1.65] font-normal text-[#B8B8C2] max-w-[460px]">
              {showcase.editorialDesc}
            </p>

            {/* Borderless Two-Column Swiss Specification List */}
            <dl className="mt-10 border-t border-white/[0.08] max-w-[480px]">
              {Object.entries(showcase.specs).map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-12 gap-4 py-3.5 border-b border-white/[0.08] text-[13px] leading-[1.5]"
                >
                  <dt className="col-span-4 text-[#6B6B76] font-normal">{label}</dt>
                  <dd className="col-span-8 text-[#F2F2F4] font-normal">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Bottom Quiet Action Row */}
          <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onEnquireService(showcase.id)}
              className="group inline-flex items-center gap-2 text-[14px] font-normal text-[#F2F2F4] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
            >
              <span className="relative pb-0.5">
                Enquire about this service
                <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#8B5CF6]/70 group-hover:bg-[#8B5CF6] transition-colors" />
              </span>
              <span className="text-[#8B5CF6] transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenShowcase(nextShowcase.slug)}
              className="group inline-flex items-center gap-2 text-[13px] font-normal text-[#6B6B76] hover:text-[#F2F2F4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
            >
              <span>Next: {nextShowcase.title}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>

        {/* MOBILE EDITORIAL TRANSITION ANCHOR (< 1024px) */}
        <div
          className="lg:hidden relative px-5 sm:px-8 py-8 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="w-full h-[1px] bg-white/[0.08]" />
          <div className="absolute w-16 h-16 bg-[#08080A] flex items-center justify-center">
            <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/30" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/30" />
            <FourPointStar className="absolute -top-1 -right-1 w-2.5 h-2.5 text-[#8B5CF6]" />
            <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/30" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/30" />
            <img
              src={emblemPng}
              alt=""
              className="h-5 w-auto object-contain mix-blend-screen"
            />
          </div>
        </div>

        {/* RIGHT HALF: Independently Scrollable Full-Bleed Visual Reel */}
        <div className="px-5 sm:px-8 lg:px-12 xl:px-16 pt-4 lg:pt-28 pb-24 space-y-12 lg:space-y-16">
          {/* Primary Full-Bleed Plate Presentation */}
          <motion.figure
            key={`primary-${showcase.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <div className="w-full aspect-[3/4] overflow-hidden bg-[#0B0B0E]">
              <img
                src={showcase.image}
                alt={`${showcase.title} full plate`}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[12px] text-[#6B6B76] font-normal">
              Plate {showcase.index} — {showcase.title} ({showcase.subtitle})
            </figcaption>
          </motion.figure>

          {/* Architectural Cropped Detail / Macro Studies */}
          {showcase.detailCrops.map((crop, idx) => (
            <figure key={`${showcase.id}-crop-${idx}`} className="w-full group">
              <div className={`w-full ${crop.aspect} overflow-hidden bg-[#0B0B0E]`}>
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <img
                    src={showcase.image}
                    alt={crop.caption}
                    className={`w-full h-full ${crop.imgClass}`}
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-[12px] text-[#6B6B76] font-normal">
                {crop.caption}
              </figcaption>
            </figure>
          ))}

          {/* Quiet Vynora Studio Lockup Stamp at Bottom of Reel */}
          <div className="pt-12 pb-6 border-t border-white/[0.08] flex flex-col items-center justify-center text-center">
            <img
              src={lockupPng}
              alt="Vynora Studio — We Create. We Design. We Elevate."
              className="h-24 sm:h-28 w-auto object-contain mix-blend-screen opacity-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
