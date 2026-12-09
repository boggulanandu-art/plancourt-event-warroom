import React, { useState } from 'react';
import { Calendar, IndianRupee, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { EVENT_TYPES, validateEventForm, type FormValidationErrors } from '../lib/formValidation';
import type { EventBrief, EventType } from '../lib/types';
import { AnimatedInr } from './DreamscapeMotion';

interface EventFormProps {
  onSubmitBrief: (brief: EventBrief) => void;
}

export const EventForm: React.FC<EventFormProps> = ({ onSubmitBrief }) => {
  const [eventName, setEventName] = useState('');
  const [eventType, setEventType] = useState<EventType>('College Fest');
  const [eventDate, setEventDate] = useState('2026-12-28');
  const [budgetInr, setBudgetInr] = useState('45000');
  const [guests, setGuests] = useState('120');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormValidationErrors>({});

  const parsedBudget = Number(budgetInr);
  const parsedGuests = Number(guests);
  const perGuestPreview =
    Number.isFinite(parsedBudget) && Number.isFinite(parsedGuests) && parsedGuests > 0 && parsedBudget > 0
      ? Math.round(parsedBudget / parsedGuests)
      : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEventForm({
      eventName,
      eventType,
      eventDate,
      budgetInr,
      guests,
      description,
    });

    if (!check.valid || !check.parsed) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    onSubmitBrief(check.parsed);
  };

  return (
    <section id="create-event" className="relative z-10 py-14 sm:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Storytelling Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-4 lg:sticky lg:top-24 space-y-5"
          >
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#5E489C]">
                Step 01 · Event Brief Intake
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#342B28]">
                Put Your Event Brief on Trial
              </h2>
              <p className="text-sm sm:text-base text-[#5C4E49] leading-relaxed">
                Enter any custom event name, type, date, INR budget, and guest count. PlanCourt
                dynamically builds, challenges, revises, and audits your plan across all 8
                validation checks.
              </p>
            </div>

            {/* Primary Engine Card — Simulated Multi-Agent Engine */}
            <div className="p-4 rounded-2xl bg-[#FFFCF7] border border-[#B9DDF2] space-y-2.5 shadow-[0_6px_20px_rgba(52,43,40,0.04)]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#342B28]">Simulated Multi-Agent Engine</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#B9DDF2]/35 text-[#2D6484] border border-[#B9DDF2]">
                  <ShieldCheck className="w-3 h-3" />
                  Simulated Mode
                </span>
              </div>
              <p className="text-xs text-[#63544F] leading-relaxed">
                Runs three specialized planning agents (Mastermind → Workhorse → Devil&apos;s
                Advocate) plus deterministic 8-check validation instantaneously for any custom event.
              </p>
            </div>

            {perGuestPreview !== null && (
              <div className="p-4 rounded-2xl bg-[#F5EBD8]/55 border border-[#E8C98A]/70">
                <p className="text-xs font-medium text-[#63544F] mb-1">Live Budget Density</p>
                <p className="text-2xl font-bold text-[#342B28]">
                  <AnimatedInr value={perGuestPreview} />
                  <span className="text-sm font-normal text-[#63544F]"> / guest</span>
                </p>
                <p className="text-xs text-[#5C4E49] mt-1">
                  {perGuestPreview < 120
                    ? 'Tight per-guest allocation — Devil’s Advocate will scrutinize catering feasibility.'
                    : 'Balanced per-guest room for venue, catering, AV, and emergency reserve.'}
                </p>
              </div>
            )}
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-8"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-[26px] bg-[#FFFCF7] border border-[#E6D8C3] shadow-[0_14px_38px_rgba(52,43,40,0.06)] space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Event Name */}
                <div className="sm:col-span-2">
                  <label htmlFor="event-name" className="block text-sm font-semibold text-[#342B28] mb-1.5">
                    Event Name
                  </label>
                  <input
                    id="event-name"
                    type="text"
                    value={eventName}
                    onChange={(e) => {
                      setEventName(e.target.value);
                      if (errors.eventName) setErrors((prev) => ({ ...prev, eventName: undefined }));
                    }}
                    placeholder="e.g., Horizon Tech Summit 2026"
                    aria-invalid={Boolean(errors.eventName)}
                    aria-describedby={errors.eventName ? 'event-name-error' : undefined}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border bg-[#FFF9F0]/70 text-sm text-[#342B28] placeholder:text-[#9A8B85] transition-all focus:outline-none focus:bg-white focus:ring-2 ${
                      errors.eventName
                        ? 'border-[#D95D43] focus:ring-[#FFBFA3]/60'
                        : 'border-[#E6D8C3] hover:border-[#CBB89D] focus:border-[#9A7FF0] focus:ring-[#C8B6FF]/45'
                    }`}
                  />
                  {errors.eventName && (
                    <p id="event-name-error" className="mt-1.5 text-xs font-medium text-[#A83E2B]">
                      {errors.eventName}
                    </p>
                  )}
                </div>

                {/* Event Type */}
                <div>
                  <label htmlFor="event-type" className="block text-sm font-semibold text-[#342B28] mb-1.5">
                    Event Type
                  </label>
                  <select
                    id="event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as EventType)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#E6D8C3] bg-[#FFF9F0]/70 text-sm text-[#342B28] hover:border-[#CBB89D] focus:outline-none focus:bg-white focus:border-[#9A7FF0] focus:ring-2 focus:ring-[#C8B6FF]/45 transition-all"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Event Date */}
                <div>
                  <label htmlFor="event-date" className="block text-sm font-semibold text-[#342B28] mb-1.5">
                    Event Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#63544F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="event-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => {
                        setEventDate(e.target.value);
                        if (errors.eventDate) setErrors((prev) => ({ ...prev, eventDate: undefined }));
                      }}
                      aria-invalid={Boolean(errors.eventDate)}
                      aria-describedby={errors.eventDate ? 'event-date-error' : undefined}
                      className={`w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border bg-[#FFF9F0]/70 text-sm font-mono-tabular text-[#342B28] transition-all focus:outline-none focus:bg-white focus:ring-2 ${
                        errors.eventDate
                          ? 'border-[#D95D43] focus:ring-[#FFBFA3]/60'
                          : 'border-[#E6D8C3] hover:border-[#CBB89D] focus:border-[#9A7FF0] focus:ring-[#C8B6FF]/45'
                      }`}
                    />
                  </div>
                  {errors.eventDate && (
                    <p id="event-date-error" className="mt-1.5 text-xs font-medium text-[#A83E2B]">
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                {/* Total Budget INR */}
                <div>
                  <label htmlFor="event-budget" className="block text-sm font-semibold text-[#342B28] mb-1.5">
                    Total Budget (INR)
                  </label>
                  <div className="relative">
                    <IndianRupee className="w-4 h-4 text-[#63544F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="event-budget"
                      type="number"
                      min={1000}
                      step={500}
                      value={budgetInr}
                      onChange={(e) => {
                        setBudgetInr(e.target.value);
                        if (errors.budgetInr) setErrors((prev) => ({ ...prev, budgetInr: undefined }));
                      }}
                      placeholder="50000"
                      aria-invalid={Boolean(errors.budgetInr)}
                      aria-describedby={errors.budgetInr ? 'event-budget-error' : undefined}
                      className={`w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border bg-[#FFF9F0]/70 text-sm font-mono-tabular text-[#342B28] placeholder:text-[#9A8B85] transition-all focus:outline-none focus:bg-white focus:ring-2 ${
                        errors.budgetInr
                          ? 'border-[#D95D43] focus:ring-[#FFBFA3]/60'
                          : 'border-[#E6D8C3] hover:border-[#CBB89D] focus:border-[#9A7FF0] focus:ring-[#C8B6FF]/45'
                      }`}
                    />
                  </div>
                  {errors.budgetInr && (
                    <p id="event-budget-error" className="mt-1.5 text-xs font-medium text-[#A83E2B]">
                      {errors.budgetInr}
                    </p>
                  )}
                </div>

                {/* Expected Guests */}
                <div>
                  <label htmlFor="event-guests" className="block text-sm font-semibold text-[#342B28] mb-1.5">
                    Expected Guests
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-[#63544F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="event-guests"
                      type="number"
                      min={1}
                      max={50000}
                      value={guests}
                      onChange={(e) => {
                        setGuests(e.target.value);
                        if (errors.guests) setErrors((prev) => ({ ...prev, guests: undefined }));
                      }}
                      placeholder="120"
                      aria-invalid={Boolean(errors.guests)}
                      aria-describedby={errors.guests ? 'event-guests-error' : undefined}
                      className={`w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border bg-[#FFF9F0]/70 text-sm font-mono-tabular text-[#342B28] placeholder:text-[#9A8B85] transition-all focus:outline-none focus:bg-white focus:ring-2 ${
                        errors.guests
                          ? 'border-[#D95D43] focus:ring-[#FFBFA3]/60'
                          : 'border-[#E6D8C3] hover:border-[#CBB89D] focus:border-[#9A7FF0] focus:ring-[#C8B6FF]/45'
                      }`}
                    />
                  </div>
                  {errors.guests && (
                    <p id="event-guests-error" className="mt-1.5 text-xs font-medium text-[#A83E2B]">
                      {errors.guests}
                    </p>
                  )}
                </div>

                {/* Optional Event Description */}
                <div className="sm:col-span-2">
                  <label htmlFor="event-desc" className="block text-sm font-semibold text-[#342B28] mb-1.5">
                    Event Notes &amp; Priorities <span className="font-normal text-[#63544F]">(Optional)</span>
                  </label>
                  <textarea
                    id="event-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
                    }}
                    placeholder="e.g., Outdoor courtyard evening session, acoustic band, veg snacks, projector needed..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'event-desc-error' : undefined}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6D8C3] bg-[#FFF9F0]/70 text-sm text-[#342B28] placeholder:text-[#9A8B85] hover:border-[#CBB89D] focus:outline-none focus:bg-white focus:border-[#9A7FF0] focus:ring-2 focus:ring-[#C8B6FF]/45 transition-all"
                  />
                  {errors.description && (
                    <p id="event-desc-error" className="mt-1.5 text-xs font-medium text-[#A83E2B]">
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E6D8C3]">
                <p className="text-xs text-[#63544F]">
                  Devil&apos;s Advocate runs up to 2 correction rounds before issuing the final verdict.
                </p>

                <button
                  type="submit"
                  className="dream-btn-glow inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-[#342B28] text-[#FFF9F0] text-sm font-semibold hover:bg-[#463A36] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-[#E8C98A]" />
                  Run Simulated Trial
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
