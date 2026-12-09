import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

interface TopNavProps {
  activeSection: string;
  onStartDemo: () => void;
  hasActiveTrial: boolean;
}

const NAV_LINKS = [
  { id: 'create-event', label: 'Create Event' },
  { id: 'live-courtroom', label: 'Live Courtroom' },
  { id: 'caught-and-fixed', label: 'Caught & Fixed' },
  { id: 'event-dashboard', label: 'Dashboard' },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onStartDemo,
  hasActiveTrial,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9F0]/90 backdrop-blur-md border-b border-[#E6D8C3]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Editorial Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#342B28] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#342B28]"
        >
          PlanCourt
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const disabled = !hasActiveTrial && link.id !== 'create-event';
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#342B28] ${
                  isActive
                    ? 'text-[#342B28] font-semibold'
                    : disabled
                      ? 'text-[#7B6B65] hover:text-[#342B28]'
                      : 'text-[#63544F] hover:text-[#342B28]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C8B6FF] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartDemo}
            className="dream-btn-glow hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-xl bg-[#342B28] text-[#FFF9F0] text-sm font-semibold hover:bg-[#463A36] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#342B28]"
          >
            Start Demo Trial
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E6D8C3] bg-[#FFFCF7] text-[#342B28] hover:bg-[#F5EBD8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E6D8C3] bg-[#FFFCF7] px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'bg-[#C8B6FF]/25 text-[#342B28] font-semibold'
                  : 'text-[#342B28] hover:bg-[#F5EBD8]/60'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartDemo();
              }}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#342B28] text-[#FFF9F0] text-sm font-semibold hover:bg-[#463A36]"
            >
              Start Demo Trial
            </button>
          </div>
        </div>
      )}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#C8B6FF] via-[#E8C98A] to-[#B9DDF2]"
      />
    </header>
  );
};
