
export interface AffiliateProduct {
  name: string;
  commission: string;
  status: 'Pending' | 'In Production';
}

export interface ContentIdea {
  title: string;
  platforms: string[];
}

export interface PerformanceData {
  videoTitle: string;
  topic: string;
  product: string;
  geo: string;
  views: number;
  revenue: number; // in USD
}

export interface TopCompetitor {
  name: string;
  platform: 'YouTube' | 'TikTok';
  followers: string;
  viralVideoTitle: string;
}

export interface ViralFormula {
  hookStyle: string;
  ctaMethod: string;
  visualStyle: string;
}

export interface APIMonitorStatus {
  name: string;
  status: 'Operational' | 'Degraded' | 'Breaking Change Detected';
  details: string;
  resolution?: string;
}

export interface MarketTrend {
    niche: string;
    metric: 'RPM' | 'Search Volume' | 'Saturation';
    change: string;
    recommendation: string;
}

export interface AIModelUpdate {
    modelName: string;
    status: 'Monitoring' | 'Testing' | 'Integration Candidate';
    details: string;
}


export const MOCK_PRODUCTS: AffiliateProduct[] = [
  { name: 'AI Writer Pro X', commission: '30% recurring commission', status: 'Pending' },
  { name: 'DevTools Suite 2025', commission: '$50 per sale', status: 'Pending' },
  { name: 'CyberGuard VPN', commission: '45% recurring commission', status: 'In Production' },
  { name: 'CloudStorage Infinite', commission: '25% recurring commission', status: 'Pending' },
];

export const MOCK_CONTENT_IDEAS: ContentIdea[] = [
  { title: 'Top 5 AI Writing Tools You Need in 2026', platforms: ['YouTube', 'TikTok', 'Facebook'] },
  { title: 'CyberGuard VPN Review: Is It Worth The Money?', platforms: ['YouTube', 'X', 'Instagram'] },
  { title: 'How I Automated My Workflow With DevTools Suite', platforms: ['YouTube', 'TikTok'] },
  { title: 'CloudStorage Infinite Product Review Video', platforms: ['YouTube', 'Facebook'] },
];

export const MOCK_PERFORMANCE_DATA: PerformanceData[] = [
    { videoTitle: 'DevTools Suite 2025 Review', topic: 'AI for Developers', product: 'DevTools Suite 2025', geo: 'USA', views: 25000, revenue: 550.00 },
    { videoTitle: 'Comparing the Top 3 VPNs', topic: 'Cyber Security', product: 'CyberGuard VPN', geo: 'Germany', views: 45000, revenue: 450.00 },
    { videoTitle: 'Top 5 AI Writing Assistants', topic: 'AI Writing Assistants', product: 'AI Writer Pro X', geo: 'Global', views: 150000, revenue: 300.00 },
    { videoTitle: 'DevTools Suite 2025 Review', topic: 'AI for Developers', product: 'DevTools Suite 2025', geo: 'India', views: 80000, revenue: 120.00 },
    { videoTitle: 'CyberGuard VPN on Mobile', topic: 'Cyber Security', product: 'CyberGuard VPN', geo: 'USA', views: 30000, revenue: 270.00 },
];

export const MOCK_TOP_COMPETITORS: TopCompetitor[] = [
  { name: 'TechFlow AI', platform: 'YouTube', followers: '1.2M', viralVideoTitle: 'This AI Tool Just Replaced My Entire Team' },
  { name: 'The AI Advantage', platform: 'YouTube', followers: '850K', viralVideoTitle: '5 FREE AI tools that are better than ChatGPT' },
  { name: 'ShortFormAI', platform: 'TikTok', followers: '2.5M', viralVideoTitle: 'You won\'t believe what this AI can do...' },
];

export const MOCK_VIRAL_FORMULA: ViralFormula = {
  hookStyle: 'Start with a shocking question or a bold statement.',
  ctaMethod: 'Ask users to comment a specific keyword to receive a link/info.',
  visualStyle: 'Use fast-paced text-zoom effects and tech-related B-roll.',
};

export const MOCK_NEW_GENERATED_IDEAS: ContentIdea[] = [
    { title: 'Is This AI Tool Really Better Than Your Team?', platforms: ['YouTube Shorts', 'TikTok'] },
    { title: 'You\'ll Be Amazed By These 3 Free AI Tools!', platforms: ['YouTube', 'Facebook'] },
];

export const MOCK_API_STATUS: APIMonitorStatus[] = [
    { name: 'YouTube Data API', status: 'Operational', details: 'Connection stable. 75% of quota used.' },
    { name: 'TikTok API', status: 'Breaking Change Detected', details: 'Endpoint "v2/video/upload" will be deprecated on 08/20/2026.', resolution: 'AI found new documentation. Automatically switching to "v3/post/upload" endpoint. Patch deployed.' },
    { name: 'Google Gemini API', status: 'Operational', details: 'All models operating normally.' },
];

export const MOCK_MARKET_TRENDS: MarketTrend[] = [
    { niche: 'AI Tools', metric: 'RPM', change: 'Down 5% MoM', recommendation: 'Warning: Saturation increasing. Begin exploring adjacent niches.' },
    { niche: 'Bio-hacking', metric: 'Search Volume', change: 'Up 22% MoM', recommendation: 'Opportunity: This is a top candidate for a strategic pivot. System is automatically conducting deeper research.' },
];

export const MOCK_AI_MODELS: AIModelUpdate[] = [
    { modelName: 'Claude 3.5 Sonnet', status: 'Monitoring', details: 'Newly released model. System is tracking performance reviews.' },
    { modelName: 'Veo-2.0-generate-001', status: 'Integration Candidate', details: 'Superior video generation performance. Recommend upgrading from Canva in the next cycle to increase visual quality.' },
];
