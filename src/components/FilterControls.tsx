import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Filter } from 'lucide-react';
import {
  INFLUENCERS,
  PERIOD_LABELS,
  PLATFORM_MULTIPLIERS,
  type PeriodKey,
  type PlatformKey,
} from '../data/analyticsData';

interface FilterControlsProps {
  title: string;
  subtitle: string;
  period: PeriodKey;
  onPeriodChange: (period: PeriodKey) => void;
  platform: PlatformKey;
  onPlatformChange: (platform: PlatformKey) => void;
  selectedInfluencerId: string;
  onSelectInfluencer: (id: string) => void;
}

export function FilterControls({
  title,
  subtitle,
  period,
  onPeriodChange,
  platform,
  onPlatformChange,
  selectedInfluencerId,
  onSelectInfluencer,
}: FilterControlsProps) {
  const [periodMenuOpen, setPeriodMenuOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const periodRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (periodRef.current && !periodRef.current.contains(e.target as Node)) {
        setPeriodMenuOpen(false);
      }
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentInfluencer =
    INFLUENCERS.find((i) => i.id === selectedInfluencerId) || INFLUENCERS[0];
  const hasCustomFilter = platform !== 'all' || selectedInfluencerId !== INFLUENCERS[0].id;

  return (
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-4 pb-6">
      <div className="min-w-0">
        <h1 className="text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#0A0A0A] leading-[1.15]">
          {title}
        </h1>
        <p className="mt-1.5 text-[15px] text-slate-600">
          {subtitle}
          <span className="mx-2 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="font-medium text-slate-700">
            {currentInfluencer.handle} — {currentInfluencer.campaign}
          </span>
          {platform !== 'all' && (
            <>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-[#1677FF]">
                {PLATFORM_MULTIPLIERS[platform].label}
              </span>
            </>
          )}
        </p>
      </div>

      {/* Right Controls: Period Dropdown + Filter Popover */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Period Selector */}
        <div ref={periodRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setPeriodMenuOpen((prev) => !prev);
              setFilterOpen(false);
            }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F4F6F9] hover:bg-slate-200/70 text-[13.5px] font-medium text-slate-700 border border-slate-200/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
          >
            <span>{PERIOD_LABELS[period]}</span>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>

          {periodMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-[0_12px_28px_rgba(15,23,42,0.12)] border border-slate-200 p-1.5 z-40">
              {(Object.keys(PERIOD_LABELS) as PeriodKey[]).map((key) => {
                const active = key === period;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onPeriodChange(key);
                      setPeriodMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1677FF]/10 text-[#1677FF]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{PERIOD_LABELS[key]}</span>
                    {active && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Filter Button + Popover */}
        <div ref={filterRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setFilterOpen((prev) => !prev);
              setPeriodMenuOpen(false);
            }}
            className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-gradient-to-r from-[#1479F8] to-[#3B8BFF] text-white text-[13.5px] font-medium shadow-[0_4px_12px_rgba(22,119,255,0.28)] hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
          >
            <span className="w-7 h-7 rounded-full bg-white text-[#1677FF] flex items-center justify-center">
              <Filter className="w-3.5 h-3.5 fill-[#1677FF]" />
            </span>
            <span>Filter</span>
            {hasCustomFilter && (
              <span className="w-1.5 h-1.5 rounded-full bg-white" aria-label="Filter aktif" />
            )}
          </button>

          {filterOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.14)] border border-slate-200 p-4 z-40">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[13px] font-bold text-[#111827]">Filter Analitik</span>
                {hasCustomFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      onPlatformChange('all');
                      onSelectInfluencer(INFLUENCERS[0].id);
                    }}
                    className="text-xs font-medium text-[#1677FF] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div className="mb-3">
                <div className="text-[11.5px] font-semibold text-slate-500 mb-1.5">Platform</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(PLATFORM_MULTIPLIERS) as PlatformKey[]).map((key) => {
                    const active = platform === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onPlatformChange(key)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1677FF] text-white'
                            : 'bg-[#F4F6F9] text-slate-700 hover:bg-slate-200/70'
                        }`}
                      >
                        {PLATFORM_MULTIPLIERS[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-[11.5px] font-semibold text-slate-500 mb-1.5">
                  Influencer & Kampanye
                </div>
                <div className="flex flex-col gap-1">
                  {INFLUENCERS.map((inf) => {
                    const active = inf.id === selectedInfluencerId;
                    return (
                      <button
                        key={inf.id}
                        type="button"
                        onClick={() => onSelectInfluencer(inf.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between cursor-pointer ${
                          active
                            ? 'bg-[#1677FF]/10 text-[#1677FF] font-semibold'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate">{inf.handle}</div>
                          <div className="text-[11px] text-slate-500 font-normal truncate">
                            {inf.campaign}
                          </div>
                        </div>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
