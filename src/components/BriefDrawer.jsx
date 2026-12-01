import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Copy } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SHOWCASES, ENGAGEMENT_SCOPES } from '../data/showcases';

export default function BriefDrawer({
  isOpen,
  onClose,
  selectedServices,
  onToggleService,
  selectedScope,
  onSelectScope,
}) {
  const [nameOrBusiness, setNameOrBusiness] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [copiedState, setCopiedState] = useState(null); // 'copy' | 'ig' | null

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const buildBriefText = () => {
    const activeServiceTitles = SHOWCASES.filter((s) =>
      selectedServices.includes(s.id)
    ).map((s) => s.title);

    const activeScopeObj = ENGAGEMENT_SCOPES.find((e) => e.id === selectedScope);

    return [
      `Vynora Studio — Project Brief`,
      `Name / Business: ${nameOrBusiness.trim() || 'Not specified'}`,
      `Instagram: ${instagramHandle.trim() || 'Not provided'}`,
      `Capabilities: ${activeServiceTitles.length ? activeServiceTitles.join(', ') : 'Open to discuss'}`,
      `Engagement Scope: ${activeScopeObj ? activeScopeObj.title : 'Custom scope'}`,
      `Notes: ${projectNotes.trim() || 'Looking forward to discussing creative direction.'}`,
    ].join('\n');
  };

  const handleSendWhatsApp = () => {
    const brief = buildBriefText();
    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(brief)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleInstagramDM = async () => {
    const brief = buildBriefText();
    try {
      await navigator.clipboard.writeText(brief);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    setCopiedState('ig');
    setTimeout(() => {
      window.open(BRAND.instagramUrl, '_blank', 'noopener,noreferrer');
    }, 450);
    setTimeout(() => setCopiedState(null), 3500);
  };

  const handleCopyBrief = async () => {
    const brief = buildBriefText();
    try {
      await navigator.clipboard.writeText(brief);
      setCopiedState('copy');
      setTimeout(() => setCopiedState(null), 2200);
    } catch {
      // Ignore if clipboard API unavailable
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Start a Brief">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[500px] h-[100dvh] bg-[#08080A] border-l border-white/[0.08] overflow-y-auto px-6 sm:px-10 pt-5 sm:pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between"
          >
            <div>
              {/* Top Header */}
              <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-white/[0.08]">
                <h2 className="text-[19px] sm:text-[20px] font-normal tracking-[-0.02em] text-[#F2F2F4]">
                  Start a Brief
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-[13px] text-[#6B6B76] hover:text-[#F2F2F4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                  aria-label="Close brief drawer"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quiet Text Toggles: Services */}
              <div className="mt-5 sm:mt-6">
                <p className="text-[12px] text-[#6B6B76] mb-2.5 sm:mb-3">Capabilities</p>
                <div className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-2 sm:gap-y-2.5">
                  {SHOWCASES.map((service) => {
                    const active = selectedServices.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        className={`relative pb-1 text-[13px] sm:text-[14px] font-normal transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] ${
                          active
                            ? 'text-[#F2F2F4]'
                            : 'text-[#6B6B76] hover:text-[#B4B4BE]'
                        }`}
                      >
                        <span>{service.title}</span>
                        <span
                          className={`absolute left-0 bottom-0 h-[1px] transition-all duration-300 ${
                            active ? 'w-full bg-[#8B5CF6]' : 'w-0 bg-white/20'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quiet Text Toggles: Engagement Scope */}
              <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.08]">
                <p className="text-[12px] text-[#6B6B76] mb-2.5 sm:mb-3">Engagement Scope</p>
                <div className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-2 sm:gap-y-2.5">
                  {ENGAGEMENT_SCOPES.map((scope) => {
                    const active = selectedScope === scope.id;
                    return (
                      <button
                        key={scope.id}
                        type="button"
                        onClick={() => onSelectScope(active ? null : scope.id)}
                        className={`relative pb-1 text-[13px] sm:text-[14px] font-normal transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] ${
                          active
                            ? 'text-[#F2F2F4]'
                            : 'text-[#6B6B76] hover:text-[#B4B4BE]'
                        }`}
                      >
                        <span>{scope.title}</span>
                        <span
                          className={`absolute left-0 bottom-0 h-[1px] transition-all duration-300 ${
                            active ? 'w-full bg-[#8B5CF6]' : 'w-0 bg-white/20'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Underline Inputs */}
              <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.08] space-y-4 sm:space-y-5">
                <div>
                  <label
                    htmlFor="brief-business-input"
                    className="block text-[12px] text-[#6B6B76] mb-1"
                  >
                    Your Name / Business
                  </label>
                  <input
                    id="brief-business-input"
                    type="text"
                    value={nameOrBusiness}
                    onChange={(e) => setNameOrBusiness(e.target.value)}
                    placeholder="e.g. Atelier Nove"
                    className="w-full bg-transparent py-1.5 border-b border-white/[0.12] focus:border-[#8B5CF6] text-[15px] text-[#F2F2F4] placeholder-[#6B6B76]/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-handle-input"
                    className="block text-[12px] text-[#6B6B76] mb-1"
                  >
                    Instagram Handle (optional)
                  </label>
                  <input
                    id="brief-handle-input"
                    type="text"
                    value={instagramHandle}
                    onChange={(e) => setInstagramHandle(e.target.value)}
                    placeholder="@yourbrand"
                    className="w-full bg-transparent py-1.5 border-b border-white/[0.12] focus:border-[#8B5CF6] text-[15px] text-[#F2F2F4] placeholder-[#6B6B76]/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-notes-input"
                    className="block text-[12px] text-[#6B6B76] mb-1"
                  >
                    What are we creating?
                  </label>
                  <textarea
                    id="brief-notes-input"
                    rows={2}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Share your goals, timeline, or visual direction..."
                    className="w-full bg-transparent py-1.5 border-b border-white/[0.12] focus:border-[#8B5CF6] text-[15px] text-[#F2F2F4] placeholder-[#6B6B76]/50 focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Inline feedback toast */}
              {copiedState && (
                <p className="mt-4 text-[13px] text-[#8B5CF6]">
                  {copiedState === 'ig'
                    ? 'Brief copied — paste directly in Instagram DM.'
                    : 'Brief copied to clipboard.'}
                </p>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 sm:mt-8 pt-5 border-t border-white/[0.08] space-y-3">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="w-full py-3.5 px-5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[14px] font-normal tracking-[-0.01em] transition-colors cursor-pointer flex items-center justify-between focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <span>Send on WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleInstagramDM}
                  className="py-3 px-4 border border-white/[0.12] hover:border-[#8B5CF6] text-[#F2F2F4] text-[13px] font-normal transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                >
                  <span>DM on Instagram</span>
                  <span aria-hidden="true">↗</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="py-3 px-4 border border-white/[0.12] hover:border-white/30 text-[#F2F2F4] text-[13px] font-normal transition-colors cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6]"
                >
                  {copiedState === 'copy' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#8B5CF6]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6B6B76]" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
