export type TabId = 'analitik' | 'laporan' | 'monitoring';
export type PeriodKey = 'this-month' | 'last-month' | 'last-3-months';
export type PlatformKey = 'all' | 'instagram' | 'tiktok' | 'youtube';

export interface MetricStat {
  value: string;
  delta: string;
  deltaLabel?: string;
}

export interface TrendSeriesPoint {
  month: string;
  reach: number;
  engagement: number;
  conversions: number;
}

export interface SentimentBreakdown {
  positif: number;
  netral: number;
  negatif: number;
  totalComments: number;
}

export interface AudienceAuthenticity {
  realPercent: number;
  fakePercent: number;
  realCount: string;
  fakeCount: string;
}

export interface InfluencerProfile {
  id: string;
  handle: string;
  name: string;
  role: string;
  campaign: string;
  primaryPlatform: Exclude<PlatformKey, 'all'>;
  avatarVariant: 'tifaja' | 'naura' | 'rizky';
  periods: Record<
    PeriodKey,
    {
      dateRangeLabel: string;
      influenceScore: number;
      followers: MetricStat;
      likes: MetricStat;
      komentar: MetricStat;
      views: MetricStat;
      trend: TrendSeriesPoint[];
      sentiment: SentimentBreakdown;
      audience: AudienceAuthenticity;
      recommendation: string;
    }
  >;
}

export const PERIOD_LABELS: Record<PeriodKey, string> = {
  'this-month': 'This Month',
  'last-month': 'Last Month',
  'last-3-months': 'Last 3 Months',
};

export const PLATFORM_MULTIPLIERS: Record<PlatformKey, { label: string; factor: number }> = {
  all: { label: 'Semua Platform', factor: 1 },
  instagram: { label: 'Instagram', factor: 0.56 },
  tiktok: { label: 'TikTok', factor: 0.32 },
  youtube: { label: 'YouTube', factor: 0.12 },
};

export const INFLUENCERS: InfluencerProfile[] = [
  {
    id: 'tifaja2307',
    handle: '@tifaja2307',
    name: 'Tifa Azzahra',
    role: 'Social Media Influencer',
    campaign: 'Campaign Brand Teazi',
    primaryPlatform: 'instagram',
    avatarVariant: 'tifaja',
    periods: {
      'this-month': {
        dateRangeLabel: '1–7 November',
        influenceScore: 8.7,
        followers: { value: '1,2 M', delta: '+5,2%' },
        likes: { value: '250K', delta: '+7,0%' },
        komentar: { value: '32.0K', delta: '+5%', deltaLabel: '+5% this month' },
        views: { value: '5.0M', delta: '+7.0%' },
        trend: [
          { month: 'Jan', reach: 18, engagement: 12, conversions: 0 },
          { month: 'Feb', reach: 30, engagement: 4, conversions: 12 },
          { month: 'Mar', reach: 25, engagement: 20, conversions: 38 },
          { month: 'Apr', reach: 40, engagement: 15, conversions: 30 },
          { month: 'May', reach: 32, engagement: 40, conversions: 32 },
          { month: 'Jun', reach: 25, engagement: 32, conversions: 40 },
          { month: 'Jul', reach: 30, engagement: 40, conversions: 40 },
        ],
        sentiment: {
          positif: 69.4,
          netral: 20.4,
          negatif: 10.2,
          totalComments: 32000,
        },
        audience: {
          realPercent: 72.4,
          fakePercent: 27.6,
          realCount: '868.8K',
          fakeCount: '331.2K',
        },
        recommendation:
          'Rekomendasi: Influencer ini memiliki performa yang baik dengan engagement. Disarankan untuk tetap bekerja sama untuk kampanye serupa.',
      },
      'last-month': {
        dateRangeLabel: '1–31 Oktober',
        influenceScore: 8.4,
        followers: { value: '1,14 M', delta: '+4,1%' },
        likes: { value: '234K', delta: '+5,8%' },
        komentar: { value: '30.5K', delta: '+4%', deltaLabel: '+4% last month' },
        views: { value: '4.6M', delta: '+6.2%' },
        trend: [
          { month: 'Jan', reach: 14, engagement: 10, conversions: 4 },
          { month: 'Feb', reach: 24, engagement: 11, conversions: 15 },
          { month: 'Mar', reach: 22, engagement: 18, conversions: 28 },
          { month: 'Apr', reach: 33, engagement: 19, conversions: 26 },
          { month: 'May', reach: 29, engagement: 34, conversions: 30 },
          { month: 'Jun', reach: 27, engagement: 29, conversions: 35 },
          { month: 'Jul', reach: 31, engagement: 36, conversions: 37 },
        ],
        sentiment: {
          positif: 66.8,
          netral: 22.0,
          negatif: 11.2,
          totalComments: 30500,
        },
        audience: {
          realPercent: 71.0,
          fakePercent: 29.0,
          realCount: '809.4K',
          fakeCount: '330.6K',
        },
        recommendation:
          'Rekomendasi: Pertumbuhan audiens stabil di periode Oktober dengan rasio komentar positif 66.8%. Pertahankan format video pendek.',
      },
      'last-3-months': {
        dateRangeLabel: 'Agu–Okt 2026',
        influenceScore: 8.5,
        followers: { value: '1,2 M', delta: '+14,6%' },
        likes: { value: '712K', delta: '+18,2%' },
        komentar: { value: '91.4K', delta: '+12%', deltaLabel: '+12% in 3 months' },
        views: { value: '14.2M', delta: '+19.4%' },
        trend: [
          { month: 'Jan', reach: 16, engagement: 9, conversions: 6 },
          { month: 'Feb', reach: 26, engagement: 14, conversions: 18 },
          { month: 'Mar', reach: 28, engagement: 22, conversions: 31 },
          { month: 'Apr', reach: 36, engagement: 24, conversions: 29 },
          { month: 'May', reach: 34, engagement: 37, conversions: 35 },
          { month: 'Jun', reach: 31, engagement: 35, conversions: 39 },
          { month: 'Jul', reach: 35, engagement: 39, conversions: 40 },
        ],
        sentiment: {
          positif: 68.1,
          netral: 21.3,
          negatif: 10.6,
          totalComments: 91400,
        },
        audience: {
          realPercent: 72.0,
          fakePercent: 28.0,
          realCount: '864.0K',
          fakeCount: '336.0K',
        },
        recommendation:
          'Rekomendasi: Konsistensi jangkauan 3 bulan terakhir sangat kuat. Ideal untuk kontrak retainer kuartal berikutnya.',
      },
    },
  },
  {
    id: 'naura-beauty',
    handle: '@naura.beauty',
    name: 'Naura Kalista',
    role: 'Beauty & Lifestyle Creator',
    campaign: 'Campaign GlowSkin Serum',
    primaryPlatform: 'tiktok',
    avatarVariant: 'naura',
    periods: {
      'this-month': {
        dateRangeLabel: '1–7 November',
        influenceScore: 9.1,
        followers: { value: '890K', delta: '+8,4%' },
        likes: { value: '412K', delta: '+11,2%' },
        komentar: { value: '48.6K', delta: '+9%', deltaLabel: '+9% this month' },
        views: { value: '7.4M', delta: '+12.8%' },
        trend: [
          { month: 'Jan', reach: 12, engagement: 16, conversions: 8 },
          { month: 'Feb', reach: 20, engagement: 19, conversions: 16 },
          { month: 'Mar', reach: 29, engagement: 26, conversions: 24 },
          { month: 'Apr', reach: 34, engagement: 31, conversions: 29 },
          { month: 'May', reach: 38, engagement: 35, conversions: 34 },
          { month: 'Jun', reach: 36, engagement: 38, conversions: 37 },
          { month: 'Jul', reach: 40, engagement: 39, conversions: 40 },
        ],
        sentiment: {
          positif: 74.5,
          netral: 18.0,
          negatif: 7.5,
          totalComments: 48600,
        },
        audience: {
          realPercent: 81.2,
          fakePercent: 18.8,
          realCount: '722.7K',
          fakeCount: '167.3K',
        },
        recommendation:
          'Rekomendasi: Tingkat keaslian audiens sangat tinggi (81.2%) dengan sentimen positif dominan. Prioritaskan untuk peluncuran produk utama.',
      },
      'last-month': {
        dateRangeLabel: '1–31 Oktober',
        influenceScore: 8.8,
        followers: { value: '821K', delta: '+6,9%' },
        likes: { value: '370K', delta: '+9,1%' },
        komentar: { value: '44.2K', delta: '+7%', deltaLabel: '+7% last month' },
        views: { value: '6.5M', delta: '+10.4%' },
        trend: [
          { month: 'Jan', reach: 10, engagement: 12, conversions: 6 },
          { month: 'Feb', reach: 18, engagement: 17, conversions: 14 },
          { month: 'Mar', reach: 24, engagement: 22, conversions: 20 },
          { month: 'Apr', reach: 29, engagement: 28, conversions: 25 },
          { month: 'May', reach: 33, engagement: 31, conversions: 30 },
          { month: 'Jun', reach: 34, engagement: 35, conversions: 33 },
          { month: 'Jul', reach: 37, engagement: 36, conversions: 38 },
        ],
        sentiment: {
          positif: 72.1,
          netral: 19.4,
          negatif: 8.5,
          totalComments: 44200,
        },
        audience: {
          realPercent: 80.5,
          fakePercent: 19.5,
          realCount: '660.9K',
          fakeCount: '160.1K',
        },
        recommendation:
          'Rekomendasi: Engagement TikTok meningkat signifikan pada konten tutorial harian. Pertahankan kolaborasi mingguan.',
      },
      'last-3-months': {
        dateRangeLabel: 'Agu–Okt 2026',
        influenceScore: 8.9,
        followers: { value: '890K', delta: '+21,3%' },
        likes: { value: '1,12 M', delta: '+24,5%' },
        komentar: { value: '134K', delta: '+18%', deltaLabel: '+18% in 3 months' },
        views: { value: '19.8M', delta: '+26.1%' },
        trend: [
          { month: 'Jan', reach: 15, engagement: 14, conversions: 10 },
          { month: 'Feb', reach: 21, engagement: 19, conversions: 18 },
          { month: 'Mar', reach: 27, engagement: 24, conversions: 25 },
          { month: 'Apr', reach: 31, engagement: 29, conversions: 28 },
          { month: 'May', reach: 35, engagement: 34, conversions: 33 },
          { month: 'Jun', reach: 38, engagement: 37, conversions: 36 },
          { month: 'Jul', reach: 40, engagement: 40, conversions: 39 },
        ],
        sentiment: {
          positif: 73.2,
          netral: 18.8,
          negatif: 8.0,
          totalComments: 134000,
        },
        audience: {
          realPercent: 81.0,
          fakePercent: 19.0,
          realCount: '720.9K',
          fakeCount: '169.1K',
        },
        recommendation:
          'Rekomendasi: Performa kuartalan melampaui benchmark industri kecantikan sebesar +28%. Layak menjadi brand ambassador.',
      },
    },
  },
  {
    id: 'rizky-tech',
    handle: '@rizky.tech',
    name: 'Rizky Pratama',
    role: 'Tech & Gadget Reviewer',
    campaign: 'Campaign NovaBuds Pro',
    primaryPlatform: 'youtube',
    avatarVariant: 'rizky',
    periods: {
      'this-month': {
        dateRangeLabel: '1–7 November',
        influenceScore: 8.3,
        followers: { value: '640K', delta: '+3,9%' },
        likes: { value: '185K', delta: '+6,4%' },
        komentar: { value: '24.8K', delta: '+6%', deltaLabel: '+6% this month' },
        views: { value: '3.8M', delta: '+8.2%' },
        trend: [
          { month: 'Jan', reach: 14, engagement: 8, conversions: 5 },
          { month: 'Feb', reach: 19, engagement: 12, conversions: 11 },
          { month: 'Mar', reach: 23, engagement: 17, conversions: 21 },
          { month: 'Apr', reach: 28, engagement: 22, conversions: 27 },
          { month: 'May', reach: 31, engagement: 26, conversions: 29 },
          { month: 'Jun', reach: 29, engagement: 30, conversions: 34 },
          { month: 'Jul', reach: 34, engagement: 33, conversions: 38 },
        ],
        sentiment: {
          positif: 64.2,
          netral: 25.6,
          negatif: 10.2,
          totalComments: 24800,
        },
        audience: {
          realPercent: 78.6,
          fakePercent: 21.4,
          realCount: '503.0K',
          fakeCount: '137.0K',
        },
        recommendation:
          'Rekomendasi: Diskusi komentar bersifat teknis dan organik. Cocok untuk kampanye edukasi fitur dan konversi tautan afiliasi.',
      },
      'last-month': {
        dateRangeLabel: '1–31 Oktober',
        influenceScore: 8.1,
        followers: { value: '616K', delta: '+3,2%' },
        likes: { value: '174K', delta: '+4,9%' },
        komentar: { value: '23.1K', delta: '+4%', deltaLabel: '+4% last month' },
        views: { value: '3.5M', delta: '+5.5%' },
        trend: [
          { month: 'Jan', reach: 12, engagement: 7, conversions: 4 },
          { month: 'Feb', reach: 16, engagement: 10, conversions: 9 },
          { month: 'Mar', reach: 21, engagement: 15, conversions: 18 },
          { month: 'Apr', reach: 24, engagement: 19, conversions: 23 },
          { month: 'May', reach: 27, engagement: 23, conversions: 26 },
          { month: 'Jun', reach: 28, engagement: 26, conversions: 30 },
          { month: 'Jul', reach: 31, engagement: 30, conversions: 34 },
        ],
        sentiment: {
          positif: 62.5,
          netral: 26.8,
          negatif: 10.7,
          totalComments: 23100,
        },
        audience: {
          realPercent: 77.9,
          fakePercent: 22.1,
          realCount: '479.9K',
          fakeCount: '136.1K',
        },
        recommendation:
          'Rekomendasi: Audiens stabil dengan retensi tonton tinggi pada ulasan mendalam berdurasi 8–12 menit.',
      },
      'last-3-months': {
        dateRangeLabel: 'Agu–Okt 2026',
        influenceScore: 8.2,
        followers: { value: '640K', delta: '+11,8%' },
        likes: { value: '528K', delta: '+14,0%' },
        komentar: { value: '69.2K', delta: '+11%', deltaLabel: '+11% in 3 months' },
        views: { value: '10.6M', delta: '+15.9%' },
        trend: [
          { month: 'Jan', reach: 13, engagement: 9, conversions: 6 },
          { month: 'Feb', reach: 18, engagement: 13, conversions: 12 },
          { month: 'Mar', reach: 22, engagement: 18, conversions: 19 },
          { month: 'Apr', reach: 26, engagement: 21, conversions: 25 },
          { month: 'May', reach: 30, engagement: 25, conversions: 28 },
          { month: 'Jun', reach: 31, engagement: 29, conversions: 32 },
          { month: 'Jul', reach: 35, engagement: 33, conversions: 36 },
        ],
        sentiment: {
          positif: 63.4,
          netral: 26.1,
          negatif: 10.5,
          totalComments: 69200,
        },
        audience: {
          realPercent: 78.2,
          fakePercent: 21.8,
          realCount: '500.5K',
          fakeCount: '139.5K',
        },
        recommendation:
          'Rekomendasi: Kualitas audiens konsisten dan rasio akun palsu rendah. Direkomendasikan untuk peluncuran gadget Q4.',
      },
    },
  },
];

export interface PipelineStep {
  id: string;
  title: string;
  description: string;
}

export const MONITORING_STEPS: PipelineStep[] = [
  {
    id: 'fetch',
    title: 'Pengambilan Data',
    description: 'Mengambil data followers, likes, komentar, dan views',
  },
  {
    id: 'clean',
    title: 'Pembersihan Data',
    description: 'Menghapus data duplikat dan spam',
  },
  {
    id: 'metrics',
    title: 'Analisis Metrik',
    description: 'Menghitung engagement rate dan reach',
  },
  {
    id: 'sentiment',
    title: 'Analisis Sentimen AI',
    description: 'Mengklasifikasikan komentar',
  },
  {
    id: 'fake-audience',
    title: 'Deteksi Audiens Palsu',
    description: 'Memverifikasi keaslian akun pengikut',
  },
];

export function scaleMetricValue(raw: string, factor: number): string {
  if (factor === 1) return raw;
  const normalized = raw.replace(/\s+/g, '').replace(',', '.');
  const match = normalized.match(/^([\d.]+)([KM]?)$/i);
  if (!match) return raw;
  const num = parseFloat(match[1]) * factor;
  const unit = match[2];
  if (unit === 'M' && num < 1) {
    return `${Math.round(num * 1000)}K`;
  }
  const formatted = num >= 100 ? Math.round(num).toString() : num.toFixed(1).replace('.0', '');
  return raw.includes(',') ? `${formatted.replace('.', ',')}${unit ? ` ${unit}` : ''}` : `${formatted}${unit}`;
}
