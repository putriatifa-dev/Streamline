import React, { useState } from 'react';
import { Heart, MessageCircle, Play, User } from 'lucide-react';
import {
  PLATFORM_MULTIPLIERS,
  scaleMetricValue,
  type InfluencerProfile,
  type PeriodKey,
  type PlatformKey,
} from '../data/analyticsData';
import { PerformanceLineChart, SentimentDonutChart } from './Charts';

interface AnalitikViewProps {
  influencer: InfluencerProfile;
  period: PeriodKey;
  platform: PlatformKey;
}

export function AnalitikView({ influencer, period, platform }: AnalitikViewProps) {
  const [selectedMetric, setSelectedMetric] = useState<'followers' | 'likes' | 'komentar' | 'views'>(
    'followers'
  );

  const periodData = influencer.periods[period];
  const factor = PLATFORM_MULTIPLIERS[platform].factor;

  const scaledTrend = periodData.trend.map((pt) => ({
    month: pt.month,
    reach: Math.max(1, Math.round(pt.reach * (0.55 + factor * 0.45))),
    engagement: Math.max(1, Math.round(pt.engagement * (0.55 + factor * 0.45))),
    conversions: Math.max(0, Math.round(pt.conversions * (0.55 + factor * 0.45))),
  }));

  const cards = [
    {
      id: 'followers' as const,
      label: 'Followers',
      value: scaleMetricValue(periodData.followers.value, factor),
      delta: periodData.followers.delta,
      isHero: true,
    },
    {
      id: 'likes' as const,
      label: 'Likes',
      value: scaleMetricValue(periodData.likes.value, factor),
      delta: periodData.likes.delta,
      isHero: false,
    },
    {
      id: 'komentar' as const,
      label: 'Komentar',
      value: scaleMetricValue(periodData.komentar.value, factor),
      delta: periodData.komentar.deltaLabel || periodData.komentar.delta,
      isHero: false,
    },
    {
      id: 'views' as const,
      label: 'Views',
      value: scaleMetricValue(periodData.views.value, factor),
      delta: periodData.views.delta,
      isHero: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const isSelected = selectedMetric === card.id;

          if (card.isHero) {
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setSelectedMetric(card.id)}
                className={`text-left rounded-[20px] p-6 bg-gradient-to-br from-[#1479F8] to-[#3B8BFF] text-white shadow-[0_10px_24px_rgba(22,119,255,0.22)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                  isSelected ? 'ring-2 ring-[#0F4EC7]/40 ring-offset-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[15px] font-medium text-white/90">{card.label}</span>
                  <span className="w-11 h-11 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center shrink-0 shadow-sm">
                    <User className="w-6 h-6 fill-[#0A0A0A]" />
                  </span>
                </div>
                <div className="mt-1 text-[34px] font-extrabold tracking-tight tabular-nums leading-none">
                  {card.value}
                </div>
                <div className="mt-3 text-[14.5px] font-bold text-white tabular-nums">
                  {card.delta}
                </div>
              </button>
            );
          }

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedMetric(card.id)}
              className={`text-left rounded-[20px] p-6 bg-[#F4F5F7] hover:bg-[#ECEFF3] border transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                isSelected ? 'border-[#1677FF]/45 shadow-sm' : 'border-transparent'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-[15px] font-medium text-slate-600">{card.label}</span>
                {card.id === 'likes' && (
                  <span className="w-11 h-11 rounded-full bg-[#DC143C] text-white flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 fill-white" />
                  </span>
                )}
                {card.id === 'komentar' && (
                  <span className="w-11 h-11 rounded-full bg-[#3B8BFF] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 fill-white" />
                  </span>
                )}
                {card.id === 'views' && (
                  <span className="w-11 h-11 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center shrink-0">
                    <Play className="w-5 h-5 ml-0.5" />
                  </span>
                )}
              </div>

              <div
                className={`mt-1 text-[34px] font-extrabold tracking-tight tabular-nums leading-none ${
                  card.id === 'komentar' ? 'text-[#257BF4]' : 'text-[#0A0A0A]'
                }`}
              >
                {card.value}
              </div>

              <div
                className={`mt-3 text-[14.5px] font-bold tabular-nums ${
                  card.id === 'likes' ? 'text-[#1677FF]' : 'text-[#0A0A0A]'
                }`}
              >
                {card.delta}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom 2-Column Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-[#F4F5F7] rounded-[20px] p-6 border border-slate-200/50">
          <PerformanceLineChart data={scaledTrend} />
        </div>

        <div className="lg:col-span-5 bg-[#F4F5F7] rounded-[20px] p-6 border border-slate-200/50">
          <SentimentDonutChart sentiment={periodData.sentiment} />
        </div>
      </div>
    </div>
  );
}
