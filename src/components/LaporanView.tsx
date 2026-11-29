import React from 'react';
import { Download, Heart, MessageCircle, Play, UserPlus } from 'lucide-react';
import {
  PLATFORM_MULTIPLIERS,
  scaleMetricValue,
  type InfluencerProfile,
  type PeriodKey,
  type PlatformKey,
} from '../data/analyticsData';
import { InfluencerIllustrationAvatar } from './Avatars';
import { FakeAudiencePieChart, SentimentDonutChart } from './Charts';

interface LaporanViewProps {
  influencer: InfluencerProfile;
  period: PeriodKey;
  platform: PlatformKey;
}

function CalendarNovIcon() {
  return (
    <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
      <rect
        x="6"
        y="12"
        width="44"
        height="38"
        rx="6"
        fill="#FFFFFF"
        stroke="#1F2937"
        strokeWidth="2.4"
      />
      <path d="M6 21H50" stroke="#1F2937" strokeWidth="2.4" />
      <rect x="13" y="6" width="5" height="10" rx="2.5" fill="#1F2937" />
      <rect x="25.5" y="6" width="5" height="10" rx="2.5" fill="#1F2937" />
      <rect x="38" y="6" width="5" height="10" rx="2.5" fill="#1F2937" />
      <text
        x="28"
        y="40"
        textAnchor="middle"
        className="fill-slate-400 text-[13px] font-bold tracking-wider"
      >
        NOV
      </text>
    </svg>
  );
}

function BlueStarsCluster() {
  return (
    <svg viewBox="0 0 88 70" fill="none" className="w-20 h-16 shrink-0" aria-hidden="true">
      <path
        d="M28 8L32.5 18.5L43.5 19.5L35 27L37.5 38L28 32L18.5 38L21 27L12.5 19.5L23.5 18.5L28 8Z"
        stroke="#0F52BA"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="#EFF6FF"
      />
      <path
        d="M64 24L67.5 32.5L76.5 33.5L69.5 39.5L71.5 48.5L64 43.5L56.5 48.5L58.5 39.5L51.5 33.5L60.5 32.5L64 24Z"
        stroke="#0F52BA"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="#EFF6FF"
      />
      <path
        d="M36 42L38.8 48.8L46 49.5L40.5 54.2L42.2 61.5L36 57.5L29.8 61.5L31.5 54.2L26 49.5L33.2 48.8L36 42Z"
        stroke="#0F52BA"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="#EFF6FF"
      />
    </svg>
  );
}

export function LaporanView({ influencer, period, platform }: LaporanViewProps) {
  const periodData = influencer.periods[period];
  const factor = PLATFORM_MULTIPLIERS[platform].factor;

  const followersVal = scaleMetricValue(periodData.followers.value, factor);
  const likesVal = scaleMetricValue(periodData.likes.value, factor);
  const komentarVal = scaleMetricValue(periodData.komentar.value, factor);
  const viewsVal = scaleMetricValue(periodData.views.value, factor);

  const handleExportCsv = () => {
    const rows = [
      ['Influencer', influencer.handle],
      ['Nama', influencer.name],
      ['Kampanye', influencer.campaign],
      ['Platform', PLATFORM_MULTIPLIERS[platform].label],
      ['Periode', periodData.dateRangeLabel],
      ['Skor Pengaruh', `${periodData.influenceScore}/10`],
      ['Followers', `${followersVal} (${periodData.followers.delta})`],
      ['Likes', `${likesVal} (${periodData.likes.delta})`],
      ['Komentar', `${komentarVal} (${periodData.komentar.delta})`],
      ['Views', `${viewsVal} (${periodData.views.delta})`],
      ['Sentimen Positif', `${periodData.sentiment.positif}%`],
      ['Sentimen Netral', `${periodData.sentiment.netral}%`],
      ['Sentimen Negatif', `${periodData.sentiment.negatif}%`],
      ['Akun Asli', `${periodData.audience.realPercent}%`],
      ['Akun Palsu', `${periodData.audience.fakePercent}%`],
      ['Rekomendasi', periodData.recommendation],
    ];
    const csvContent = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-${influencer.id}-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Top 3-Column Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Influencer Profile Card */}
        <div className="lg:col-span-5 rounded-[20px] p-5 bg-gradient-to-br from-[#1479F8] to-[#3B8BFF] text-white shadow-[0_10px_24px_rgba(22,119,255,0.22)] flex items-center gap-5">
          <div className="shrink-0">
            <InfluencerIllustrationAvatar
              variant={influencer.avatarVariant}
              className="w-24 h-24 rounded-full ring-4 ring-white/25"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[26px] sm:text-[28px] font-extrabold tracking-tight leading-tight truncate">
              {influencer.handle}
            </div>
            <div className="text-[14.5px] font-medium text-white/90 mt-0.5">
              {influencer.role}
            </div>
            <div className="mt-2.5 inline-block bg-white text-[#D63354] text-[13px] font-bold px-4 py-1.5 rounded-full shadow-sm">
              {influencer.campaign}
            </div>
          </div>
        </div>

        {/* Periode Analisis */}
        <div className="lg:col-span-3 rounded-[20px] p-5 bg-[#F4F5F7] border border-slate-200/50 flex flex-col justify-center items-center text-center">
          <h3 className="text-[17px] font-bold text-[#111827] mb-3">Periode Analisis</h3>
          <div className="flex items-center gap-3">
            <CalendarNovIcon />
            <span className="text-[22px] sm:text-[24px] font-extrabold text-[#1677FF] tracking-tight whitespace-nowrap">
              {periodData.dateRangeLabel}
            </span>
          </div>
        </div>

        {/* Skor Pengaruh Influencer */}
        <div className="lg:col-span-4 rounded-[20px] p-5 bg-[#F4F5F7] border border-slate-200/50 flex flex-col justify-center">
          <h3 className="text-[17px] font-bold text-[#111827] text-center mb-2">
            Skor Pengaruh Influencer
          </h3>
          <div className="flex items-center justify-center gap-5">
            <span className="text-[40px] font-extrabold text-[#111827] tracking-tight tabular-nums leading-none">
              {periodData.influenceScore.toFixed(1)}/10
            </span>
            <BlueStarsCluster />
          </div>
        </div>
      </div>

      {/* Middle 3-Column Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
        {/* Ringkasan Performa */}
        <div className="lg:col-span-4 rounded-[20px] p-6 bg-[#F4F5F7] border border-slate-200/50 flex flex-col justify-between">
          <h3 className="text-[18px] font-bold text-[#111827] tracking-tight mb-4">
            Ringkasan Performa
          </h3>

          <div className="space-y-4 my-auto">
            <div className="grid grid-cols-[32px_1fr_auto_auto] items-center gap-3">
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-[#0A0A0A]">
                <UserPlus className="w-5 h-5" />
              </span>
              <span className="text-[14.5px] font-semibold text-[#111827]">Followers</span>
              <span className="text-[19px] font-extrabold text-[#1677FF] tabular-nums">
                {followersVal}
              </span>
              <span className="text-[13.5px] font-bold text-[#111827] tabular-nums text-right min-w-[48px]">
                {periodData.followers.delta}
              </span>
            </div>

            <div className="grid grid-cols-[32px_1fr_auto_auto] items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#DC143C] text-white flex items-center justify-center">
                <Heart className="w-4 h-4 fill-white" />
              </span>
              <span className="text-[14.5px] font-semibold text-[#111827]">Likes</span>
              <span className="text-[19px] font-extrabold text-[#111827] tabular-nums">
                {likesVal}
              </span>
              <span className="text-[13.5px] font-bold text-[#1677FF] tabular-nums text-right min-w-[48px]">
                {periodData.likes.delta}
              </span>
            </div>

            <div className="grid grid-cols-[32px_1fr_auto_auto] items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#111827] text-white flex items-center justify-center">
                <MessageCircle className="w-4 h-4 fill-white" />
              </span>
              <span className="text-[14.5px] font-semibold text-[#111827]">Komentar</span>
              <span className="text-[19px] font-extrabold text-[#111827] tabular-nums">
                {komentarVal}
              </span>
              <span className="text-[13.5px] font-bold text-[#1677FF] tabular-nums text-right min-w-[48px]">
                {periodData.komentar.delta}
              </span>
            </div>

            <div className="grid grid-cols-[32px_1fr_auto_auto] items-center gap-3">
              <span className="w-8 h-8 rounded-full border-2 border-[#111827] text-[#111827] flex items-center justify-center">
                <Play className="w-3.5 h-3.5 fill-[#111827] ml-0.5" />
              </span>
              <span className="text-[14.5px] font-semibold text-[#111827]">Views</span>
              <span className="text-[19px] font-extrabold text-[#1677FF] tabular-nums">
                {viewsVal}
              </span>
              <span className="text-[13.5px] font-bold text-[#111827] tabular-nums text-right min-w-[48px]">
                {periodData.views.delta}
              </span>
            </div>
          </div>
        </div>

        {/* Deteksi Audiens Palsu */}
        <div className="lg:col-span-4 rounded-[20px] p-6 bg-[#F4F5F7] border border-slate-200/50">
          <FakeAudiencePieChart audience={periodData.audience} />
        </div>

        {/* Analisis Sentimen */}
        <div className="lg:col-span-4 rounded-[20px] p-6 bg-[#F4F5F7] border border-slate-200/50">
          <SentimentDonutChart sentiment={periodData.sentiment} compact />
        </div>
      </div>

      {/* Recommendation Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 px-1">
        <p className="text-[14.5px] font-bold text-[#0F52BA] leading-relaxed">
          {periodData.recommendation}
        </p>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F6F9] hover:bg-slate-200/80 text-[#111827] text-[13px] font-semibold border border-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
        >
          <Download className="w-4 h-4 text-[#1677FF]" />
          <span>Unduh CSV</span>
        </button>
      </div>
    </div>
  );
}
