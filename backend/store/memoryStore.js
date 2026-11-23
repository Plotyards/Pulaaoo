import { randomUUID } from 'crypto';

// In-memory initial data for fallback when MongoDB is running in offline mode
export const initialTalents = [
  {
    _id: 'talent-1',
    name: 'Aarav Kapoor',
    initials: 'AK',
    role: 'Senior Tech & SaaS Growth Lead',
    categories: ['tech', 'finance'],
    badge: 'AVAILABLE • 1 SLOT',
    bio: 'Specialized in developer tools, AI workflows, and tech creators. Scaled 3 creators from sub-50k to over 600k combined followers in 8 months.',
    stats: {
      metric1Value: '4.2x',
      metric1Label: 'Avg Follower Growth',
      metric2Value: '₹18L+',
      metric2Label: 'Brand Deals Closed'
    },
    deliverables: [
      '30-Day Predictive Content Roadmaps',
      'Daily Hook Research in Reddit & X',
      'Brand Deal Inbound Negotiation'
    ],
    availableSlots: 1,
    featured: true
  },
  {
    _id: 'talent-2',
    name: 'Sneha Mehta',
    initials: 'SM',
    role: 'Fashion, Beauty & D2C Viral Lead',
    categories: ['lifestyle'],
    badge: 'VIRALITY ARCHITECT',
    bio: 'Gen-Z culture decoder. Master of audio trend timing and aesthetic Instagram grids. Manages multi-channel distribution across Reels, Pins, and YouTube Shorts.',
    stats: {
      metric1Value: '18.5M+',
      metric1Label: 'Viral Views Managed',
      metric2Value: '92%',
      metric2Label: 'Sponsorship Renewal'
    },
    deliverables: [
      'Audio Virality Timing (Catch Early)',
      'Influencer Collab Coordination',
      'Media Kit & Rate Card Engineering'
    ],
    availableSlots: 1,
    featured: true
  },
  {
    _id: 'talent-3',
    name: 'Devansh Rao',
    initials: 'DR',
    role: 'Finance & Long-Form Podcast Director',
    categories: ['finance', 'tech'],
    badge: 'PODCAST STRATEGIST',
    bio: 'Former content producer for top business podcasts. Extracts 12 micro-hooks out of 1 single podcast interview and repurposes across Spotify, YouTube, and LinkedIn.',
    stats: {
      metric1Value: '340k',
      metric1Label: 'Subscriber Milestone',
      metric2Value: '6.8%',
      metric2Label: 'CTR on Thumbnails'
    },
    deliverables: [
      'Podcast Repurposing Machine',
      'Guest Outreach & Booking System',
      'YouTube SEO & Metadata Hacks'
    ],
    availableSlots: 2,
    featured: true
  },
  {
    _id: 'talent-4',
    name: 'Riya Sen',
    initials: 'RS',
    role: 'E-commerce & Fitness Conversion Specialist',
    categories: ['lifestyle'],
    badge: 'CONVERSION EXPERT',
    bio: 'Drives direct purchase conversions through story-driven high-retention reels. Specializes in fitness apparel, nutrition, and wellness tech.',
    stats: {
      metric1Value: '5.1x',
      metric1Label: 'ROAS on Collabs',
      metric2Value: '₹28L+',
      metric2Label: 'Affiliate Revenue'
    },
    deliverables: [
      'High-Intent Hook Scripts',
      'Story Sequence Launch Funnels',
      'Community DM Triage'
    ],
    availableSlots: 1,
    featured: true
  },
  {
    _id: 'talent-5',
    name: 'Kabir Malhotra',
    initials: 'KM',
    role: 'AI Tools & Productivity Viral Creator Lead',
    categories: ['tech'],
    badge: 'AI CURATOR',
    bio: 'Turns complex software and AI workflows into 30-second dopamine hits. Tested over 400 prompt templates and workflow tutorials.',
    stats: {
      metric1Value: '26M+',
      metric1Label: 'Total Views Generated',
      metric2Value: '84.2%',
      metric2Label: 'Audience Retention'
    },
    deliverables: [
      'Screen Recording Flow Polish',
      'Fast-Paced Motion Captions',
      'Weekly Tool Sponsorship Packages'
    ],
    availableSlots: 1,
    featured: true
  },
  {
    _id: 'talent-6',
    name: 'Ananya Sharma',
    initials: 'AS',
    role: 'Personal Brand & Thought Leadership Strategist',
    categories: ['finance', 'tech'],
    badge: 'CXO & FOUNDER LEAD',
    bio: 'Helps venture capitalists, seed founders, and angel investors build authentic multi-million reach on LinkedIn and YouTube shorts.',
    stats: {
      metric1Value: '120k+',
      metric1Label: 'Newsletter Signups',
      metric2Value: 'Top 1%',
      metric2Label: 'Creator Guild Rank'
    },
    deliverables: [
      'Founder Voice Ghostwriting',
      'Podcast Clip Extraction',
      'Press & Collab Syndication'
    ],
    availableSlots: 1,
    featured: true
  }
];

export const initialCaseStudies = [
  {
    _id: 'case-1',
    category: 'TECH & AI CREATOR',
    platform: 'YOUTUBE + REELS',
    title: 'From 45K to 380K in 90 Days',
    description: 'Switched from sluggish DIY editing to PULAA∞ 48-hour viral cuts. Introduced kinetic code breakdowns, custom motion hooks, and sound design.',
    metrics: [
      { label: 'Average View Duration:', value: '28s ➔ 54s (+92%)', highlight: true },
      { label: 'Total Views (90 Days):', value: '14.6 Million', highlight: false },
      { label: 'Sponsorships Closed:', value: '4 Major SaaS Brands', highlight: true }
    ]
  },
  {
    _id: 'case-2',
    category: 'FITNESS & ATHLETE',
    platform: 'STUDIO SHOOTS + SMM',
    title: 'Cinema Shoots That Landed Puma',
    description: 'PULAA dispatched Sony FX3 120fps cinema crews to Mumbai gym sets twice a month. Our SMM packaged the media kit and secured an annual sportswear contract.',
    metrics: [
      { label: 'Followers Gained:', value: '+210,000 Organic', highlight: true },
      { label: 'Save & Share Rate:', value: '8.4x Industry Average', highlight: false },
      { label: 'Sponsor Deal Value:', value: '₹24,00,000 Deal', highlight: true }
    ]
  },
  {
    _id: 'case-3',
    category: 'BUSINESS PODCASTER',
    platform: 'FULL RETENTION STACK',
    title: 'Repurposing 1 Episode Into 15 Viral Reels',
    description: 'Automated multi-cam podcast recording setup in Delhi studio. Every hour of dialogue turned into 12 retention-optimized micro reels and 1 high-CTR YouTube highlight.',
    metrics: [
      { label: 'Monthly Output:', value: '24 Reels + 4 Full EPs', highlight: true },
      { label: 'Spotify Chart Rank:', value: 'Top #12 in India', highlight: false },
      { label: 'Time Saved By Host:', value: '40+ Hours / Month', highlight: true }
    ]
  }
];

export const memoryStore = {
  bookings: [
    {
      _id: 'demo-lead-1',
      name: 'Rohan Verma',
      handle: '@rohanbuilds (YT: 120k)',
      service: 'all',
      followerBracket: 'mid',
      message: 'Looking for 15 reels a month + 1 studio shoot in Mumbai.',
      phone: '+91 98200 12345',
      email: 'rohan@creator.studio',
      status: 'in_progress',
      estimatedBudget: 85000,
      source: 'web_modal',
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
    },
    {
      _id: 'demo-lead-2',
      name: 'Pooja Kapoor',
      handle: '@poojalifestyle (IG: 340k)',
      service: 'editing',
      followerBracket: 'high',
      message: 'Need 20 high-energy fashion reels with sound design.',
      phone: '+91 98111 67890',
      email: 'pooja@lifestyle.in',
      status: 'new',
      estimatedBudget: 56000,
      source: 'web_modal',
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
    },
    {
      _id: 'demo-lead-3',
      name: 'Vikram Seth',
      handle: 'The Fintech Show (Podcast)',
      service: 'shoot',
      followerBracket: 'mid',
      message: 'Multi-cam studio shoot in Delhi Hub for 2 days.',
      phone: '+91 99900 45678',
      email: 'vikram@fintechshow.com',
      status: 'contacted',
      estimatedBudget: 74000,
      source: 'shoot_configurator',
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ],
  shootBookings: [
    {
      _id: 'shoot-1',
      city: 'mumbai',
      shootType: 'cinematic',
      days: 1,
      gearAddons: [
        { id: 'fx3', name: 'Dual Sony FX3 4K Kit', pricePerDay: 4000 },
        { id: 'aputure', name: 'Aputure Studio Lighting Kit', pricePerDay: 3000 }
      ],
      estimatedCost: 42000,
      crewDetails: '4-Person Cinema Crew: Lead DP + Gaffer + Sound Guy + Assistant',
      clientName: 'Demo Client',
      clientHandle: '@democreator',
      status: 'confirmed',
      createdAt: new Date().toISOString()
    }
  ],
  talents: [...initialTalents],
  caseStudies: [...initialCaseStudies],
  quotes: []
};
