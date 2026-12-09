import { useCallback, useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { CaughtAndFixed } from './components/CaughtAndFixed';
import {
  DreamscapeAmbientLayer,
  FloatingWorkflowNotification,
  type WorkflowNotificationState,
} from './components/DreamscapeMotion';
import { EventDashboard } from './components/EventDashboard';
import { EventForm } from './components/EventForm';
import { HeroSection } from './components/HeroSection';
import { LiveCourtroom } from './components/LiveCourtroom';
import { ToastContainer, type ToastMessage } from './components/Toast';
import { TopNav } from './components/TopNav';
import { WhatIfChallenge } from './components/WhatIfChallenge';
import {
  buildCollegeFestDemo,
  buildSimulatedCustomTrial,
  buildWorkshopDemo,
} from './lib/demoData';
import type {
  EventBrief,
  TrialResult,
  WhatIfAnalysis,
  WhatIfScenarioType,
} from './lib/types';
import { runSmartValidation } from './lib/validator';
import { applyWhatIfChallenge } from './lib/whatIf';

export default function App() {
  const [trial, setTrial] = useState<TrialResult | null>(null);
  const [activeSection, setActiveSection] = useState<string>('create-event');
  const [whatIfScenario, setWhatIfScenario] = useState<WhatIfScenarioType | null>(null);
  const [whatIfAnalysis, setWhatIfAnalysis] = useState<WhatIfAnalysis | null>(null);
  const [workflowNotification, setWorkflowNotification] =
    useState<WorkflowNotificationState | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((tone: ToastMessage['tone'], text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, tone, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      setTrial(buildCollegeFestDemo());
    }
  }, []);

  useEffect(() => {
    const ids = ['create-event', 'live-courtroom', 'caught-and-fixed', 'event-dashboard'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'create-event';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [trial]);

  const scrollToElement = (id: string) => {
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  const handleStartDemoPreset = (preset: 'college-fest' | 'workshop') => {
    const result = preset === 'college-fest' ? buildCollegeFestDemo() : buildWorkshopDemo();
    setWhatIfScenario(null);
    setWhatIfAnalysis(null);
    setTrial(result);
    pushToast(
      'info',
      `Loaded ${preset === 'college-fest' ? 'Demo 1: College Fest' : 'Demo 2: Workshop'} (Simulated Demonstration).`
    );
    scrollToElement('live-courtroom');
  };

  const handleRunCustomBrief = (brief: EventBrief) => {
    setWhatIfScenario(null);
    setWhatIfAnalysis(null);
    const sim = buildSimulatedCustomTrial(brief);
    setTrial(sim);
    pushToast('success', `Simulated multi-agent trial completed for "${brief.eventName}".`);
    scrollToElement('live-courtroom');
  };

  const handleRunWhatIf = async (scenario: WhatIfScenarioType) => {
    if (!trial) return;
    setWhatIfScenario(scenario);
    const localAnalysis = applyWhatIfChallenge(trial, scenario);
    setWhatIfAnalysis(localAnalysis);
    setWorkflowNotification({
      id: `whatif-${scenario}-${Date.now()}`,
      stage: 'verdict',
      title: `What-If Verdict: ${localAnalysis.validation.verdict}`,
      detail: localAnalysis.validation.verdictSummary,
      verdict: localAnalysis.validation.verdict,
    });
    pushToast('info', `Recalculated constraints for "${localAnalysis.title}".`);
  };

  const handleResetWhatIf = () => {
    setWhatIfScenario(null);
    setWhatIfAnalysis(null);
    if (trial) {
      setWorkflowNotification({
        id: `reset-${trial.id}-${Date.now()}`,
        stage: 'verdict',
        title: `Baseline Verdict: ${trial.finalValidation.verdict}`,
        detail: trial.finalValidation.verdictSummary,
        verdict: trial.finalValidation.verdict,
      });
    }
    pushToast('info', 'Reset constraints back to validated baseline.');
  };

  const handleToggleChecklistTask = (taskId: string) => {
    if (whatIfAnalysis) {
      const updatedChecklist = whatIfAnalysis.recalculatedPlan.checklist.map((item) =>
        item.id === taskId ? { ...item, completed: !item.completed } : item
      );
      const updatedPlan = { ...whatIfAnalysis.recalculatedPlan, checklist: updatedChecklist };
      const updatedValidation = runSmartValidation(updatedPlan, whatIfAnalysis.updatedBrief);
      setWhatIfAnalysis({
        ...whatIfAnalysis,
        recalculatedPlan: updatedPlan,
        validation: updatedValidation,
      });
      return;
    }

    if (!trial) return;
    const updatedChecklist = trial.finalPlan.checklist.map((item) =>
      item.id === taskId ? { ...item, completed: !item.completed } : item
    );
    const updatedPlan = { ...trial.finalPlan, checklist: updatedChecklist };
    const updatedValidation = runSmartValidation(updatedPlan, trial.brief);
    setTrial({
      ...trial,
      finalPlan: updatedPlan,
      finalValidation: updatedValidation,
    });
  };

  const handleCourtroomNotification = useCallback(
    (next: WorkflowNotificationState | null) => {
      if (whatIfAnalysis) return;
      setWorkflowNotification(next);
    },
    [whatIfAnalysis]
  );

  const dashboardBrief = whatIfAnalysis ? whatIfAnalysis.updatedBrief : trial?.brief;
  const dashboardPlan = whatIfAnalysis ? whatIfAnalysis.recalculatedPlan : trial?.finalPlan;
  const dashboardValidation = whatIfAnalysis ? whatIfAnalysis.validation : trial?.finalValidation;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#FFF9F0] text-[#342B28]">
        <DreamscapeAmbientLayer />
        <FloatingWorkflowNotification notification={workflowNotification} />

        <TopNav
          activeSection={activeSection}
          onStartDemo={() => handleStartDemoPreset('college-fest')}
          hasActiveTrial={Boolean(trial)}
        />

        <main className="relative z-10 flex-1">
          <HeroSection
            onStartDemoPreset={handleStartDemoPreset}
            onJumpToForm={() => scrollToElement('create-event')}
            activeBrief={dashboardBrief}
            activePlan={dashboardPlan}
            activeValidation={dashboardValidation}
            isWhatIfActive={Boolean(whatIfAnalysis)}
          />

          <EventForm onSubmitBrief={handleRunCustomBrief} />

          {!trial && (
            <section
              id="live-courtroom"
              className="relative z-10 py-12 sm:py-16 border-t border-[#E6D8C3] bg-[#F5EBD8]/35"
            >
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="p-8 sm:p-10 rounded-[26px] bg-[#FFFCF7] border border-[#E6D8C3] text-center space-y-4 max-w-2xl mx-auto shadow-[0_10px_28px_rgba(52,43,40,0.05)]">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#F5EBD8] text-[#342B28] border border-[#E8C98A]">
                    <Scale className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#342B28]">
                    Courtroom Ready for Your First Event Plan
                  </h2>
                  <p className="text-sm text-[#5C4E49] leading-relaxed">
                    Submit your event details above or launch one of our instant simulated trials to
                    watch Mastermind, Workhorse, and Devil&apos;s Advocate challenge and validate a
                    plan end-to-end.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleStartDemoPreset('college-fest')}
                      className="dream-btn-glow min-h-[42px] px-5 py-2 rounded-xl bg-[#342B28] text-[#FFF9F0] text-sm font-semibold hover:bg-[#463A36]"
                    >
                      Launch College Fest Demo (₹50,000)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStartDemoPreset('workshop')}
                      className="dream-btn-glow min-h-[42px] px-5 py-2 rounded-xl bg-[#FFFCF7] border border-[#B9DDF2] text-[#342B28] text-sm font-semibold hover:bg-[#B9DDF2]/20"
                    >
                      Launch Workshop Demo (₹15,000)
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {trial && (
            <>
              <LiveCourtroom
                trial={trial}
                onNotificationChange={handleCourtroomNotification}
              />
              <CaughtAndFixed trial={trial} />
              <WhatIfChallenge
                activeScenario={whatIfScenario}
                analysis={whatIfAnalysis}
                isLoading={false}
                onRunChallenge={handleRunWhatIf}
                onResetChallenge={handleResetWhatIf}
              />
              {dashboardBrief && dashboardPlan && dashboardValidation && (
                <EventDashboard
                  brief={dashboardBrief}
                  plan={dashboardPlan}
                  validation={dashboardValidation}
                  objections={trial.objections}
                  isWhatIfActive={Boolean(whatIfAnalysis)}
                  onToggleChecklistTask={handleToggleChecklistTask}
                />
              )}
            </>
          )}
        </main>

        <footer className="relative z-10 border-t border-[#E6D8C3] bg-[#FFFCF7] py-6">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#63544F]">
            <p className="font-semibold text-[#342B28]">
              PlanCourt — The Event War Room
            </p>
            <p>
              Three specialized planning agents challenge, correct, and validate your event plan
              via our Simulated Multi-Agent Engine.
            </p>
          </div>
        </footer>

        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
