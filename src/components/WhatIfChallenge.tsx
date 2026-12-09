import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  TrendingDown,
  UserPlus,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { WhatIfAnalysis, WhatIfScenarioType } from '../lib/types';
import { formatInr, sumBudget } from '../lib/validator';
import { AnimatedInr } from './DreamscapeMotion';

interface WhatIfChallengeProps {
  activeScenario: WhatIfScenarioType | null;
  analysis: WhatIfAnalysis | null;
  isLoading: boolean;
  onRunChallenge: (scenario: WhatIfScenarioType) => Promise<void>;
  onResetChallenge: () => void;
}

export const WhatIfChallenge: React.FC<WhatIfChallengeProps> = ({
  activeScenario,
  analysis,
  isLoading,
  onRunChallenge,
  onResetChallenge,
}) => {
  return (
    <section id="what-if-challenge" className="relative z-10 py-14 sm:py-20 border-t border-[#E6D8C3]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="p-6 sm:p-8 rounded-[26px] bg-[#FFFCF7] border border-[#E8C98A] shadow-[0_12px_32px_rgba(52,43,40,0.06)] space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#5E489C]">Challenge the Plan</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#342B28]">
                Stress-Test Under Sudden Constraint Shifts
              </h2>
              <p className="text-sm text-[#5C4E49] max-w-2xl">
                Simulate real-world surprises to verify whether your event survives budget cuts or
                unexpected guest surges. Allocations and validation checks are recalculated live.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onRunChallenge('REDUCE_BUDGET_20')}
                className={`dream-btn-glow inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border text-sm font-semibold whitespace-nowrap ${
                  activeScenario === 'REDUCE_BUDGET_20'
                    ? 'bg-[#342B28] text-[#FFF9F0] border-[#342B28]'
                    : 'bg-[#C8B6FF]/22 text-[#342B28] border-[#C8B6FF] hover:bg-[#C8B6FF]/35'
                }`}
              >
                <TrendingDown className="w-4 h-4" />
                Reduce Budget by 20%
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => onRunChallenge('INCREASE_GUESTS_50')}
                className={`dream-btn-glow inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border text-sm font-semibold whitespace-nowrap ${
                  activeScenario === 'INCREASE_GUESTS_50'
                    ? 'bg-[#342B28] text-[#FFF9F0] border-[#342B28]'
                    : 'bg-[#FFBFA3]/28 text-[#342B28] border-[#FFBFA3] hover:bg-[#FFBFA3]/45'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Increase Guests by 50
              </button>

              {activeScenario && (
                <button
                  type="button"
                  onClick={onResetChallenge}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E6D8C3] text-xs font-semibold text-[#63544F] hover:text-[#342B28] hover:bg-[#F5EBD8]/60 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-5 rounded-2xl bg-[#F5EBD8]/60 border border-[#E6D8C3] text-sm text-[#5C4E49]"
              >
                Recalculating budget ratios, per-guest catering floors, and agent feasibility review...
              </motion.div>
            )}

            {analysis && !isLoading && (
              <motion.div
                key={analysis.scenario}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="pt-5 border-t border-[#E6D8C3] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 space-y-4">
                  <div
                    className={`p-5 rounded-2xl border ${
                      analysis.feasible
                        ? 'bg-[#C9DDBB]/35 border-[#C9DDBB]'
                        : 'bg-[#FFBFA3]/30 border-[#FFBFA3]'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {analysis.feasible ? (
                        <CheckCircle2 className="w-5 h-5 text-[#2E5837]" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-[#A83E2B]" />
                      )}
                      <span
                        className={`text-sm font-bold ${
                          analysis.feasible ? 'text-[#2E5837]' : 'text-[#A83E2B]'
                        }`}
                      >
                        {analysis.feasible
                          ? 'FEASIBLE — Validation Passed'
                          : 'NEEDS REVISION — Constraint Breached'}
                      </span>
                    </div>
                    <p className="text-sm text-[#342B28] leading-relaxed">{analysis.explanation}</p>
                    {analysis.agentReviewNote && (
                      <p className="mt-3 pt-3 border-t border-[#342B28]/10 text-xs text-[#5C4E49]">
                        <span className="font-semibold text-[#342B28]">Agent Panel Note:</span>{' '}
                        {analysis.agentReviewNote}
                      </p>
                    )}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F5EBD8]/55 border border-[#E6D8C3] flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#63544F]">Recalculated Plan Total</p>
                      <p className="text-lg font-bold text-[#342B28]">
                        <AnimatedInr value={sumBudget(analysis.recalculatedPlan.budget)} />
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#63544F]">Ceiling · Guests</p>
                      <p className="font-mono-tabular text-sm font-semibold text-[#342B28]">
                        {formatInr(analysis.updatedBrief.budgetInr)} · {analysis.updatedBrief.guests}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <h3 className="text-sm font-semibold text-[#342B28] mb-3">
                    What Changed Under &ldquo;{analysis.title}&rdquo;
                  </h3>
                  <div className="rounded-2xl border border-[#E6D8C3] overflow-hidden bg-[#FFFCF7]">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F5EBD8]/65 border-b border-[#E6D8C3] text-xs font-semibold text-[#63544F]">
                          <th className="py-2.5 px-4">Metric</th>
                          <th className="py-2.5 px-4 text-right">Baseline</th>
                          <th className="py-2.5 px-4 text-right">After Challenge</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E6D8C3]">
                        {analysis.deltas.map((delta) => (
                          <tr key={delta.label}>
                            <td className="py-2.5 px-4 font-medium text-[#342B28]">{delta.label}</td>
                            <td className="py-2.5 px-4 text-right font-mono-tabular text-[#63544F]">
                              {delta.before}
                            </td>
                            <td
                              className={`py-2.5 px-4 text-right font-mono-tabular font-semibold ${
                                delta.impact === 'Critical'
                                  ? 'text-[#A83E2B]'
                                  : delta.impact === 'Warning'
                                    ? 'text-[#8C5B12]'
                                    : 'text-[#2E5837]'
                              }`}
                            >
                              {delta.after}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
