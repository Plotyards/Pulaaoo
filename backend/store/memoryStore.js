import { randomUUID } from 'crypto';

// 6 Core Creator Services according to Pulaaoo Developer Brief
export const initialServices = [
  {
    _id: 'srv-1',
    serviceId: 'reel-editing',
    title: 'Reel Editing',
    tagline: 'Raw footage to high-retention viral cut (Up to 1 min)',
    description: 'Share your Drive link and get a ready-to-publish vertical reel (up to 1 min) with dynamic kinetic captions, sound design, hook retention pacing, and color grading.',
    category: 'video',
    price: 500,
    pricingType: 'per_unit',
    pricingNote: '₹500 (24 hrs) • ₹600 (12 hrs Express) per reel up to 1 min',
    turnaround: '12 hrs or 24 hrs',
    revisions: '2 Free Revisions included',
    deliverables: [
      '1 High-retention vertical cut (9:16 format up to 1 min)',
      'Subtitles & kinetic animated text overlays',
      'Punchy sound effects & trending audio beat-syncing',
      'Color grade & crisp lighting correction',
      'Choose delivery: 24 hrs (₹500) or 12 hrs Express (₹600)'
    ],
    inputsRequired: [
      'Google Drive link to your raw footage',
      'Delivery timing preference (24 hrs ₹500 or 12 hrs ₹600)',
      'Preferred tone/vibe & any audio references'
    ],
    faqs: [
      {
        q: 'What is the pricing for Reel Editing?',
        a: 'Per reel up to 1 minute: ₹500 for 24-hour delivery, or ₹600 for 12-hour express delivery.'
      },
      {
        q: 'What if I need changes after delivery?',
        a: '2 rounds of minor revisions (text adjustments, music swaps, pacing) are 100% free.'
      }
    ],
    badge: '₹500 / REEL (UP TO 1 MIN)',
    isPopular: true,
    isActive: true
  },
  {
    _id: 'srv-2',
    serviceId: 'social-media-manager',
    title: 'Free Social Media Manager',
    tagline: '100% Free Growth Partner — Scripting, Searching & Collaborations',
    description: 'Hire a dedicated Social Media Manager for free to help you grow. Your manager handles scripting, trend/topic searching, and bringing brand & creator collaborations.',
    category: 'strategy',
    price: 0,
    pricingType: 'free',
    pricingNote: '₹0 (100% Free for Creators)',
    turnaround: 'Instant Assignment',
    revisions: 'Ongoing Growth Support',
    deliverables: [
      'Scripting — Viral reel scripts & curiosity hooks written for you',
      'Searching — Daily trend, audio, topic & keyword searching',
      'Collaboration — Finding and bringing brand & creator collaborations',
      'Channel Growth Strategy & Bio Optimization'
    ],
    inputsRequired: [
      'Instagram and/or YouTube profile handles',
      'Creator niche & growth goals'
    ],
    faqs: [
      {
        q: 'Is the Social Media Manager really free?',
        a: 'Yes! Hiring your Social Media Manager on Pulaaoo is 100% free (₹0). They help you with scripting, searching, and collaborations so you can grow.'
      }
    ],
    badge: '100% FREE • GROWTH MANAGER',
    isPopular: true,
    isActive: true
  },
  {
    _id: 'srv-3',
    serviceId: 'seo',
    title: 'SEO & Discoverability Pack',
    tagline: 'Rank higher on YouTube & Instagram Explore',
    description: 'Keyword, title, description, hashtag and discoverability support for creator content.',
    category: 'growth',
    price: 799,
    pricingType: 'per_unit',
    pricingNote: '₹799 per content cluster',
    turnaround: '24 Hours',
    revisions: '1 Free Revision',
    deliverables: [
      'High-search volume & low-competition keyword pack',
      '5 High-CTR click-magnet title variations per topic',
      'Algorithm-friendly description template with timestamps',
      'Curated hashtag sets & discoverability search tags',
      'Thumbnail visual framing recommendations'
    ],
    inputsRequired: [
      'Video topic or target search query',
      'Target platform (YouTube, Shorts, Instagram)'
    ],
    faqs: [
      {
        q: 'How fast can I see results from SEO?',
        a: 'Search discovery builds long-term evergreen impressions over 1-4 weeks as search algorithms index your content.'
      }
    ],
    badge: 'DISCOVERABILITY BOOSTER',
    isPopular: false,
    isActive: true
  },
  {
    _id: 'srv-4',
    serviceId: 'marketing',
    title: 'Marketing & Brand Promotion',
    tagline: 'Campaign planning and brand collaboration support',
    description: 'Campaign planning and promotion support for creator content, sponsor pitch engineering, and outreach strategy.',
    category: 'marketing',
    price: 1499,
    pricingType: 'starting_at',
    pricingNote: 'Starting at ₹1,499 per campaign',
    turnaround: '3-4 Business Days',
    revisions: '2 Revisions',
    deliverables: [
      'Campaign Planning & Launch Promotion Blueprint',
      'Sponsor Pitch Deck & Media Kit Formulation',
      'Target Brand Outreach List (15+ Brands in your niche)',
      'Proven Brand Email Outreach & Rate Negotiation Scripts'
    ],
    inputsRequired: [
      'Creator profile link & past collaboration history',
      'Target brand categories or campaign objective'
    ],
    faqs: [
      {
        q: 'Do you guarantee brand deals?',
        a: 'We provide professional outreach kits, pitch decks, and vetted brand targets; deal closure depends on mutual brand fit.'
      }
    ],
    badge: 'SPONSOR LAUNCHPAD',
    isPopular: false,
    isActive: true
  },
  {
    _id: 'srv-5',
    serviceId: 'content-scripting',
    title: 'Content Scripting & Hooks',
    tagline: '5 viral scripts engineered for audience retention',
    description: 'Hooks, scripts, shot ideas and calls-to-action for high-converting videos.',
    category: 'writing',
    price: 699,
    pricingType: 'per_unit',
    pricingNote: '₹699 for 5 viral scripts',
    turnaround: '48 Hours',
    revisions: '2 Free Revisions',
    deliverables: [
      '5 Complete Word-for-Word Video Scripts (30s - 60s)',
      '3 Alternative high-curiosity hooks for each script',
      'B-roll suggestions & on-screen visual cues',
      'High-converting ending CTAs (comments, shares, saves)'
    ],
    inputsRequired: [
      'Preferred content topic or question to answer',
      'Target creator tone (Educational, Storytelling, Humorous)'
    ],
    faqs: [
      {
        q: 'Can I use these for YouTube Shorts and Instagram Reels?',
        a: 'Yes, all scripts are engineered specifically for short-form retention across all platforms.'
      }
    ],
    badge: 'VIRAL RETENTION',
    isPopular: false,
    isActive: true
  },
  {
    _id: 'srv-6',
    serviceId: 'videographer',
    title: 'Videographer (One Day Shoot)',
    tagline: 'Full-day cinema-grade shoot in Delhi NCR',
    description: 'Book a dedicated videographer for one full day at ₹3,000. Currently available in Delhi NCR (New Delhi, Gurugram, Noida, Faridabad, Ghaziabad).',
    category: 'production',
    price: 3000,
    pricingType: 'per_unit',
    pricingNote: '₹3,000 per day • Currently available in Delhi NCR',
    turnaround: '1-Day Shoot (Delhi NCR)',
    revisions: 'Reschedule available up to 24h prior',
    deliverables: [
      'Full One-Day On-Location Shoot in Delhi NCR',
      'Professional Videographer with 4K Camera & Gimbal',
      'Wireless Lav Mic Audio & Portable Lighting Setup',
      'Raw footage organized and delivered via Drive within 24h'
    ],
    inputsRequired: [
      'Delhi NCR Location (New Delhi, Gurugram, Noida, Faridabad, Ghaziabad)',
      'Exact shoot address & preferred date',
      'Shoot concept / number of reels to film'
    ],
    faqs: [
      {
        q: 'Where is the videographer service available?',
        a: 'Currently, our videographer service is available only in Delhi NCR (Delhi, Gurugram, Noida, Faridabad, and Ghaziabad).'
      },
      {
        q: 'What is the cost for one day?',
        a: 'One-day videographer booking is flat ₹3,000.'
      }
    ],
    badge: 'DELHI NCR • ₹3,000 / DAY',
    isPopular: false,
    isActive: true
  }
];

export const initialCreators = [];

export const initialOrders = [];

export const memoryStore = {
  services: [...initialServices],
  creators: [],
  orders: [],
  bookings: [],
  shootBookings: [],
  talents: [],
  caseStudies: [],
  coupons: [
    { code: 'PULAAOO50', discount: 50, type: 'flat' },
    { code: 'ZERO100', discount: 100, type: 'flat' },
    { code: 'LAUNCH20', discount: 20, type: 'percentage' }
  ],
  staffAccounts: [
    {
      _id: 'staff-super-1',
      name: 'Pulaaoo Super Admin',
      email: 'admin@pulaaoo.in',
      role: 'Super Admin',
      city: 'Mumbai',
      specialty: 'Platform Admin',
      isActive: true,
      createdBy: 'System',
      createdAt: new Date().toISOString()
    }
  ],
  auditLogs: [],
  editors: []
};
