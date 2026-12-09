import React from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  IndianRupee,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { EventBrief, EventPlan, ObjectionItem, ValidationReport } from '../lib/types';
import { formatDuration, formatInr, sumBudget } from '../lib/validator';
import { AnimatedInr, AnimatedNumber, SparkleAccent } from './DreamscapeMotion';

interface EventDashboardProps {
  brief: EventBrief;
  plan: EventPlan;
  validation: ValidationReport;
  objections?: ObjectionItem[];
  isWhatIfActive: boolean;
  onToggleChecklistTask: (taskId: string) => void;
}

const BUDGET_SERIES = [
  { key: 'foodAndBeverages', label: 'Food & Beverages', color: '#C8B6FF' },
  { key: 'venue', label: 'Venue', color: '#B9DDF2' },
  { key: 'equipment', label: 'Equipment', color: '#C9DDBB' },
  { key: 'decoration', label: 'Decoration', color: '#E8C98A' },
  { key: 'marketing', label: 'Marketing', color: '#FFBFA3' },
  { key: 'transportation', label: 'Transportation', color: '#DCD0FF' },
  { key: 'emergencyReserve', label: 'Emergency Reserve', color: '#342B28' },
] as const;

export const EventDashboard: React.FC<EventDashboardProps> = ({
  brief,
  plan,
  validation,
  objections = [],
  isWhatIfActive,
  onToggleChecklistTask,
}) => {
  const totalSpend = sumBudget(plan.budget);
  const plannedSpend = Math.max(0, totalSpend - plan.budget.emergencyReserve);
  const completedCount = plan.checklist.filter((t) => t.completed).length;
  const totalTasks = plan.checklist.length;
  const completionPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
  const passedChecks = validation.checks.filter((c) => c.status === 'PASS').length;
  const failedChecks = validation.checks.filter((c) => c.status === 'FAIL');
  const resolvedObjectionsCount = objections.filter((o) => o.resolved).length;
  const unresolvedObjectionsCount = objections.filter((o) => !o.resolved).length;

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  const donutSegments = BUDGET_SERIES.map((item) => {
    const val = plan.budget[item.key];
    const ratio = totalSpend > 0 ? val / totalSpend : 0;
    const dashLength = ratio * circumference;
    const segment = {
      ...item,
      value: val,
      pct: Math.round(ratio * 100),
      dashArray: `${dashLength} ${circumference - dashLength}`,
      dashOffset: -cumulativeOffset,
    };
    cumulativeOffset += dashLength;
    return segment;
  });

  const isApproved = validation.verdict === 'APPROVED';

  return (
    <section
      id="event-dashboard"
      className="relative z-10 py-14 sm:py-20 border-t border-[#E6D8C3] bg-gradient-to-b from-[#FFF9F0] to-[#F5EBD8]/50"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#5E489C]">
              Final Event Dashboard {isWhatIfActive ? '· What-If Constraints Active' : ''}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#342B28]">
              Execution Blueprint &amp; Final Verdict
            </h2>
          </div>
          <p className="text-xs font-medium text-[#63544F]">{plan.planLabel}</p>
        </motion.div>

        {/* 1. EVENT OVERVIEW WITH ANIMATED NUMBERS */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3 }}
            className="dream-card-hover col-span-2 lg:col-span-1 p-4 rounded-2xl bg-[#FFFCF7] border border-[#E6D8C3]"
          >
            <p className="text-xs text-[#63544F] mb-1">Event Name</p>
            <p
              className="font-display text-base font-bold text-[#342B28] line-clamp-2 leading-snug"
              title={brief.eventName}
            >
              {brief.eventName}
            </p>
            <p className="text-xs text-[#63544F] mt-1">{brief.eventType}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="dream-card-hover p-4 rounded-2xl bg-[#FFFCF7] border border-[#E6D8C3]"
          >
            <p className="text-xs text-[#63544F] mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#5E489C]" />
              Event Date
            </p>
            <p className="font-mono-tabular text-base font-bold text-[#342B28]">{brief.eventDate}</p>
            <p className="text-xs text-[#63544F] mt-0.5">{plan.schedule.length} time blocks</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="dream-card-hover p-4 rounded-2xl bg-[#FFFCF7] border border-[#E6D8C3]"
          >
            <p className="text-xs text-[#63544F] mb-1 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#2D6484]" />
              Guest Count
            </p>
            <p className="text-base font-bold text-[#342B28]">
              <AnimatedNumber value={brief.guests} />
            </p>
            <p className="text-xs text-[#63544F] mt-0.5 font-mono-tabular">
              <AnimatedInr value={Math.round(totalSpend / Math.max(1, brief.guests))} /> / guest
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="dream-card-hover p-4 rounded-2xl bg-[#FFFCF7] border border-[#E6D8C3]"
          >
            <p className="text-xs text-[#63544F] mb-1 flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#3C6E47]" />
              Total Allocated
            </p>
            <p className="text-base font-bold text-[#342B28]">
              <AnimatedInr value={totalSpend} />
            </p>
            <p className="text-xs text-[#63544F] mt-0.5 font-mono-tabular">
              {formatInr(plannedSpend)} planned +{' '}
              <AnimatedInr value={plan.budget.emergencyReserve} /> reserve (5%)
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className={`dream-card-hover p-4 rounded-2xl border ${
              validation.overspendInr > 0
                ? 'bg-[#FFBFA3]/22 border-[#E88B65]'
                : 'bg-[#FFFCF7] border-[#E6D8C3]'
            }`}
          >
            <p className="text-xs text-[#63544F] mb-1">
              {validation.overspendInr > 0 ? 'Budget Deficit' : 'Unallocated Balance'}
            </p>
            <p
              className={`text-base font-bold ${
                validation.overspendInr > 0 ? 'text-[#A83E2B]' : 'text-[#2E5837]'
              }`}
            >
              <AnimatedInr
                value={
                  validation.overspendInr > 0
                    ? validation.overspendInr
                    : Math.max(0, validation.remainingBudgetInr)
                }
              />
            </p>
            <p className="text-xs text-[#63544F] mt-0.5 font-mono-tabular">
              {validation.overspendInr > 0
                ? `Exceeds ${formatInr(brief.budgetInr)} ceiling`
                : `Free inside ${formatInr(brief.budgetInr)} ceiling`}
            </p>
          </motion.div>
        </div>

        {/* 2. ANIMATED BUDGET BREAKDOWN + 3. SEQUENTIAL EVENT SCHEDULE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38 }}
            className="lg:col-span-6 p-6 rounded-[24px] bg-[#FFFCF7] border border-[#E6D8C3] space-y-5 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-[#342B28]">Budget Breakdown</h3>
                <p className="text-xs text-[#63544F]">7-category INR distribution</p>
              </div>
              <AnimatedInr value={totalSpend} className="text-sm font-bold text-[#342B28]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 flex items-center justify-center">
                <div className="relative w-40 h-40">
                  <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r={radius}
                      fill="none"
                      stroke="#F5EBD8"
                      strokeWidth="18"
                    />
                    {donutSegments.map((seg) => (
                      <motion.circle
                        key={seg.key}
                        cx="72"
                        cy="72"
                        r={radius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="18"
                        initial={{ strokeDasharray: `0 ${circumference}`, strokeDashoffset: 0 }}
                        animate={{
                          strokeDasharray: seg.dashArray,
                          strokeDashoffset: seg.dashOffset,
                        }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      />
                    ))}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[11px] text-[#63544F]">Total</span>
                    <AnimatedInr value={totalSpend} className="text-sm font-bold text-[#342B28]" />
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 space-y-3">
                {donutSegments.map((seg, idx) => (
                  <div key={seg.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 font-medium text-[#342B28]">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-sm shrink-0 border border-[#342B28]/15"
                          style={{ backgroundColor: seg.color }}
                        />
                        {seg.label}
                      </span>
                      <span className="font-mono-tabular font-semibold text-[#342B28]">
                        <AnimatedInr value={seg.value} />{' '}
                        <span className="text-[#63544F] font-normal">
                          (<AnimatedNumber value={seg.pct} suffix="%" />)
                        </span>
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#F5EBD8] overflow-hidden">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: `${Math.min(100, seg.pct)}%` }}
                        transition={{
                          duration: 0.55,
                          delay: idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: seg.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Visual Event Schedule — Sequential Timeline Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: 0.06 }}
            className="lg:col-span-6 p-6 rounded-[24px] bg-[#FFFCF7] border border-[#E6D8C3] space-y-5 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-[#342B28]">Event Schedule</h3>
                <p className="text-xs text-[#63544F]">Chronological run-of-show timeline</p>
              </div>
              <span
                className={`text-xs font-semibold ${
                  validation.scheduleConflictCount === 0 ? 'text-[#2E5837]' : 'text-[#A83E2B]'
                }`}
              >
                {validation.scheduleConflictCount === 0
                  ? '0 conflicts'
                  : `${validation.scheduleConflictCount} conflict(s)`}
              </span>
            </div>

            <ol className="relative space-y-3 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-[#E6D8C3]">
              {plan.schedule.map((item, idx) => {
                const phaseColor =
                  item.phase === 'Setup'
                    ? 'bg-[#B9DDF2]'
                    : item.phase === 'Break'
                      ? 'bg-[#E8C98A]'
                      : item.phase === 'Teardown'
                        ? 'bg-[#C9DDBB]'
                        : 'bg-[#C8B6FF]';

                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.32,
                      delay: idx * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative pl-9"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-[9px] top-3.5 w-3 h-3 rounded-full ring-4 ring-[#FFFCF7] border border-[#342B28]/20 ${phaseColor}`}
                    />
                    <div className="dream-card-hover p-3.5 rounded-xl bg-[#F5EBD8]/45 border border-[#E6D8C3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#342B28]">{item.name}</p>
                        <p className="text-xs text-[#63544F]">
                          {item.phase} · {item.responsibleTeam}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 font-mono-tabular text-xs font-semibold text-[#342B28] shrink-0">
                        <Clock className="w-3.5 h-3.5 text-[#63544F]" />
                        <span>
                          {item.startTime}–{item.endTime}
                        </span>
                        <span className="text-[#63544F] font-normal">
                          ({formatDuration(item.startTime, item.endTime)})
                        </span>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </motion.div>
        </div>

        {/* 4. PREPARATION CHECKLIST + 5. RISK & VALIDATION REPORT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38 }}
            className="lg:col-span-6 p-6 rounded-[24px] bg-[#FFFCF7] border border-[#E6D8C3] space-y-4 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#342B28]">
                  Preparation Checklist
                </h3>
                <p className="text-xs text-[#63544F]">
                  Interactive task tracker with deadlines and priorities
                </p>
              </div>
              <span className="font-mono-tabular text-xs font-bold text-[#5E489C]">
                <AnimatedNumber value={completedCount} />/{totalTasks} (
                <AnimatedNumber value={completionPct} suffix="%" />)
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#F5EBD8] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#3C6E47]"
                animate={{ width: `${completionPct}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="space-y-2.5">
              {plan.checklist.map((task) => (
                <label
                  key={task.id}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    task.completed
                      ? 'bg-[#C9DDBB]/25 border-[#C9DDBB]'
                      : 'bg-[#FFFCF7] border-[#E6D8C3] hover:bg-[#F5EBD8]/45'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleChecklistTask(task.id)}
                    className="sr-only"
                  />
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: task.completed ? [0.85, 1.12, 1] : 1 }}
                    transition={{ duration: 0.22 }}
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      task.completed
                        ? 'bg-[#3C6E47] border-[#3C6E47] text-white'
                        : 'bg-white border-[#CBB89D]'
                    }`}
                  >
                    {task.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </motion.span>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium transition-colors ${
                        task.completed ? 'line-through text-[#63544F]' : 'text-[#342B28]'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-xs text-[#63544F] mt-0.5 font-mono-tabular">
                      Due {task.deadline} · {task.priority} Priority · {task.category}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: 0.06 }}
            className="lg:col-span-6 p-6 rounded-[24px] bg-[#FFFCF7] border border-[#E6D8C3] space-y-5 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-[#342B28]">
                Risk Report &amp; Smart Validation Engine
              </h3>
              <p className="text-xs text-[#63544F]">
                Deterministic 8-check verification independent of simulated agent drafts
              </p>
            </div>

            <div className="space-y-2">
              {validation.checks.map((check) => {
                const badgeStyle =
                  check.status === 'PASS'
                    ? 'bg-[#C9DDBB]/40 text-[#2E5837] border-[#C9DDBB]'
                    : check.status === 'WARNING'
                      ? 'bg-[#E8C98A]/40 text-[#71490F] border-[#E8C98A]'
                      : 'bg-[#FFBFA3]/45 text-[#8F3120] border-[#FFBFA3]';

                return (
                  <motion.div
                    key={check.id + check.status}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="p-3 rounded-xl bg-[#F5EBD8]/45 border border-[#E6D8C3] flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold text-[#342B28]">
                        {check.domain} · {check.label}
                      </p>
                      <p className="text-xs text-[#5C4E49]">{check.detail}</p>
                    </div>
                    <span
                      className={`text-xs font-mono-tabular font-bold px-2.5 py-1 rounded-lg border shrink-0 ${badgeStyle}`}
                    >
                      {check.status}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#E6D8C3] space-y-2.5">
              <p className="text-xs font-semibold text-[#342B28]">Detected Operational Risks</p>
              {plan.risks.map((risk) => (
                <div
                  key={risk.id}
                  className="p-3 rounded-xl bg-[#FFFCF7] border border-[#E6D8C3] flex items-start gap-2.5"
                >
                  {risk.status === 'PASS' ? (
                    <ShieldCheck className="w-4 h-4 text-[#3C6E47] shrink-0 mt-0.5" />
                  ) : risk.status === 'WARNING' ? (
                    <AlertTriangle className="w-4 h-4 text-[#9D6917] shrink-0 mt-0.5" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-[#A83E2B] shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs space-y-0.5">
                    <p className="font-semibold text-[#342B28]">
                      {risk.title}{' '}
                      <span className="font-normal text-[#63544F]">({risk.severity} severity)</span>
                    </p>
                    <p className="text-[#5C4E49]">{risk.mitigation}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 6. MEMORABLE FINAL VERDICT REVEAL (PISTACHIO APPROVED vs PEACH/CORAL NEEDS REVISION) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${validation.verdict}-${passedChecks}-${validation.overspendInr}`}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`relative overflow-hidden p-7 sm:p-9 rounded-[28px] border space-y-5 shadow-[0_16px_40px_rgba(52,43,40,0.08)] ${
              isApproved
                ? 'bg-gradient-to-r from-[#C9DDBB]/55 via-[#FFFCF7] to-[#E8C98A]/30 border-[#8FB87B]'
                : 'bg-gradient-to-r from-[#FFBFA3]/55 via-[#FFFCF7] to-[#FFE0D1]/45 border-[#E88B65]'
            }`}
          >
            {/* Ambient radial reveal halo behind verdict badge */}
            <div
              aria-hidden="true"
              className="animate-glow-pulse pointer-events-none absolute -left-10 -top-10 w-52 h-52 rounded-full blur-2xl opacity-60"
              style={{
                background: isApproved
                  ? 'radial-gradient(circle, #C9DDBB 0%, rgba(201,221,187,0) 70%)'
                  : 'radial-gradient(circle, #FFBFA3 0%, rgba(255,191,163,0) 70%)',
              }}
            />

            <SparkleAccent
              className="hidden sm:block w-5 h-5 absolute top-4 right-5"
              color={isApproved ? '#3C6E47' : '#E8C98A'}
            />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <motion.div
                  initial={{ scale: 0.75, rotate: isApproved ? -10 : 0 }}
                  animate={
                    isApproved
                      ? { scale: 1, rotate: 0 }
                      : { scale: 1, x: [0, -4, 4, -2, 2, 0] }
                  }
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm ${
                    isApproved
                      ? 'bg-[#3C6E47] text-[#FFF9F0] border-[#3C6E47]'
                      : 'bg-[#A83E2B] text-[#FFF9F0] border-[#A83E2B]'
                  }`}
                >
                  {isApproved ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <ShieldAlert className="w-6 h-6" />
                  )}
                </motion.div>
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                      isApproved ? 'text-[#2E5837]' : 'text-[#8F3120]'
                    }`}
                  >
                    {isApproved ? 'Audit Cleared · Pistachio Seal' : 'Audit Alert · Peach Warning'}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#342B28]">
                    {isApproved
                      ? 'APPROVED – All mandatory validation checks passed.'
                      : 'NEEDS REVISION – Mandatory validation issues remain unresolved.'}
                  </h3>
                  <p className="text-sm text-[#5C4E49] mt-1">{validation.verdictSummary}</p>
                </div>
              </div>

              <div
                className={`font-mono-tabular text-xs font-bold px-3.5 py-2 rounded-xl border shrink-0 self-start sm:self-center ${
                  isApproved
                    ? 'bg-[#C9DDBB]/45 text-[#2E5837] border-[#8FB87B]'
                    : 'bg-[#FFBFA3]/45 text-[#8F3120] border-[#E88B65]'
                }`}
              >
                <AnimatedNumber value={passedChecks} />/{validation.checks.length} checks passed
              </div>
            </div>

            {!isApproved && failedChecks.length > 0 && (
              <div className="relative z-10 pt-4 border-t border-[#E88B65]/45 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-8 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8F3120]">
                    Failed Validation Checks ({failedChecks.length})
                  </p>
                  <ul className="space-y-1.5">
                    {failedChecks.map((check) => (
                      <li
                        key={check.id}
                        className="p-2.5 rounded-xl bg-[#FFFCF7]/90 border border-[#E88B65]/60 text-xs text-[#342B28]"
                      >
                        <span className="font-bold text-[#8F3120]">
                          {check.domain} · {check.label}:
                        </span>{' '}
                        {check.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-4 p-3.5 rounded-xl bg-[#FFFCF7]/90 border border-[#E88B65]/60 space-y-2 text-xs">
                  <p className="font-bold uppercase tracking-wider text-[#8F3120]">
                    Resolution Breakdown
                  </p>
                  {validation.overspendInr > 0 && (
                    <p className="text-[#342B28] font-mono-tabular">
                      Budget deficit:{' '}
                      <span className="font-bold text-[#A83E2B]">
                        {formatInr(validation.overspendInr)}
                      </span>
                    </p>
                  )}
                  <p className="text-[#5C4E49]">
                    Prior audit objections:{' '}
                    <span className="font-semibold text-[#2E5837]">
                      {resolvedObjectionsCount} resolved
                    </span>
                    {unresolvedObjectionsCount > 0 && (
                      <>
                        {' · '}
                        <span className="font-semibold text-[#A83E2B]">
                          {unresolvedObjectionsCount} unresolved
                        </span>
                      </>
                    )}
                  </p>
                  {isWhatIfActive && (
                    <p className="text-[#8F3120]">
                      Active What-If scenario introduces new constraint failures above.
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
