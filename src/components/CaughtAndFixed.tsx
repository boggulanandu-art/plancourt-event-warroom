import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { TrialResult } from '../lib/types';
import { formatInr, sumBudget } from '../lib/validator';
import { AnimatedInr } from './DreamscapeMotion';

interface CaughtAndFixedProps {
  trial: TrialResult;
}

export const CaughtAndFixed: React.FC<CaughtAndFixedProps> = ({ trial }) => {
  const [focusView, setFocusView] = useState<'comparison' | 'budget-diff'>('comparison');

  const initialTotal = sumBudget(trial.initialPlan.budget);
  const finalTotal = sumBudget(trial.finalPlan.budget);
  const ceiling = trial.brief.budgetInr;
  const savings = initialTotal - finalTotal;

  const budgetRows: Array<{ label: string; before: number; after: number }> = [
    { label: 'Venue', before: trial.initialPlan.budget.venue, after: trial.finalPlan.budget.venue },
    {
      label: 'Food & Beverages',
      before: trial.initialPlan.budget.foodAndBeverages,
      after: trial.finalPlan.budget.foodAndBeverages,
    },
    {
      label: 'Decoration',
      before: trial.initialPlan.budget.decoration,
      after: trial.finalPlan.budget.decoration,
    },
    {
      label: 'Equipment',
      before: trial.initialPlan.budget.equipment,
      after: trial.finalPlan.budget.equipment,
    },
    {
      label: 'Marketing',
      before: trial.initialPlan.budget.marketing,
      after: trial.finalPlan.budget.marketing,
    },
    {
      label: 'Transportation',
      before: trial.initialPlan.budget.transportation,
      after: trial.finalPlan.budget.transportation,
    },
    {
      label: 'Emergency Reserve',
      before: trial.initialPlan.budget.emergencyReserve,
      after: trial.finalPlan.budget.emergencyReserve,
    },
  ];

  return (
    <section
      id="caught-and-fixed"
      className="relative z-10 py-14 sm:py-20 border-t border-[#E6D8C3] bg-gradient-to-b from-[#F5EBD8]/55 via-[#FFF9F0] to-[#FFF9F0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#A83E2B]">Caught &amp; Fixed · Before vs After</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#342B28]">
              What the Audit Caught Before You Spent Anything
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#F5EBD8] border border-[#E6D8C3] shrink-0">
            <button
              type="button"
              onClick={() => setFocusView('comparison')}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                focusView === 'comparison'
                  ? 'bg-[#FFFCF7] text-[#342B28] shadow-sm'
                  : 'text-[#63544F] hover:text-[#342B28]'
              }`}
            >
              Side-by-Side Trial Diff
            </button>
            <button
              type="button"
              onClick={() => setFocusView('budget-diff')}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                focusView === 'budget-diff'
                  ? 'bg-[#FFFCF7] text-[#342B28] shadow-sm'
                  : 'text-[#63544F] hover:text-[#342B28]'
              }`}
            >
              Line-Item Budget Shift
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {focusView === 'comparison' ? (
            <motion.div
              key="comparison"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
            >
            {/* Column 1: Initial Plan */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3 }}
              className="dream-card-hover p-6 rounded-[24px] bg-[#FFFCF7] border border-[#FFBFA3] flex flex-col justify-between space-y-5 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#63544F]">Stage 01 · Before Audit</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#A83E2B]">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {trial.initialValidation.verdict}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#342B28]">Initial Plan</h3>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between py-2 border-b border-[#E6D8C3]">
                    <span className="text-[#5C4E49]">Initial Total Allocated</span>
                    <AnimatedInr value={initialTotal} className="font-bold text-[#A83E2B]" />
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E6D8C3]">
                    <span className="text-[#5C4E49]">Budget Ceiling</span>
                    <span className="font-mono-tabular font-semibold text-[#342B28]">
                      {formatInr(ceiling)}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E6D8C3]">
                    <span className="text-[#5C4E49]">Initial Budget Deficit</span>
                    <span className="font-mono-tabular font-semibold text-[#A83E2B]">
                      {trial.initialValidation.overspendInr > 0
                        ? formatInr(trial.initialValidation.overspendInr)
                        : '₹0'}
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#5C4E49]">Emergency Reserve</span>
                    <span className="font-mono-tabular font-semibold text-[#A83E2B]">
                      {formatInr(trial.initialPlan.budget.emergencyReserve)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFBFA3]/22 border border-[#FFBFA3] text-xs text-[#342B28]">
                {trial.initialValidation.verdictSummary}
              </div>
            </motion.div>

            {/* Column 2: Devil's Advocate Objections */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: 0.08 }}
              className="dream-card-hover p-6 rounded-[24px] bg-[#FFFCF7] border border-[#E8C98A] flex flex-col justify-between space-y-5 shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#A83E2B]">
                    Stage 02 · Cross-Examination
                  </span>
                  <span className="font-mono-tabular text-xs font-medium text-[#63544F]">
                    {trial.objections.length} flagged
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#342B28]">
                  Devil&apos;s Advocate Objections
                </h3>

                <ul className="space-y-3">
                  {trial.objections.map((obj) => (
                    <li
                      key={obj.id}
                      className="p-3 rounded-xl bg-[#F5EBD8]/55 border border-[#E6D8C3] space-y-1"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A83E2B]">
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                        <span>{obj.title}</span>
                      </div>
                      <p className="text-xs text-[#5C4E49]">{obj.requestedFix}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-[#342B28] pt-2 border-t border-[#E6D8C3]">
                <span>Sent back to Workhorse</span>
                <ArrowRight className="w-4 h-4 text-[#5E489C]" />
              </div>
            </motion.div>

            {/* Column 3: Revised Plan & Validation */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: 0.16 }}
              className={`dream-card-hover p-6 rounded-[24px] bg-[#FFFCF7] border flex flex-col justify-between space-y-5 shadow-[0_8px_24px_rgba(52,43,40,0.04)] ${
                trial.finalValidation.verdict === 'APPROVED'
                  ? 'border-[#C9DDBB]'
                  : 'border-[#E8C98A]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#2E5837]">
                    Stage 03 · After Corrections
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      trial.finalValidation.verdict === 'APPROVED'
                        ? 'text-[#2E5837]'
                        : 'text-[#A83E2B]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {trial.finalValidation.verdict}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#342B28]">
                  Revised &amp; Validated Plan
                </h3>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between py-2 border-b border-[#E6D8C3]">
                    <span className="text-[#5C4E49]">Planned Spend (Excl. Reserve)</span>
                    <AnimatedInr
                      value={Math.max(0, finalTotal - trial.finalPlan.budget.emergencyReserve)}
                      className="font-semibold text-[#342B28]"
                    />
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E6D8C3]">
                    <span className="text-[#5C4E49]">Emergency Reserve (5%)</span>
                    <AnimatedInr
                      value={trial.finalPlan.budget.emergencyReserve}
                      className="font-semibold text-[#2E5837]"
                    />
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E6D8C3]">
                    <span className="text-[#5C4E49]">Total Allocated</span>
                    <span className="font-mono-tabular font-bold text-[#2E5837]">
                      <AnimatedInr value={finalTotal} />
                      {savings > 0 ? ` (-${formatInr(savings)})` : ''}
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#5C4E49]">
                      {trial.finalValidation.overspendInr > 0 ? 'Budget Deficit' : 'Unallocated Balance'}
                    </span>
                    <AnimatedInr
                      value={
                        trial.finalValidation.overspendInr > 0
                          ? trial.finalValidation.overspendInr
                          : Math.max(0, trial.finalValidation.remainingBudgetInr)
                      }
                      className={`font-semibold ${
                        trial.finalValidation.overspendInr > 0 ? 'text-[#A83E2B]' : 'text-[#342B28]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div
                className={`p-3.5 rounded-xl border text-xs ${
                  trial.finalValidation.verdict === 'APPROVED'
                    ? 'bg-[#C9DDBB]/35 border-[#C9DDBB] text-[#2E5837]'
                    : 'bg-[#FFBFA3]/25 border-[#FFBFA3] text-[#8F3120]'
                }`}
              >
                {trial.finalValidation.verdictSummary}
              </div>
            </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="budget-diff"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="p-6 rounded-[24px] bg-[#FFFCF7] border border-[#E6D8C3] overflow-x-auto shadow-[0_8px_24px_rgba(52,43,40,0.04)]"
            >
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-[#E6D8C3] text-xs font-semibold text-[#63544F]">
                    <th className="py-3 pr-4">Category</th>
                    <th className="py-3 px-4 text-right">Initial Plan</th>
                    <th className="py-3 px-4 text-right">Revised Plan</th>
                    <th className="py-3 pl-4 text-right">Net Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6D8C3] text-sm">
                  {budgetRows.map((row) => {
                    const delta = row.after - row.before;
                    return (
                      <tr key={row.label} className="hover:bg-[#F5EBD8]/45 transition-colors">
                        <td className="py-3 pr-4 font-medium text-[#342B28]">{row.label}</td>
                        <td className="py-3 px-4 text-right font-mono-tabular text-[#63544F]">
                          {formatInr(row.before)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono-tabular font-semibold text-[#342B28]">
                          {formatInr(row.after)}
                        </td>
                        <td
                          className={`py-3 pl-4 text-right font-mono-tabular font-semibold ${
                            delta < 0
                              ? 'text-[#2E5837]'
                              : delta > 0
                                ? 'text-[#5E489C]'
                                : 'text-[#63544F]'
                          }`}
                        >
                          {delta === 0
                            ? 'No change'
                            : delta > 0
                              ? `+${formatInr(delta)}`
                              : formatInr(delta)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-[#E6D8C3] font-bold text-sm">
                    <td className="py-3 pr-4 text-[#342B28]">Total Allocated</td>
                    <td className="py-3 px-4 text-right font-mono-tabular text-[#A83E2B]">
                      {formatInr(initialTotal)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-tabular text-[#2E5837]">
                      {formatInr(finalTotal)}
                    </td>
                    <td className="py-3 pl-4 text-right font-mono-tabular text-[#2E5837]">
                      {finalTotal - initialTotal === 0
                        ? '₹0'
                        : formatInr(finalTotal - initialTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
