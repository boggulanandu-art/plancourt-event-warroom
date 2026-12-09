import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FastForward,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { AgentId, AgentStatus, TrialResult } from '../lib/types';
import { formatInr, sumBudget } from '../lib/validator';
import {
  AnimatedInr,
  SparkleAccent,
  TypingIndicator,
  type WorkflowNotificationState,
} from './DreamscapeMotion';

interface LiveCourtroomProps {
  trial: TrialResult;
  onNotificationChange?: (state: WorkflowNotificationState | null) => void;
}

const WORKFLOW_STAGES = [
  'Mastermind',
  'Workhorse',
  "Devil's Advocate",
  'Objections',
  'Workhorse Corrections',
  'Final Verdict',
];

function getAgentAccent(agent: AgentId) {
  if (agent === 'mastermind') {
    return {
      dotColor: '#C8B6FF',
      ringHex: '#5E489C',
      glowShadow: '0 18px 44px rgba(200, 182, 255, 0.45), 0 0 0 2px #C8B6FF',
      softBg: 'bg-[#C8B6FF]/22',
      border: 'border-[#9A7FF0]',
      text: 'text-[#5E489C]',
      image: '/src/assets/images/agent_mastermind_portrait_1796788346247.jpg',
      role: 'Strategist',
      name: 'Mastermind',
    };
  }
  if (agent === 'workhorse') {
    return {
      dotColor: '#B9DDF2',
      ringHex: '#2D6484',
      glowShadow: '0 18px 44px rgba(185, 221, 242, 0.5), 0 0 0 2px #7BBCE3',
      softBg: 'bg-[#B9DDF2]/28',
      border: 'border-[#7BBCE3]',
      text: 'text-[#2D6484]',
      image: '/src/assets/images/agent_workhorse_portrait_1796788346365.jpg',
      role: 'Builder',
      name: 'Workhorse',
    };
  }
  return {
    dotColor: '#FFBFA3',
    ringHex: '#A83E2B',
    glowShadow: '0 18px 44px rgba(255, 191, 163, 0.5), 0 0 0 2px #E88B65',
    softBg: 'bg-[#FFBFA3]/28',
    border: 'border-[#E88B65]',
    text: 'text-[#A83E2B]',
    image: '/src/assets/images/agent_advocate_portrait_1796788345830.jpg',
    role: 'Auditor',
    name: "Devil's Advocate",
  };
}

export const LiveCourtroom: React.FC<LiveCourtroomProps> = ({
  trial,
  onNotificationChange,
}) => {
  const totalSteps = trial.timelineSteps.length;
  const [visibleStepCount, setVisibleStepCount] = useState<number>(totalSteps);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [expandedStrategy, setExpandedStrategy] = useState<boolean>(true);
  const [selectedObjectionId, setSelectedObjectionId] = useState<string | null>(
    trial.objections[0]?.id ?? null
  );

  useEffect(() => {
    setVisibleStepCount(1);
    setIsPlaying(true);
    setSelectedObjectionId(trial.objections[0]?.id ?? null);
  }, [trial.id]);

  useEffect(() => {
    if (!isPlaying) return;
    if (visibleStepCount >= totalSteps) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleStepCount((prev) => Math.min(totalSteps, prev + 1));
    }, 700);
    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleStepCount, totalSteps]);

  const currentStep = trial.timelineSteps[Math.max(0, visibleStepCount - 1)];
  const playbackComplete = visibleStepCount >= totalSteps;

  useEffect(() => {
    if (!onNotificationChange || !currentStep) return;
    if (playbackComplete) {
      onNotificationChange({
        id: `${trial.id}-verdict-${trial.finalValidation.verdict}`,
        stage: 'verdict',
        title: `Final Verdict: ${trial.finalValidation.verdict}`,
        detail: trial.finalValidation.verdictSummary,
        verdict: trial.finalValidation.verdict,
      });
      return;
    }

    if (currentStep.agent === 'mastermind') {
      onNotificationChange({
        id: `${trial.id}-${currentStep.id}`,
        stage: 'planning',
        title: 'Mastermind — Planning',
        detail: currentStep.headline,
      });
    } else if (currentStep.agent === 'workhorse' && currentStep.round === 0) {
      onNotificationChange({
        id: `${trial.id}-${currentStep.id}`,
        stage: 'building',
        title: 'Workhorse — Building',
        detail: currentStep.headline,
      });
    } else if (currentStep.agent === 'advocate' && currentStep.status === 'Objecting') {
      onNotificationChange({
        id: `${trial.id}-${currentStep.id}`,
        stage: 'objection',
        title: 'Objection Detected',
        detail: currentStep.headline,
      });
    } else if (currentStep.agent === 'workhorse' && currentStep.round >= 1) {
      onNotificationChange({
        id: `${trial.id}-${currentStep.id}`,
        stage: 'correction',
        title: 'Correction Applied',
        detail: currentStep.headline,
      });
    } else {
      onNotificationChange({
        id: `${trial.id}-${currentStep.id}`,
        stage: 'reviewing',
        title: "Devil's Advocate — Reviewing",
        detail: currentStep.headline,
      });
    }
  }, [currentStep, playbackComplete, trial.id, trial.finalValidation.verdict, trial.finalValidation.verdictSummary, onNotificationChange]);

  const getStatusForAgent = (agent: AgentId): AgentStatus => {
    if (playbackComplete) {
      if (agent === 'advocate') {
        return trial.finalValidation.verdict === 'APPROVED' ? 'Approved' : 'Needs Revision';
      }
      return 'Approved';
    }
    const visibleSteps = trial.timelineSteps.slice(0, visibleStepCount);
    const lastForAgent = [...visibleSteps].reverse().find((s) => s.agent === agent);
    if (!lastForAgent) return 'Waiting';
    if (currentStep?.agent === agent) return lastForAgent.status;
    return agent === 'advocate' ? 'Reviewing' : 'Working';
  };

  const activeWorkflowStageIndex = (() => {
    if (playbackComplete) return 5;
    if (!currentStep) return 0;
    if (currentStep.agent === 'mastermind') return 0;
    if (currentStep.agent === 'workhorse' && currentStep.round === 0) return 1;
    if (currentStep.agent === 'advocate' && currentStep.status === 'Objecting') return 3;
    if (currentStep.agent === 'workhorse' && currentStep.round >= 1) return 4;
    if (currentStep.status === 'Approved' || currentStep.status === 'Needs Revision') return 5;
    return 2;
  })();

  const isCorrectionPhase =
    !playbackComplete && (activeWorkflowStageIndex === 3 || activeWorkflowStageIndex === 4);

  const activeRound = playbackComplete
    ? trial.roundsUsed
    : Math.max(0, currentStep?.round ?? 0);

  const selectedObjection =
    trial.objections.find((o) => o.id === selectedObjectionId) ?? trial.objections[0];

  const initialSpend = sumBudget(trial.initialPlan.budget);
  const finalSpend = sumBudget(trial.finalPlan.budget);
  const workhorseDisplayedSpend =
    playbackComplete || (currentStep?.agent === 'workhorse' && currentStep.round >= 1)
      ? finalSpend
      : initialSpend;

  const handleReplay = () => {
    setVisibleStepCount(1);
    setIsPlaying(true);
  };

  const handleSkip = () => {
    setIsPlaying(false);
    setVisibleStepCount(totalSteps);
  };

  return (
    <section
      id="live-courtroom"
      className="relative z-10 py-14 sm:py-20 border-t border-[#E6D8C3] bg-gradient-to-b from-[#FFF9F0] via-[#FBF3E4]/85 to-[#F5EBD8]/55"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header + Floating Status & Active Spend Badges */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5E489C]">
              <SparkleAccent className="w-3.5 h-3.5" color="#E8C98A" />
              <span>
                {trial.demoPresetId
                  ? 'SIMULATED DEMONSTRATION · Preset Showcase'
                  : 'SIMULATED MULTI-AGENT TRIAL · Custom Event Brief'}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#342B28]">
              Live Courtroom: {trial.brief.eventName}
            </h2>
            <p className="text-sm text-[#63544F] font-mono-tabular">
              {trial.brief.eventType} · {trial.brief.eventDate} · {formatInr(trial.brief.budgetInr)} ·{' '}
              {trial.brief.guests} guests · Correction Round {activeRound} of {trial.maxRounds}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Floating Active Budget Indicator */}
            <div className="animate-float-slow hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFCF7]/95 backdrop-blur-md border border-[#E8C98A] text-xs font-semibold text-[#342B28] shadow-[0_8px_20px_rgba(52,43,40,0.06)]">
              <span>Total Allocated:</span>
              <AnimatedInr value={workhorseDisplayedSpend} className="text-[#5E489C]" />
            </div>

            {/* Live Verdict / Phase Badge */}
            <AnimatePresence mode="wait">
              {playbackComplete ? (
                <motion.span
                  key={trial.finalValidation.verdict}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold shadow-sm ${
                    trial.finalValidation.verdict === 'APPROVED'
                      ? 'bg-[#C9DDBB]/45 text-[#2E5837] border-[#8FB87B]'
                      : 'bg-[#FFBFA3]/45 text-[#8F3120] border-[#E88B65]'
                  }`}
                >
                  {trial.finalValidation.verdict === 'APPROVED' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <ShieldAlert className="w-3.5 h-3.5" />
                  )}
                  {trial.finalValidation.verdict}
                </motion.span>
              ) : (
                <motion.span
                  key="deliberating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#C8B6FF]/25 border border-[#C8B6FF] text-xs font-semibold text-[#5E489C]"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  {isCorrectionPhase ? 'Correction Cycle' : 'Live Trial'}
                </motion.span>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={handleReplay}
              className="dream-btn-glow inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#FFFCF7] border border-[#E6D8C3] text-xs font-semibold text-[#342B28] hover:bg-[#F5EBD8]/70 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Trial
            </button>
            {!playbackComplete && (
              <button
                type="button"
                onClick={handleSkip}
                className="dream-btn-glow inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#342B28] text-[#FFF9F0] text-xs font-semibold hover:bg-[#463A36] whitespace-nowrap"
              >
                <FastForward className="w-3.5 h-3.5 text-[#E8C98A]" />
                Show Full Result
              </button>
            )}
          </div>
        </motion.div>

        {/* 6-Step Courtroom Pipeline Bar */}
        <div className="p-3.5 rounded-2xl bg-[#FFFCF7]/92 backdrop-blur-sm border border-[#E6D8C3] shadow-[0_6px_22px_rgba(52,43,40,0.04)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const reached = idx <= activeWorkflowStageIndex;
              const isCurrent = idx === activeWorkflowStageIndex && !playbackComplete;
              return (
                <motion.div
                  key={stage}
                  animate={{
                    scale: isCurrent ? 1.02 : 1,
                  }}
                  transition={{ duration: 0.22 }}
                  className={`relative flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors duration-200 ${
                    isCurrent
                      ? 'bg-[#342B28] text-[#FFF9F0] border-[#342B28] shadow-[0_8px_18px_rgba(52,43,40,0.16)]'
                      : reached
                        ? 'bg-[#F5EBD8]/80 text-[#342B28] border-[#E8C98A]'
                        : 'bg-[#FFFCF7] text-[#7B6B65] border-[#E6D8C3]'
                  }`}
                >
                  <span className="font-mono-tabular opacity-75">0{idx + 1}</span>
                  <span className="truncate">{stage}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Curved Overhead Workflow Path + Return Correction Arc (Desktop) */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 44"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-10 -mb-2 pointer-events-none"
            fill="none"
          >
            <defs>
              <linearGradient id="courtFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C8B6FF" />
                <stop offset="50%" stopColor="#7BBCE3" />
                <stop offset="100%" stopColor="#FFBFA3" />
              </linearGradient>
            </defs>
            {/* Forward curve: Mastermind -> Workhorse -> Devil's Advocate */}
            <path
              d="M150 38 C 280 6, 420 6, 550 38 C 680 6, 820 6, 950 38"
              stroke="url(#courtFlowGrad)"
              strokeWidth="2.5"
              strokeDasharray="6 5"
              opacity={playbackComplete ? 0.45 : 0.9}
            />
            {/* Highlighted return correction loop arc: Devil's Advocate -> Workhorse */}
            <motion.path
              d="M950 38 C 820 42, 680 42, 550 38"
              stroke="#E88B65"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.25 }}
              animate={{
                pathLength: isCorrectionPhase || playbackComplete ? 1 : 0.2,
                opacity: isCorrectionPhase ? 1 : playbackComplete ? 0.55 : 0.2,
              }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            />
            {!playbackComplete && (
              <motion.circle
                cx="150"
                cy="38"
                r="5"
                fill={isCorrectionPhase ? '#FFBFA3' : '#C8B6FF'}
                stroke="#342B28"
                strokeWidth="1.2"
                initial={{ x: 0 }}
                animate={{
                  x:
                    currentStep?.agent === 'mastermind'
                      ? 0
                      : currentStep?.agent === 'workhorse'
                        ? 400
                        : 800,
                }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </svg>

          {/* Three Collaborating Agents with Glow, Scale, Animated Status & Typing Indicators */}
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
            {(['mastermind', 'workhorse', 'advocate'] as AgentId[]).map((agentId, index) => {
              const meta = getAgentAccent(agentId);
              const status = getStatusForAgent(agentId);
              const isSpeaking = !playbackComplete && currentStep?.agent === agentId;
              const isObjecting = status === 'Objecting' || status === 'Needs Revision';

              const latestMessage =
                trial.timelineSteps
                  .slice(0, visibleStepCount)
                  .reverse()
                  .find((s) => s.agent === agentId)?.headline ?? 'Awaiting upstream handoff...';

              return (
                <React.Fragment key={agentId}>
                  <motion.div
                    layout
                    animate={{
                      scale: isSpeaking ? 1.025 : 1,
                      y: isSpeaking ? -4 : 0,
                    }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    style={isSpeaking ? { boxShadow: meta.glowShadow } : undefined}
                    className={`dream-card-hover lg:col-span-3 p-5 rounded-[22px] bg-[#FFFCF7] border transition-colors duration-200 ${
                      isSpeaking ? meta.border : 'border-[#E6D8C3] shadow-[0_8px_24px_rgba(52,43,40,0.05)]'
                    } flex flex-col justify-between gap-4`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2.5 mb-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <motion.div
                            animate={
                              isObjecting
                                ? { rotate: [-3, 3, -2, 2, 0] }
                                : isSpeaking
                                  ? { scale: [1, 1.08, 1] }
                                  : { scale: 1 }
                            }
                            transition={{
                              duration: 0.55,
                              repeat: isSpeaking ? Infinity : 0,
                              repeatDelay: 1.1,
                            }}
                            className={`relative rounded-xl p-0.5 ${
                              status === 'Approved' ? 'ring-2 ring-[#C9DDBB] ring-offset-1' : ''
                            }`}
                            style={
                              isSpeaking
                                ? { boxShadow: `0 0 0 3px ${meta.dotColor}` }
                                : undefined
                            }
                          >
                            <img
                              src={meta.image}
                              alt={`${meta.name} portrait`}
                              referrerPolicy="no-referrer"
                              className="w-11 h-11 rounded-[10px] object-cover border border-[#E6D8C3] shrink-0"
                            />
                          </motion.div>
                          <div className="min-w-0">
                            <p className={`text-xs font-semibold ${meta.text}`}>{meta.role}</p>
                            <h3 className="font-display text-base font-bold text-[#342B28] whitespace-nowrap">
                              {meta.name}
                            </h3>
                          </div>
                        </div>

                        <AnimatePresence mode="popLayout">
                          <motion.span
                            key={status}
                            initial={{ opacity: 0, y: -4, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.92 }}
                            transition={{ duration: 0.2 }}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-lg border whitespace-nowrap shrink-0 ${
                              status === 'Approved'
                                ? 'bg-[#C9DDBB]/40 text-[#2E5837] border-[#C9DDBB]'
                                : isObjecting
                                  ? 'bg-[#FFBFA3]/45 text-[#8F3120] border-[#FFBFA3]'
                                  : status === 'Waiting'
                                    ? 'bg-[#F5EBD8]/60 text-[#63544F] border-[#E6D8C3]'
                                    : `${meta.softBg} text-[#342B28] ${meta.border}`
                            }`}
                          >
                            {status}
                          </motion.span>
                        </AnimatePresence>
                      </div>

                      {agentId === 'mastermind' && (
                        <div className="space-y-2.5 text-sm text-[#5C4E49]">
                          <p className="leading-relaxed text-[#342B28] font-medium">
                            {trial.strategy.summary}
                          </p>
                          <div className="p-2.5 rounded-xl bg-[#C8B6FF]/16 border border-[#C8B6FF]/45 space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-[#493482]">
                              <span>Strategy Pillars</span>
                              <span>{trial.strategy.strategicPillars.length} rules</span>
                            </div>
                            <div className="space-y-1">
                              {trial.strategy.strategicPillars.slice(0, 2).map((pillar, pIdx) => (
                                <motion.div
                                  key={pIdx}
                                  initial={{ opacity: 0.6, x: -4 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.35, delay: pIdx * 0.1 }}
                                  className="text-[11px] text-[#342B28] truncate"
                                >
                                  • {pillar}
                                </motion.div>
                              ))}
                            </div>
                          </div>
                          <p className="text-xs leading-relaxed">
                            Target cap:{' '}
                            <span className="font-mono-tabular font-semibold text-[#342B28]">
                              {formatInr(trial.strategy.budgetCapPerGuest)}/guest
                            </span>{' '}
                            · 5% Reserve:{' '}
                            <span className="font-mono-tabular font-semibold text-[#342B28]">
                              {formatInr(trial.strategy.recommendedReserveInr)}
                            </span>
                          </p>
                        </div>
                      )}

                      {agentId === 'workhorse' && (
                        <div className="space-y-2.5 text-sm text-[#5C4E49]">
                          <p className="leading-relaxed text-[#342B28] font-medium">
                            Initial: <AnimatedInr value={initialSpend} /> → Revised:{' '}
                            <AnimatedInr value={workhorseDisplayedSpend} className="text-[#2D6484]" />
                          </p>
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-[#2D6484]">
                              <span>Budget Allocation Alignment</span>
                              <span className="font-mono-tabular">
                                {Math.min(
                                  100,
                                  Math.round(
                                    (workhorseDisplayedSpend / Math.max(1, trial.brief.budgetInr)) * 100
                                  )
                                )}
                                %
                              </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-[#B9DDF2]/30 overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  workhorseDisplayedSpend > trial.brief.budgetInr
                                    ? 'bg-[#E88B65]'
                                    : 'bg-[#2D6484]'
                                }`}
                                animate={{
                                  width: `${Math.min(
                                    100,
                                    Math.round(
                                      (workhorseDisplayedSpend / Math.max(1, trial.brief.budgetInr)) * 100
                                    )
                                  )}%`,
                                }}
                                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                              />
                            </div>
                          </div>
                          <p className="text-xs leading-relaxed">
                            Built {trial.finalPlan.schedule.length} time blocks and{' '}
                            {trial.finalPlan.checklist.length} dated preparation tasks.
                          </p>
                        </div>
                      )}

                      {agentId === 'advocate' && (
                        <div className="space-y-2.5 text-sm text-[#5C4E49]">
                          <p className="leading-relaxed text-[#342B28] font-medium">
                            Raised {trial.objections.length} formal objection
                            {trial.objections.length === 1 ? '' : 's'} across {trial.roundsUsed} review
                            round{trial.roundsUsed === 1 ? '' : 's'}.
                          </p>
                          <div className="relative overflow-hidden p-2.5 rounded-xl bg-[#FFBFA3]/20 border border-[#FFBFA3]/55">
                            {isSpeaking && (
                              <div
                                aria-hidden="true"
                                className="animate-scan-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFF9F0]/75 to-transparent"
                              />
                            )}
                            <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold">
                              <span className="text-[#2E5837]">
                                Resolved: {trial.objections.filter((o) => o.resolved).length}
                              </span>
                              <span
                                className={
                                  trial.objections.some((o) => !o.resolved)
                                    ? 'text-[#A83E2B]'
                                    : 'text-[#63544F]'
                                }
                              >
                                Unresolved: {trial.objections.filter((o) => !o.resolved).length}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs leading-relaxed">
                            Audit verdict:{' '}
                            <span className="font-semibold text-[#342B28]">
                              {trial.finalValidation.verdict}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Live Activity Feed Footer with Typing Indicator when active */}
                    <div className="pt-3 border-t border-[#E6D8C3] flex items-center justify-between gap-2 text-xs text-[#63544F]">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={latestMessage}
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 4 }}
                          transition={{ duration: 0.2 }}
                          className="truncate font-medium text-[#342B28]"
                        >
                          {latestMessage}
                        </motion.span>
                      </AnimatePresence>
                      {isSpeaking && <TypingIndicator color={meta.ringHex} />}
                    </div>
                  </motion.div>

                  {index < 2 && (
                    <div
                      aria-hidden="true"
                      className="lg:col-span-1 flex items-center justify-center py-1 lg:py-0"
                    >
                      <div className="hidden lg:flex items-center justify-center w-full">
                        <svg
                          viewBox="0 0 64 24"
                          className="w-14 h-6 overflow-visible"
                          fill="none"
                        >
                          <path
                            d="M4 12 H54"
                            stroke={
                              isCorrectionPhase && index === 1 ? '#E88B65' : '#D6C6AE'
                            }
                            strokeWidth="2.2"
                            strokeDasharray="4 4"
                          />
                          <motion.circle
                            cx="8"
                            cy="12"
                            r="4.5"
                            fill={index === 0 ? '#C8B6FF' : '#FFBFA3'}
                            stroke="#342B28"
                            strokeWidth="1"
                            initial={{ x: 0 }}
                            animate={{
                              x: isCorrectionPhase && index === 1 ? [44, 0] : [0, 44],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.4,
                              ease: 'linear',
                            }}
                          />
                          <path
                            d="M48 7 L56 12 L48 17"
                            stroke="#342B28"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <ArrowDown className="lg:hidden w-5 h-5 text-[#342B28]" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Sticky Left Storytelling (Brief + Correction Cycle) & Right Objections/Proceedings */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="p-5 rounded-2xl bg-[#FFFCF7] border border-[#C8B6FF]/75 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
            >
              <button
                type="button"
                onClick={() => setExpandedStrategy((prev) => !prev)}
                aria-expanded={expandedStrategy}
                className="w-full flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <p className="text-xs font-semibold text-[#5E489C]">Mastermind Brief</p>
                  <h3 className="font-display text-lg font-bold text-[#342B28]">
                    Task Assignments &amp; Guardrails
                  </h3>
                </div>
                {expandedStrategy ? (
                  <ChevronUp className="w-5 h-5 text-[#63544F]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#63544F]" />
                )}
              </button>

              {expandedStrategy && (
                <div className="mt-4 pt-4 border-t border-[#E6D8C3] space-y-4">
                  <div className="space-y-2">
                    {trial.strategy.taskAssignments.map((task) => (
                      <div
                        key={task.id}
                        className="p-3 rounded-xl bg-[#C8B6FF]/15 border border-[#C8B6FF]/45"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-semibold text-[#342B28]">{task.title}</span>
                          <span className="text-xs font-semibold text-[#5E489C] shrink-0">
                            {task.priority}
                          </span>
                        </div>
                        <p className="text-xs text-[#5C4E49]">{task.rationale}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#342B28] mb-2">
                      Mandatory Safeguards
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#5C4E49]">
                      {trial.strategy.mandatorySafeguards.map((guard, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#3C6E47] shrink-0 mt-0.5" />
                          <span>{guard}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Correction History */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="p-5 rounded-2xl bg-[#FFFCF7] border border-[#B9DDF2] space-y-3 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#342B28]">
                  Correction History
                </h3>
                <span className="font-mono-tabular text-xs font-medium text-[#63544F]">
                  {trial.corrections.length} / {trial.maxRounds} rounds
                </span>
              </div>

              {trial.corrections.length === 0 ? (
                <p className="text-sm text-[#5C4E49]">
                  No revisions were required — initial draft cleared all checks.
                </p>
              ) : (
                <div className="space-y-3">
                  {trial.corrections.map((corr, idx) => (
                    <motion.div
                      key={corr.round}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.3, delay: idx * 0.08 }}
                      className="p-3.5 rounded-xl bg-[#B9DDF2]/22 border border-[#B9DDF2] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#2D6484]">
                          Round {corr.round} Revision
                        </span>
                        <span className="font-mono-tabular text-xs font-semibold text-[#342B28]">
                          Total: <AnimatedInr value={corr.totalBudgetAfter} />
                        </span>
                      </div>
                      <p className="text-xs text-[#342B28] font-medium">{corr.summary}</p>
                      <ul className="space-y-1 text-xs text-[#5C4E49]">
                        {corr.changesApplied.map((change, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-1.5">
                            <ArrowRight className="w-3.5 h-3.5 text-[#2D6484] shrink-0 mt-0.5" />
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="p-5 rounded-2xl bg-[#FFFCF7] border border-[#FFBFA3] space-y-4 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#A83E2B]">Devil&apos;s Advocate Audit</p>
                  <h3 className="font-display text-lg font-bold text-[#342B28]">
                    Objections &amp; Resolutions ({trial.objections.length})
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border ${
                    trial.finalValidation.verdict === 'APPROVED'
                      ? 'bg-[#C9DDBB]/40 text-[#2E5837] border-[#C9DDBB]'
                      : 'bg-[#FFBFA3]/40 text-[#8F3120] border-[#FFBFA3]'
                  }`}
                >
                  {trial.finalValidation.verdict === 'APPROVED' ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <ShieldAlert className="w-4 h-4" />
                  )}
                  {trial.finalValidation.verdict}
                </span>
              </div>

              {trial.objections.length === 0 ? (
                <p className="text-sm text-[#5C4E49]">
                  No mandatory objections raised by Devil&apos;s Advocate.
                </p>
              ) : (
                <div className="space-y-3">
                  {trial.objections.map((obj, idx) => {
                    const isSelected = selectedObjection?.id === obj.id;
                    return (
                      <motion.button
                        key={obj.id}
                        type="button"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: [0, -4, 4, -2, 2, 0] }}
                        transition={{ duration: 0.42, delay: idx * 0.07 }}
                        onClick={() => setSelectedObjectionId(obj.id)}
                        className={`dream-card-hover w-full text-left p-4 rounded-xl border transition-all ${
                          isSelected
                            ? 'border-[#E88B65] bg-[#FFBFA3]/20'
                            : 'border-[#E6D8C3] bg-[#FFFCF7] hover:bg-[#F5EBD8]/45'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-medium text-[#63544F]">
                            Round {obj.round} · {obj.category} · {obj.severity}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              obj.resolved ? 'text-[#2E5837]' : 'text-[#A83E2B]'
                            }`}
                          >
                            {obj.resolved ? 'Resolved' : 'Unresolved'}
                          </span>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <AlertOctagon
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              obj.resolved ? 'text-[#3C6E47]' : 'text-[#A83E2B]'
                            }`}
                          />
                          <div className="space-y-1 flex-1">
                            <p className="text-sm font-semibold text-[#342B28]">{obj.title}</p>
                            <p className="text-xs text-[#5C4E49]">{obj.detail}</p>
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isSelected && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 pt-3 border-t border-[#E6D8C3] space-y-1.5 text-xs">
                                <p className="text-[#342B28]">
                                  <span className="font-semibold">Requested Fix:</span>{' '}
                                  {obj.requestedFix}
                                </p>
                                {obj.resolutionNote && (
                                  <p className="text-[#2E5837]">
                                    <span className="font-semibold">Workhorse Response:</span>{' '}
                                    {obj.resolutionNote}
                                  </p>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </motion.div>

            {/* Step-by-step Courtroom Log */}
            <div className="p-5 rounded-2xl bg-[#FFFCF7] border border-[#E6D8C3] space-y-3 shadow-[0_8px_24px_rgba(52,43,40,0.04)]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#342B28]">
                  Courtroom Proceedings
                </h3>
                {!playbackComplete && <TypingIndicator color="#5E489C" />}
              </div>
              <div className="space-y-2.5">
                <AnimatePresence initial={false}>
                  {trial.timelineSteps.slice(0, visibleStepCount).map((step, idx) => {
                    const meta = getAgentAccent(step.agent);
                    return (
                      <motion.div
                        key={step.id}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-start gap-3 p-3 rounded-xl bg-[#F5EBD8]/45 border border-[#E6D8C3]"
                      >
                        <span className="font-mono-tabular text-xs font-semibold text-[#63544F] mt-0.5">
                          0{idx + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold">
                            <span className={meta.text}>{meta.name}</span>
                            <span className="text-[#63544F] font-normal"> · {step.status}</span>
                          </p>
                          <p className="text-sm font-semibold text-[#342B28] mt-0.5">
                            {step.headline}
                          </p>
                          <p className="text-xs text-[#5C4E49] mt-0.5">{step.message}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
