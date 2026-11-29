import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Play, RotateCcw } from 'lucide-react';
import { MONITORING_STEPS, type TabId } from '../data/analyticsData';

interface MonitoringViewProps {
  onNavigateTab: (tab: TabId) => void;
}

function HourglassProgressIcon({ progress }: { progress: number }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <svg viewBox="0 0 84 84" fill="none" className="w-20 h-20 shrink-0" aria-hidden="true">
      <circle
        cx="42"
        cy="42"
        r={radius}
        stroke="#CBD5E1"
        strokeWidth="4.5"
        strokeDasharray="4 5"
      />
      <circle
        cx="42"
        cy="42"
        r={radius}
        stroke="#1F2937"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 42 42)"
        className="transition-all duration-300"
      />
      {/* Hourglass body */}
      <path
        d="M32 25H52M32 59H52M34 25C34 34 40 38 42 42C40 46 34 50 34 59M50 25C50 34 44 38 42 42C44 46 50 50 50 59"
        stroke="#111827"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M36 56L42 49L48 56H36Z" fill="#111827" />
    </svg>
  );
}

function EyesNoticeIcon() {
  return (
    <svg viewBox="0 0 64 56" fill="none" className="w-12 h-11 shrink-0" aria-hidden="true">
      <ellipse
        cx="21"
        cy="28"
        rx="12"
        ry="19"
        fill="#FFFFFF"
        stroke="#111827"
        strokeWidth="3.2"
      />
      <ellipse
        cx="43"
        cy="28"
        rx="12"
        ry="19"
        fill="#FFFFFF"
        stroke="#111827"
        strokeWidth="3.2"
      />
      <ellipse cx="25.5" cy="27" rx="5.2" ry="8.5" fill="#111827" />
      <ellipse cx="47.5" cy="27" rx="5.2" ry="8.5" fill="#111827" />
      <circle cx="27" cy="23.5" r="1.8" fill="#FFFFFF" />
      <circle cx="49" cy="23.5" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}

export function MonitoringView({ onNavigateTab }: MonitoringViewProps) {
  // Default to 60% (steps 0 and 1 completed, step 2 active) matching the prototype screenshot
  const [completedCount, setCompletedCount] = useState<number>(2);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const totalSteps = MONITORING_STEPS.length;
  const progress = Math.round((completedCount / totalSteps) * 100);
  const isComplete = completedCount >= totalSteps;

  useEffect(() => {
    if (!isRunning) return;
    if (completedCount >= totalSteps) {
      setIsRunning(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setCompletedCount((prev) => Math.min(totalSteps, prev + 1));
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [isRunning, completedCount, totalSteps]);

  const handleStartOrResume = () => {
    if (isComplete) {
      setCompletedCount(0);
    }
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCompletedCount(2);
  };

  const estimateText = isComplete
    ? 'Selesai'
    : completedCount >= 4
      ? '~ 15 Detik'
      : completedCount >= 2
        ? '~ 1 Menit'
        : '~ 2 Menit';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: 5-Step Analysis Pipeline */}
      <div className="lg:col-span-8 bg-[#F4F5F7] rounded-[22px] p-6 sm:p-8 border border-slate-200/50">
        <div className="relative">
          {MONITORING_STEPS.map((step, index) => {
            const done = index < completedCount;
            const active = index === completedCount && !isComplete;
            const isLast = index === MONITORING_STEPS.length - 1;

            return (
              <div key={step.id} className="relative flex items-start justify-between gap-4 pb-6 last:pb-0">
                {/* Vertical connector line */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-[24px] bottom-[-4px] w-[2px] bg-[#111827]"
                  />
                )}

                <div className="flex items-start gap-5 min-w-0">
                  {/* Step circle node */}
                  <div className="relative z-10 mt-1 w-6 h-6 flex items-center justify-center shrink-0">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 border-[#111827] transition-colors ${
                        done
                          ? 'bg-[#84CC16]'
                          : active
                            ? 'bg-[#1677FF]'
                            : 'bg-white'
                      }`}
                    />
                  </div>

                  {/* Title & description */}
                  <div className="min-w-0">
                    <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[#0A0A0A] tracking-tight leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#1677FF]">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Right status badge */}
                <div className="shrink-0 pt-1 flex items-center justify-end min-w-[118px]">
                  {done && (
                    <span
                      aria-label="Selesai"
                      className="w-12 h-12 rounded-full bg-[#84CC16] text-white flex items-center justify-center shadow-sm"
                    >
                      <Check className="w-7 h-7 stroke-[3]" />
                    </span>
                  )}
                  {active && (
                    <span className="text-[14px] font-bold text-[#1677FF] whitespace-nowrap">
                      Sedang Proses...
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Pipeline Controls */}
        <div className="mt-7 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleStartOrResume}
              disabled={isRunning}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#1479F8] to-[#3B8BFF] text-white text-[13px] font-semibold shadow-sm hover:brightness-105 disabled:opacity-60 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>
                {isRunning
                  ? 'Memproses...'
                  : isComplete
                    ? 'Jalankan Ulang Analisis'
                    : 'Lanjutkan Simulasi'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-700 text-[13px] font-semibold border border-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset (60%)</span>
            </button>
          </div>

          {isComplete && (
            <button
              type="button"
              onClick={() => onNavigateTab('laporan')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F52BA] text-white text-[13px] font-semibold hover:bg-[#0B3E8F] transition-colors cursor-pointer"
            >
              <span>Lihat Hasil Laporan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Right Column: 3 Stacked Status Cards */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        {/* Estimasi Selesai */}
        <div className="bg-[#F4F5F7] rounded-[22px] p-6 border border-slate-200/50 text-center">
          <h3 className="text-[19px] font-extrabold text-[#111827] mb-4">Estimasi Selesai</h3>
          <div className="flex items-center justify-center gap-4">
            <HourglassProgressIcon progress={progress} />
            <span className="text-[30px] font-extrabold text-[#4B5563] tracking-tight tabular-nums">
              {estimateText}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-[#F4F5F7] rounded-[22px] p-6 border border-slate-200/50">
          <h3 className="text-[19px] font-extrabold text-[#111827] text-center mb-4">
            Progress
          </h3>
          <div className="flex items-center gap-3.5">
            <div className="flex-1 h-8 rounded-full bg-[#CEE1FF] overflow-hidden p-0">
              <div
                className="h-full rounded-full bg-[#A88BFA] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[20px] font-extrabold text-[#111827] tabular-nums min-w-[48px] text-right">
              {progress}%
            </span>
          </div>
        </div>

        {/* Notice Card */}
        <div className="bg-[#F4F5F7] rounded-[22px] p-6 border border-slate-200/50 flex items-center gap-4">
          <EyesNoticeIcon />
          <p className="text-[15.5px] font-bold text-[#1677FF] leading-snug">
            Setelah selesai, hasil analisis akan langsung ditampilkan di dashboard
          </p>
        </div>
      </div>
    </div>
  );
}
