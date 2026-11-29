import React, { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { InfluencerProfile, TabId } from '../data/analyticsData';
import { StreamlineLogo, UserProfileAvatar } from './Avatars';

interface TopNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  influencers: InfluencerProfile[];
  selectedInfluencerId: string;
  onSelectInfluencer: (id: string) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'analitik', label: 'Analitik' },
  { id: 'laporan', label: 'Laporan' },
  { id: 'monitoring', label: 'Monitoring' },
];

export function TopNav({
  activeTab,
  onTabChange,
  influencers,
  selectedInfluencerId,
  onSelectInfluencer,
}: TopNavProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filtered = influencers.filter(
    (inf) =>
      inf.handle.toLowerCase().includes(query.toLowerCase()) ||
      inf.name.toLowerCase().includes(query.toLowerCase()) ||
      inf.campaign.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <header className="w-full pt-5 pb-3">
      <div
        ref={containerRef}
        className="relative flex flex-wrap md:flex-nowrap items-center justify-between gap-4 bg-[#F4F6F9] rounded-full px-5 sm:px-7 py-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] border border-slate-200/60"
      >
        {/* Zone 1: Brand Mark */}
        <button
          type="button"
          onClick={() => onTabChange('analitik')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] rounded-full pr-2"
        >
          <StreamlineLogo className="w-8 h-8" />
          <span className="text-[17px] font-extrabold tracking-tight text-[#111827]">
            STREAMLINE
          </span>
        </button>

        {/* Zone 2: Navigation Tabs */}
        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-1 sm:gap-3 order-3 md:order-2 w-full md:w-auto justify-center pt-1 md:pt-0 border-t md:border-t-0 border-slate-200/70"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`px-6 sm:px-8 py-2 rounded-full text-[14px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1479F8] to-[#3B8BFF] text-white shadow-[0_4px_14px_rgba(22,119,255,0.28)]'
                    : 'text-slate-600 hover:text-[#111827] hover:bg-white/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search Trigger & User Profile */}
        <div className="flex items-center gap-3.5 shrink-0 order-2 md:order-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Cari influencer atau kampanye"
            className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1677FF] to-[#2F8BFF] text-white flex items-center justify-center shadow-[0_3px_10px_rgba(22,119,255,0.25)] hover:brightness-105 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-2.5 pr-1">
            <UserProfileAvatar className="w-10 h-10 rounded-full ring-2 ring-white shrink-0" />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-[12px] text-slate-500 font-medium">Hello!</span>
              <span className="text-[13.5px] font-bold text-[#111827] whitespace-nowrap">
                Putri Atifa
              </span>
            </div>
          </div>
        </div>

        {/* Search Popover */}
        {searchOpen && (
          <div className="absolute right-4 top-full mt-2 w-80 bg-white rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.12)] border border-slate-200 p-3 z-50">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#F4F6F9] rounded-xl border border-slate-200/80">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari @handle atau kampanye..."
                className="w-full bg-transparent text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <div className="mt-2.5 flex flex-col gap-1 max-h-60 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4">
                  Influencer tidak ditemukan.
                </p>
              ) : (
                filtered.map((inf) => {
                  const isSelected = inf.id === selectedInfluencerId;
                  return (
                    <button
                      key={inf.id}
                      type="button"
                      onClick={() => {
                        onSelectInfluencer(inf.id);
                        setSearchOpen(false);
                        setQuery('');
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-[#1677FF]/10 text-[#1677FF]'
                          : 'hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{inf.handle}</div>
                        <div className="text-xs text-slate-500 truncate">{inf.campaign}</div>
                      </div>
                      {isSelected && (
                        <span className="text-[11px] font-semibold text-[#1677FF] shrink-0">
                          Aktif
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
