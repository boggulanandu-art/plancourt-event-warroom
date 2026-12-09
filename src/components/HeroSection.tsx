import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  IndianRupee,
  Play,
  Scale,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import type { EventBrief, EventPlan, ValidationReport } from '../lib/types';
import { formatInr, sumBudget } from '../lib/validator';
import { AnimatedInr, SparkleAccent } from './DreamscapeMotion';

interface HeroSectionProps {
  onStartDemoPreset: (preset: 'college-fest' | 'workshop') => void;
  onJumpToForm: () => void;
  activeBrief?: EventBrief | null;
  activePlan?: EventPlan | null;
  activeValidation?: ValidationReport | null;
  isWhatIfActive?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartDemoPreset,
  onJumpToForm,
  activeBrief,
  activePlan,
  activeValidation,
  isWhatIfActive = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 20 });

  const depthBackX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const depthBackY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const depthMidX = useTransform(smoothX, [-1, 1], [8, -8]);
  const depthMidY = useTransform(smoothY, [-1, 1], [6, -6]);
  const depthFrontX = useTransform(smoothX, [-1, 1], [15, -15]);
  const depthFrontY = useTransform(smoothY, [-1, 1], [11, -11]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    rawX.set(nx);
    rawY.set(ny);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const hasLiveTrial = Boolean(activeBrief && activePlan && activeValidation);
  const activeTotal = activePlan ? sumBudget(activePlan.budget) : 0;
  const passedChecksCount = activeValidation
    ? activeValidation.checks.filter((c) => c.status === 'PASS').length
    : 0;
  const totalChecksCount = activeValidation ? activeValidation.checks.length : 8;
  const isApproved = activeValidation?.verdict === 'APPROVED';

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E6D8C3] overflow-hidden bg-gradient-to-b from-[#FFF9F0] via-[#FFF9F0] to-[#F5EBD8]/45"
    >
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Editorial Headline + Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h1
                className="font-display font-bold tracking-tight text-[#342B28] leading-[1.06]"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)', textWrap: 'balance' }}
              >
                <span className="block overflow-hidden pb-0.5">
                  <motion.span
                    className="block"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Your event plan goes
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.58, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
                  >
                    on trial{' '}
                    <span className="italic font-semibold text-[#5E489C]">
                      before you
                    </span>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block italic font-semibold text-[#5E489C]"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.62, delay: 0.17, ease: [0.16, 1, 0.3, 1] }}
                  >
                    spend a single rupee.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[#5C4E49] leading-relaxed max-w-xl"
              >
                Three specialized planning agents — Mastermind, Workhorse, and Devil&apos;s
                Advocate — collaborate in a simulated multi-agent engine to strategize, construct,
                challenge, and verify every rupee and minute before your event begins.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartDemoPreset('college-fest')}
                  className="dream-btn-glow inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-[#342B28] text-[#FFF9F0] text-sm font-semibold hover:bg-[#463A36] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#342B28]"
                >
                  <Play className="w-4 h-4 fill-current text-[#E8C98A]" />
                  Start Demo Trial
                </button>

                <button
                  type="button"
                  onClick={onJumpToForm}
                  className="dream-btn-glow inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#FFFCF7] border border-[#E6D8C3] text-[#342B28] text-sm font-semibold hover:bg-[#F5EBD8]/70 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#342B28]"
                >
                  Plan Custom Event
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Instant Judge Demo Presets */}
              <div className="pt-2">
                <p className="text-xs font-medium text-[#63544F] mb-2.5">
                  Instant simulated demonstrations (customizable below for any event)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => onStartDemoPreset('college-fest')}
                    className="dream-card-hover group text-left p-4 rounded-2xl bg-[#FFFCF7] border border-[#C8B6FF]/70 hover:border-[#9A7FF0]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-[#342B28]">
                        Demo 1 · College Fest
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#63544F] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>
                    <p className="text-xs text-[#63544F] font-mono-tabular">
                      Budget ₹50,000 · 200 guests
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartDemoPreset('workshop')}
                    className="dream-card-hover group text-left p-4 rounded-2xl bg-[#FFFCF7] border border-[#B9DDF2] hover:border-[#7BBCE3]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-[#342B28]">
                        Demo 2 · Workshop
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#63544F] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>
                    <p className="text-xs text-[#63544F] font-mono-tabular">
                      Budget ₹15,000 · 60 guests
                    </p>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Layered 3D-Inspired Collaborative Stage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[560px] py-4 sm:px-6">
              {/* Back Depth Layer: Orbiting Halo & Drifting Pastel 3D Clay Geometry */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: depthBackX, y: depthBackY }}
                className="pointer-events-none hidden sm:block absolute inset-0"
              >
                <div className="animate-orbit-slow absolute inset-4 rounded-full border border-dashed border-[#E8C98A]/75">
                  <span className="absolute -top-1.5 left-1/2 w-3.5 h-3.5 rounded-full bg-[#C8B6FF] shadow-[0_0_12px_rgba(200,182,255,0.85)]" />
                  <span className="absolute -bottom-1.5 left-1/2 w-3.5 h-3.5 rounded-full bg-[#FFBFA3] shadow-[0_0_12px_rgba(255,191,163,0.85)]" />
                  <span className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-[#B9DDF2] shadow-[0_0_10px_rgba(185,221,242,0.85)]" />
                </div>

                {/* Soft-3D pastel clay shapes */}
                <div
                  className="animate-float-slow absolute -top-4 right-12 w-10 h-10 rounded-full shadow-[inset_-3px_-5px_10px_rgba(45,100,132,0.18),0_10px_22px_rgba(52,43,40,0.08)]"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 28%, #FFF9F0 0%, #B9DDF2 65%, #8EC2E2 100%)',
                  }}
                />
                <div
                  className="animate-float-reverse absolute top-1/2 -left-4 w-8 h-14 rounded-full -rotate-12 shadow-[inset_-3px_-5px_10px_rgba(94,72,156,0.18),0_10px_22px_rgba(52,43,40,0.08)]"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 25%, #FFF9F0 0%, #C8B6FF 66%, #AC94F4 100%)',
                  }}
                />
                <div
                  className="animate-float-medium absolute bottom-12 -right-3 w-9 h-9 rounded-full shadow-[inset_-3px_-4px_8px_rgba(60,110,71,0.18),0_8px_18px_rgba(52,43,40,0.07)]"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #FFF9F0 0%, #C9DDBB 68%, #A8C796 100%)',
                  }}
                />
              </motion.div>

              <SparkleAccent
                className="hidden sm:block w-5 h-5 absolute top-1 right-10 z-30"
                color="#E8C98A"
              />
              <SparkleAccent
                className="hidden sm:block w-4 h-4 absolute bottom-16 left-2 z-30"
                color="#C8B6FF"
              />

              {/* Mid-Depth Sculptural 3D Centerpiece Frame */}
              <motion.div
                style={prefersReducedMotion ? undefined : { x: depthMidX, y: depthMidY }}
                className="relative z-10 rounded-[28px] overflow-hidden border border-[#E6D8C3] bg-[#FFFCF7] shadow-[0_20px_50px_rgba(52,43,40,0.09)] aspect-[4/3]"
              >
                {!imgFailed ? (
                  <img
                    src="/src/assets/images/ivory_dreamscape_centerpiece_1796790271406.jpg"
                    alt="Sculptural pastel forms in lavender, peach, powder blue and brushed gold representing three collaborating event planning agents"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#C8B6FF]/30 via-[#FFF9F0] to-[#B9DDF2]/35 flex flex-col items-center justify-center p-8 text-center">
                    <Scale className="w-12 h-12 text-[#342B28] mb-3" />
                    <p className="font-display text-lg font-semibold text-[#342B28]">
                      PlanCourt Event War Room
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Card 1: Top-Left Floating Agent Card (Live Event OR Conceptual Preview) */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: depthMidX, y: depthMidY }}
                className="hidden sm:block pointer-events-none absolute -top-2 -left-2 z-20"
              >
                <div className="animate-float-slow p-3.5 rounded-2xl bg-[#FFFCF7]/94 backdrop-blur-md border border-[#C8B6FF] shadow-[0_12px_28px_rgba(52,43,40,0.08)] max-w-[225px]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#342B28]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C8B6FF]" />
                      Mastermind · Plan
                    </span>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#C8B6FF]/28 text-[#493482]">
                      {hasLiveTrial ? 'Live Trial' : 'Illustrative'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5C4E49] leading-snug">
                    {hasLiveTrial && activeBrief
                      ? `${activeBrief.eventName} · ${activeBrief.guests} guests`
                      : 'Sets guest ceiling & 5% emergency reserve guardrail'}
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Top-Right Floating Devil's Advocate Card */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: depthFrontX, y: depthFrontY }}
                className="hidden sm:block pointer-events-none absolute top-5 -right-3 z-30"
              >
                <div className="animate-float-reverse p-3.5 rounded-2xl bg-[#FFFCF7]/94 backdrop-blur-md border border-[#E8C98A] shadow-[0_14px_32px_rgba(52,43,40,0.1)] max-w-[235px]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#8C5B12]">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Devil&apos;s Advocate
                    </span>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#E8C98A]/35 text-[#6F480E]">
                      {hasLiveTrial ? (isWhatIfActive ? 'What-If Audit' : 'Audit Stage') : 'Illustrative'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#342B28] leading-snug">
                    {hasLiveTrial && activeValidation
                      ? activeValidation.overspendInr > 0
                        ? `Deficit flagged: ${formatInr(activeValidation.overspendInr)} over ceiling`
                        : `${activeValidation.scheduleConflictCount} schedule conflicts detected`
                      : 'Hunts overspends, slot collisions & missing backups'}
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Bottom-Left Floating Workhorse Visual Builder Card */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: depthMidX, y: depthMidY }}
                className="hidden sm:block pointer-events-none absolute -bottom-2 -left-2 z-20"
              >
                <div className="animate-float-medium p-3.5 rounded-2xl bg-[#FFFCF7]/94 backdrop-blur-md border border-[#B9DDF2] shadow-[0_12px_28px_rgba(52,43,40,0.08)] w-[224px]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#342B28] mb-2">
                    <span className="flex items-center gap-1">
                      <IndianRupee className="w-3 h-3 text-[#2D6484]" />
                      {hasLiveTrial ? 'Active Budget' : 'Workhorse Model'}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#2D6484]">
                      {hasLiveTrial ? <AnimatedInr value={activeTotal} /> : '7 Categories'}
                    </span>
                  </div>
                  <div className="flex items-end gap-1.5 h-8">
                    <div className="flex-1 rounded-t-md bg-[#C8B6FF] h-[82%]" />
                    <div className="flex-1 rounded-t-md bg-[#B9DDF2] h-[56%]" />
                    <div className="flex-1 rounded-t-md bg-[#C9DDBB] h-[46%]" />
                    <div className="flex-1 rounded-t-md bg-[#FFBFA3] h-[34%]" />
                    <div className="flex-1 rounded-t-md bg-[#E8C98A] h-[24%]" />
                  </div>
                  <p className="text-[10px] text-[#63544F] mt-1.5">
                    {hasLiveTrial && activePlan
                      ? `Reserve: ${formatInr(activePlan.budget.emergencyReserve)} (5%)`
                      : 'Illustrative Preview · INR Allocation'}
                  </p>
                </div>
              </motion.div>

              {/* Card 4: Bottom-Right Floating Verdict / Verification Card (Live Verdict OR Concept) */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: depthFrontX, y: depthFrontY }}
                className="hidden sm:block pointer-events-none absolute -bottom-2 -right-1 z-30"
              >
                <div
                  className={`animate-float-slow flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#FFFCF7]/95 backdrop-blur-md border shadow-[0_14px_30px_rgba(52,43,40,0.09)] ${
                    hasLiveTrial
                      ? isApproved
                        ? 'border-[#8FB87B]'
                        : 'border-[#E88B65]'
                      : 'border-[#C9DDBB]'
                  }`}
                >
                  {hasLiveTrial && !isApproved ? (
                    <ShieldAlert className="w-4 h-4 text-[#A83E2B]" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#3C6E47]" />
                  )}
                  <div className="text-xs">
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-[#342B28]">
                        {hasLiveTrial ? 'Active Verdict' : '8-Check Engine'}
                      </p>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          hasLiveTrial
                            ? isApproved
                              ? 'bg-[#C9DDBB]/45 text-[#2E5837]'
                              : 'bg-[#FFBFA3]/45 text-[#8F3120]'
                            : 'bg-[#C9DDBB]/45 text-[#2E5837]'
                        }`}
                      >
                        {hasLiveTrial ? activeValidation?.verdict : 'Illustrative'}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] font-mono-tabular ${
                        hasLiveTrial && !isApproved ? 'text-[#8F3120]' : 'text-[#3C6E47]'
                      }`}
                    >
                      {hasLiveTrial
                        ? `${passedChecksCount}/${totalChecksCount} checks passed`
                        : 'Code-verified before spend'}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-4 text-center px-2">
              <p className="text-xs font-semibold text-[#5E489C] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E8C98A]" />
                Three-Agent Collaboration Stage
              </p>
              <p className="text-xs text-[#63544F] mt-0.5">
                Mastermind strategizes · Workhorse builds · Devil&apos;s Advocate audits
              </p>
            </div>

            {/* Mobile-only compact summary cards */}
            <div className="sm:hidden mt-4 grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-[#FFFCF7] border border-[#C8B6FF] text-xs">
                <p className="font-semibold text-[#342B28] flex items-center gap-1.5">
                  <IndianRupee className="w-3.5 h-3.5 text-[#5E489C]" />
                  5% Reserve Rule
                </p>
                <p className="text-[#63544F] mt-0.5">Stops deficits early</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FFFCF7] border border-[#C9DDBB] text-xs">
                <p className="font-semibold text-[#342B28] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#3C6E47]" />
                  8-Check Audit
                </p>
                <p className="text-[#63544F] mt-0.5">Zero slot overlaps</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 3-Agent Collaboration Strip with Animated Glowing Signal */}
        <div className="relative mt-12">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 64"
            preserveAspectRatio="none"
            className="hidden md:block pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-14 z-0"
            fill="none"
          >
            <defs>
              <linearGradient id="heroAgentLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C8B6FF" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#7BBCE3" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FFBFA3" stopOpacity="0.9" />
              </linearGradient>
              <filter id="softGlowHero" x="-10%" y="-40%" width="120%" height="180%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M210 32 C 340 10, 440 10, 600 32 C 760 54, 860 54, 990 32"
              stroke="url(#heroAgentLine)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              filter="url(#softGlowHero)"
            />
            <motion.circle
              cx="210"
              cy="32"
              r="5"
              fill="#E8C98A"
              stroke="#342B28"
              strokeWidth="1"
              initial={{ x: 0, opacity: 0.9 }}
              animate={{ x: [0, 390, 780, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35 }}
              className="dream-card-hover flex items-center gap-4 p-4 rounded-2xl bg-[#FFFCF7]/95 backdrop-blur-sm border border-[#C8B6FF]/85 shadow-[0_8px_22px_rgba(200,182,255,0.18)]"
            >
              <img
                src="/src/assets/images/agent_mastermind_portrait_1796788346247.jpg"
                alt="Mastermind strategist emblem"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-xl object-cover border border-[#E6D8C3] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#5E489C]">Agent 1 · Strategist</p>
                <h2 className="font-display text-lg font-bold text-[#342B28]">Mastermind</h2>
                <p className="text-xs text-[#63544F] line-clamp-2">
                  Breaks down guest &amp; INR constraints into structured execution pillars.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="dream-card-hover flex items-center gap-4 p-4 rounded-2xl bg-[#FFFCF7]/95 backdrop-blur-sm border border-[#B9DDF2] shadow-[0_8px_22px_rgba(185,221,242,0.22)]"
            >
              <img
                src="/src/assets/images/agent_workhorse_portrait_1796788346365.jpg"
                alt="Workhorse builder emblem"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-xl object-cover border border-[#E6D8C3] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#2D6484]">Agent 2 · Builder</p>
                <h2 className="font-display text-lg font-bold text-[#342B28]">Workhorse</h2>
                <p className="text-xs text-[#63544F] line-clamp-2">
                  Constructs 7-category budgets, timelines, checklists, and revisions.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="dream-card-hover flex items-center gap-4 p-4 rounded-2xl bg-[#FFFCF7]/95 backdrop-blur-sm border border-[#FFBFA3] shadow-[0_8px_22px_rgba(255,191,163,0.22)]"
            >
              <img
                src="/src/assets/images/agent_advocate_portrait_1796788345830.jpg"
                alt="Devil's Advocate auditor emblem"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-xl object-cover border border-[#E6D8C3] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#A83E2B]">Agent 3 · Auditor</p>
                <h2 className="font-display text-lg font-bold text-[#342B28]">Devil&apos;s Advocate</h2>
                <p className="text-xs text-[#63544F] line-clamp-2">
                  Hunts overspends, overlapping schedules, and missing backups (max 2 rounds).
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
