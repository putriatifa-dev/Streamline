import React, { useState } from 'react';
import { AnalitikView } from './components/AnalitikView';
import { FilterControls } from './components/FilterControls';
import { LaporanView } from './components/LaporanView';
import { MonitoringView } from './components/MonitoringView';
import { TopNav } from './components/TopNav';
import {
  INFLUENCERS,
  type PeriodKey,
  type PlatformKey,
  type TabId,
} from './data/analyticsData';

const PAGE_COPY: Record<TabId, { title: string; subtitle: string }> = {
  analitik: {
    title: 'Dashboard Analitik',
    subtitle: 'Monitor your business performance in real-time',
  },
  laporan: {
    title: 'Laporan Hasil Analisis',
    subtitle: 'Ringkasan lengkap performa dan pengaruh influencer',
  },
  monitoring: {
    title: 'Proses Analisis Berlangsung',
    subtitle: 'Pantau setiap tahap analisis secara real time',
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('analitik');
  const [period, setPeriod] = useState<PeriodKey>('this-month');
  const [platform, setPlatform] = useState<PlatformKey>('all');
  const [selectedInfluencerId, setSelectedInfluencerId] = useState<string>(INFLUENCERS[0].id);

  const selectedInfluencer =
    INFLUENCERS.find((inf) => inf.id === selectedInfluencerId) || INFLUENCERS[0];

  const { title, subtitle } = PAGE_COPY[activeTab];

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8 pb-12">
        <TopNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          influencers={INFLUENCERS}
          selectedInfluencerId={selectedInfluencer.id}
          onSelectInfluencer={setSelectedInfluencerId}
        />

        <main>
          <FilterControls
            title={title}
            subtitle={subtitle}
            period={period}
            onPeriodChange={setPeriod}
            platform={platform}
            onPlatformChange={setPlatform}
            selectedInfluencerId={selectedInfluencer.id}
            onSelectInfluencer={setSelectedInfluencerId}
          />

          {activeTab === 'analitik' && (
            <AnalitikView
              influencer={selectedInfluencer}
              period={period}
              platform={platform}
            />
          )}

          {activeTab === 'laporan' && (
            <LaporanView
              influencer={selectedInfluencer}
              period={period}
              platform={platform}
            />
          )}

          {activeTab === 'monitoring' && (
            <MonitoringView onNavigateTab={setActiveTab} />
          )}
        </main>
      </div>
    </div>
  );
}
