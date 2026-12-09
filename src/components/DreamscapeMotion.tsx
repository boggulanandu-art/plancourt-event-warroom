import React, { useEffect, useRef, useState } from 'react';
import { Calendar, CheckCircle2, IndianRupee, ShieldAlert, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { VerdictDecision } from '../lib/types';
import { formatInr } from '../lib/validator';

interface AnimatedInrProps {
  value: number;
  className?: string;
}

export const AnimatedInr: React.FC<AnimatedInrProps> = ({ value, className = '' }) => {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const prevRef = useRef<number>(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      prevRef.current = end;
      setDisplayValue(end);
      return;
    }

    const duration = 560;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);
      setDisplayValue(current);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return <span className={`font-mono-tabular ${className}`}>{formatInr(displayValue)}</span>;
};

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  className?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  suffix = '',
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const prevRef = useRef<number>(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      prevRef.current = end;
      setDisplayValue(end);
      return;
    }

    const duration = 480;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span className={`font-mono-tabular ${className}`}>
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

export const TypingIndicator: React.FC<{ color?: string }> = ({ color = '#5E489C' }) => (
  <span
    aria-label="Agent active"
    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5EBD8]/80 border border-[#E6D8C3]"
  >
    <span
      className="typing-dot-1 w-1.5 h-1.5 rounded-full"
      style={{ backgroundColor: color }}
    />
    <span
      className="typing-dot-2 w-1.5 h-1.5 rounded-full"
      style={{ backgroundColor: color }}
    />
    <span
      className="typing-dot-3 w-1.5 h-1.5 rounded-full"
      style={{ backgroundColor: color }}
    />
  </span>
);

export const SparkleAccent: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-4 h-4',
  color = '#E8C98A',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`animate-sparkle pointer-events-none ${className}`}
  >
    <path
      d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
      fill={color}
    />
  </svg>
);

export const DreamscapeAmbientLayer: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 overflow-hidden z-0"
  >
    {/* Drifting pastel gradient blobs — soft, layered, low opacity */}
    <div
      className="animate-drift-gentle absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-45"
      style={{ background: 'radial-gradient(circle, #C8B6FF 0%, rgba(200,182,255,0) 70%)' }}
    />
    <div
      className="animate-float-reverse absolute top-[28%] -right-28 w-[380px] h-[380px] rounded-full blur-3xl opacity-40"
      style={{ background: 'radial-gradient(circle, #FFBFA3 0%, rgba(255,191,163,0) 70%)' }}
    />
    <div
      className="animate-float-slow absolute bottom-[-110px] left-[18%] w-[440px] h-[440px] rounded-full blur-3xl opacity-40"
      style={{ background: 'radial-gradient(circle, #B9DDF2 0%, rgba(185,221,242,0) 70%)' }}
    />
    <div
      className="animate-drift-gentle absolute bottom-[18%] right-[12%] w-[260px] h-[260px] rounded-full blur-3xl opacity-35"
      style={{ background: 'radial-gradient(circle, #C9DDBB 0%, rgba(201,221,187,0) 70%)' }}
    />

    {/* Soft 3D pastel clay shapes drifting smoothly with independent speeds */}
    <div
      className="animate-float-slow hidden lg:block absolute top-[20%] left-[2.5%] w-11 h-11 rounded-full opacity-55 shadow-[inset_-4px_-6px_12px_rgba(94,72,156,0.22),0_12px_24px_rgba(52,43,40,0.06)]"
      style={{ background: 'radial-gradient(circle at 30% 28%, #FFF9F0 0%, #C8B6FF 65%, #B29BF2 100%)' }}
    />
    <div
      className="animate-float-reverse hidden lg:block absolute top-[54%] right-[2.5%] w-14 h-9 rounded-full rotate-12 opacity-50 shadow-[inset_-4px_-6px_12px_rgba(168,62,43,0.18),0_12px_24px_rgba(52,43,40,0.06)]"
      style={{ background: 'radial-gradient(circle at 32% 28%, #FFF9F0 0%, #FFBFA3 68%, #F2A88A 100%)' }}
    />
    <div
      className="animate-float-medium hidden lg:block absolute bottom-[16%] left-[3%] w-9 h-9 rounded-full opacity-55 shadow-[inset_-3px_-5px_10px_rgba(45,100,132,0.18),0_10px_20px_rgba(52,43,40,0.05)]"
      style={{ background: 'radial-gradient(circle at 32% 28%, #FFF9F0 0%, #B9DDF2 68%, #98C9E8 100%)' }}
    />
    <div
      className="animate-float-slow hidden xl:flex items-center justify-center absolute top-[28%] right-[3%] w-9 h-9 rounded-2xl rotate-12 opacity-60 shadow-[inset_-3px_-4px_8px_rgba(140,91,18,0.16),0_10px_20px_rgba(52,43,40,0.05)]"
      style={{ background: 'radial-gradient(circle at 32% 28%, #FFF9F0 0%, #E8C98A 70%, #D9B36C 100%)' }}
    >
      <Sparkles className="w-3.5 h-3.5 text-[#342B28]/70" />
    </div>
    <div
      className="animate-float-medium hidden xl:flex items-center justify-center absolute bottom-[22%] right-[3.5%] p-2 rounded-xl bg-[#FFFCF7]/85 backdrop-blur-md border border-[#B9DDF2] text-[#2D6484] shadow-sm opacity-75"
    >
      <Calendar className="w-3.5 h-3.5" />
    </div>
  </div>
);

export type WorkflowNotificationStage =
  | 'planning'
  | 'building'
  | 'reviewing'
  | 'objection'
  | 'correction'
  | 'verdict';

export interface WorkflowNotificationState {
  id: string;
  stage: WorkflowNotificationStage;
  title: string;
  detail: string;
  verdict?: VerdictDecision;
}

interface FloatingWorkflowNotificationProps {
  notification: WorkflowNotificationState | null;
}

export const FloatingWorkflowNotification: React.FC<FloatingWorkflowNotificationProps> = ({
  notification,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!notification) {
      setVisible(false);
      return;
    }
    setVisible(true);

    if (notification.stage === 'verdict') {
      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 4500);
      return () => window.clearTimeout(timer);
    }
  }, [notification]);

  const theme = (() => {
    if (!notification) return null;
    if (notification.stage === 'planning') {
      return {
        bg: 'bg-[#FFFCF7]/95 border-[#C8B6FF]',
        pill: 'bg-[#C8B6FF]/35 text-[#493482] border-[#C8B6FF]',
        label: '1 · Planning',
        dot: 'bg-[#9A7FF0]',
        icon: <Sparkles className="w-3.5 h-3.5 text-[#5E489C]" />,
      };
    }
    if (notification.stage === 'building') {
      return {
        bg: 'bg-[#FFFCF7]/95 border-[#7BBCE3]',
        pill: 'bg-[#B9DDF2]/40 text-[#1F5370] border-[#7BBCE3]',
        label: '2 · Building',
        dot: 'bg-[#4D98C4]',
        icon: <IndianRupee className="w-3.5 h-3.5 text-[#2D6484]" />,
      };
    }
    if (notification.stage === 'reviewing') {
      return {
        bg: 'bg-[#FFFCF7]/95 border-[#E8C98A]',
        pill: 'bg-[#E8C98A]/40 text-[#6F480E] border-[#E8C98A]',
        label: '3 · Reviewing',
        dot: 'bg-[#C99B3B]',
        icon: <Sparkles className="w-3.5 h-3.5 text-[#8C5B12]" />,
      };
    }
    if (notification.stage === 'objection') {
      return {
        bg: 'bg-[#FFFCF7]/95 border-[#E88B65]',
        pill: 'bg-[#FFBFA3]/45 text-[#8F3120] border-[#E88B65]',
        label: '4 · Objection',
        dot: 'bg-[#D95D43]',
        icon: <ShieldAlert className="w-3.5 h-3.5 text-[#A83E2B]" />,
      };
    }
    if (notification.stage === 'correction') {
      return {
        bg: 'bg-[#FFFCF7]/95 border-[#7BBCE3]',
        pill: 'bg-gradient-to-r from-[#B9DDF2]/45 to-[#E8C98A]/35 text-[#2D4D61] border-[#7BBCE3]',
        label: '5 · Correction',
        dot: 'bg-[#2D6484]',
        icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6484]" />,
      };
    }
    const isApproved = notification.verdict === 'APPROVED';
    return {
      bg: isApproved ? 'bg-[#FFFCF7]/96 border-[#8FB87B]' : 'bg-[#FFFCF7]/96 border-[#E88B65]',
      pill: isApproved
        ? 'bg-[#C9DDBB]/45 text-[#2E5837] border-[#8FB87B]'
        : 'bg-[#FFBFA3]/45 text-[#8F3120] border-[#E88B65]',
      label: isApproved ? '6 · Verdict: APPROVED' : '6 · Verdict: NEEDS REVISION',
      dot: isApproved ? 'bg-[#3C6E47]' : 'bg-[#A83E2B]',
      icon: isApproved ? (
        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5837]" />
      ) : (
        <ShieldAlert className="w-3.5 h-3.5 text-[#A83E2B]" />
      ),
    };
  })();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none hidden lg:block fixed bottom-5 left-5 z-30 max-w-[295px]"
    >
      <AnimatePresence mode="wait">
        {visible && notification && theme && (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: -24, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -18, y: 6, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className={`p-3.5 rounded-2xl backdrop-blur-md border shadow-[0_14px_34px_rgba(52,43,40,0.12)] ${theme.bg}`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[11px] font-bold ${theme.pill}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${theme.dot}`} />
                {theme.label}
              </span>
              {theme.icon}
            </div>
            <p className="text-xs font-semibold text-[#342B28] leading-snug">
              {notification.title}
            </p>
            <p className="text-[11px] text-[#5C4E49] mt-0.5 line-clamp-2 leading-snug">
              {notification.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
