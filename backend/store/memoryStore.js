import { randomUUID } from 'crypto';

// 6 Core Creator Services according to Pulaaoo Developer Brief
export const initialServices = [
  {
    _id: 'srv-1',
    serviceId: 'reel-editing',
    title: 'Reel Editing',
    tagline: 'Raw footage to high-retention viral cut',
    description: 'Edit creator-uploaded footage into a ready-to-publish short video with dynamic kinetic captions, sound design, hook retention pacing, and color grading.',
    category: 'video',
    price: 500,
    pricingType: 'per_unit',
    pricingNote: '₹500 per reel (Launch Offer)',
    turnaround: '24-48 Hours',
    revisions: '2 Free Revisions included',
    deliverables: [
      '1 High-retention vertical cut (9:16 format up to 60s)',
      'Subtitles & kinetic animated text overlays',
      'Punchy sound effects & trending audio beat-syncing',
      'Color grade & crisp lighting correction',
      'Final master delivered in 1080p/4K MP4'
    ],
    inputsRequired: [
      'Raw video footage (Drive, Dropbox, or WeTransfer link)',
      'Video topic, main talking point, or script',
      'Preferred tone/vibe & any audio references'
    ],
    faqs: [
      {
        q: 'What is the raw footage limit for ₹500?',
        a: 'Up to 5 minutes of raw footage per reel to craft a sharp 30-60s edit.'
      },
      {
        q: 'What if I need changes after delivery?',
        a: '2 rounds of minor revisions (text adjustments, music swaps, pacing) are 100% free.'
      }
    ],
    badge: 'LAUNCH SPECIAL • ₹500 / REEL',
    isPopular: true,
    isActive: true
  },
  {
    _id: 'srv-2',
    serviceId: 'social-media-manager',
    title: 'Social Media Manager (SMM)',
    tagline: '360° Account Analysis & Growth Strategy',
    description: 'Account analysis, content strategy and practical growth roadmap for your creator profile.',
    category: 'strategy',
    price: 999,
    pricingType: 'one_time_lifetime',
    pricingNote: '₹999 One-Time Lifetime Access (Not a subscription!)',
    turnaround: '3 Business Days',
    revisions: '1 Strategic Clarification Round',
    deliverables: [
      'Comprehensive 360° Account & Content Audit',
      'Custom 30-Day Content Pillar & Posting Schedule Roadmap',
      'High-Converting Bio & Profile Aesthetics Blueprint',
      'Handcrafted Library of 50+ Evergreen Viral Hooks & CTAs',
      'Monetization & Inbound Brand Deal Readiness Checklist'
    ],
    inputsRequired: [
      'Instagram and/or YouTube profile handles',
      'Creator niche, primary audience demographics',
      'Top 2-3 creator accounts you admire for inspiration'
    ],
    faqs: [
      {
        q: 'Is ₹999 a monthly subscription?',
        a: 'NO. This is strictly a one-time purchase for lifetime access to your custom audit, strategy document, and growth roadmap.'
      },
      {
        q: 'Does it include ongoing daily account posting?',
        a: 'The ₹999 plan delivers your complete strategic roadmap and analysis. Ongoing daily posting management is available as an optional retainer add-on.'
      }
    ],
    badge: 'LIFETIME VALUE • ₹999 ONE-TIME',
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
    title: 'Videographer & Studio Shoot',
    tagline: 'Cinema-grade camera crew on-demand',
    description: 'On-location or studio shoot booking with Sony FX3 cinema cameras, gaffer lighting, and wireless audio across 6+ Indian cities.',
    category: 'production',
    price: 3499,
    pricingType: 'starting_at',
    pricingNote: 'Starting at ₹3,499 (Half-Day Session)',
    turnaround: 'Book 48h in advance',
    revisions: 'Reschedule available up to 24h prior',
    deliverables: [
      'Half-Day (4 Hours) On-Location or Studio Shoot Session',
      'Professional Cinema DP (Director of Photography)',
      'Sony FX3 / A7S III 4K 120fps Rig + Gaffer Lighting + Wireless Lav Audio',
      'Raw footage organized and delivered via Drive within 24h'
    ],
    inputsRequired: [
      'Shoot City (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai)',
      'Location address or Studio requirement',
      'Shoot concept and desired date'
    ],
    faqs: [
      {
        q: 'Which cities are supported right now?',
        a: 'Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, and Chennai.'
      }
    ],
    badge: 'CINEMA 4K CREW',
    isPopular: false,
    isActive: true
  }
];

export const initialCreators = [
  {
    _id: 'creator-demo-1',
    name: 'Aarav Sharma',
    email: 'aarav@creator.in',
    phone: '+91 98765 43210',
    city: 'Bengaluru',
    category: 'YouTuber',
    handle: '@aaravcodes (YT: 84k)',
    channelUrl: 'https://youtube.com/@aaravcodes',
    goals: 'Scale short-form presence and outsource reel editing',
    bio: 'Tech developer creating coding tutorials, AI productivity tips, and software career roadmaps.',
    avatarUrl: ''
  },
  {
    _id: 'creator-demo-2',
    name: 'Pooja Verma',
    email: 'pooja@lifestyle.in',
    phone: '+91 98222 33445',
    city: 'Mumbai',
    category: 'Fashion & Lifestyle',
    handle: '@pooja_aesthetic (IG: 120k)',
    channelUrl: 'https://instagram.com/pooja_aesthetic',
    goals: 'Get clear 30-day content strategy and brand sponsor pitch deck',
    bio: 'Fashion curator & daily lifestyle creator focusing on minimalist thrift and conscious wear.',
    avatarUrl: ''
  }
];

export const initialOrders = [
  {
    _id: 'ord-101',
    orderId: 'ORD-9842',
    creatorId: 'creator-demo-1',
    creatorName: 'Aarav Sharma',
    creatorEmail: 'aarav@creator.in',
    creatorPhone: '+91 98765 43210',
    creatorHandle: '@aaravcodes',
    serviceId: 'reel-editing',
    serviceTitle: 'Reel Editing',
    status: 'in_progress', // 7 stages: payment_pending, order_confirmed, brief_received, in_progress, review_clarification, delivered, completed
    pricing: {
      baseAmount: 500,
      discountAmount: 50,
      taxAmount: 0,
      totalAmount: 450,
      currency: 'INR',
      isLifetime: false,
      paymentMethod: 'UPI (GPay)',
      paymentStatus: 'paid',
      transactionId: 'UPI-9923847291',
      couponCode: 'PULAAOO50'
    },
    brief: {
      goal: 'Turn 3-minute screen recording tutorial into high-retention 45-second reel with kinetic code captions',
      footageUrl: 'https://drive.google.com/drive/folders/demo-aarav-footage-101',
      socialLink: 'https://instagram.com/aaravcodes',
      instructions: 'Please cut all silence breaths, add neon green code highlights, and use trending upbeat lofi track.',
      targetAudience: 'Software engineers & computer science students',
      referenceLinks: 'https://instagram.com/p/demo-reference'
    },
    delivery: {
      expectedDate: new Date(Date.now() + 86400000).toISOString(),
      deliverableUrl: '',
      deliveryNotes: 'Lead editor assigned. Sound design underway.',
      deliveredAt: null
    },
    assignedTo: {
      name: 'Rohit K. (Senior Video Editor)',
      role: 'In-House Production Lead',
      email: 'rohit@pulaaoo.in'
    },
    clarificationNeeded: false,
    messages: [
      {
        _id: 'msg-1',
        sender: 'system',
        senderName: 'Pulaaoo Bot',
        text: 'Order #ORD-9842 confirmed! Brief received and assigned to Rohit K.',
        timestamp: new Date(Date.now() - 3600000 * 3).toISOString()
      },
      {
        _id: 'msg-2',
        sender: 'creator',
        senderName: 'Aarav Sharma',
        text: 'Hi team, please ensure the python terminal text is clearly zoomed in around 0:15!',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        _id: 'msg-3',
        sender: 'admin',
        senderName: 'Rohit K.',
        text: 'Noted Aarav! We are applying dynamic punch-in zooms at that exact timestamp.',
        timestamp: new Date(Date.now() - 3600000 * 1).toISOString()
      }
    ],
    review: null,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  },
  {
    _id: 'ord-102',
    orderId: 'ORD-9843',
    creatorId: 'creator-demo-2',
    creatorName: 'Pooja Verma',
    creatorEmail: 'pooja@lifestyle.in',
    creatorPhone: '+91 98222 33445',
    creatorHandle: '@pooja_aesthetic',
    serviceId: 'social-media-manager',
    serviceTitle: 'Social Media Manager (SMM)',
    status: 'delivered',
    pricing: {
      baseAmount: 999,
      discountAmount: 0,
      taxAmount: 0,
      totalAmount: 999,
      currency: 'INR',
      isLifetime: true,
      paymentMethod: 'UPI (PhonePe)',
      paymentStatus: 'paid',
      transactionId: 'UPI-8847291048',
      couponCode: ''
    },
    brief: {
      goal: 'Audit current grid aesthetic and create 30-day viral roadmap for autumn thrift lookbooks',
      footageUrl: '',
      socialLink: 'https://instagram.com/pooja_aesthetic',
      instructions: 'Need hooks that do not sound robotic or salesy.',
      targetAudience: 'College women & young working professionals aged 18-28'
    },
    delivery: {
      expectedDate: new Date(Date.now() - 3600000 * 2).toISOString(),
      deliverableUrl: 'https://drive.google.com/file/d/pulaaoo-pooja-30day-roadmap.pdf/view',
      deliveryNotes: 'Your full 360° Audit & 30-Day Strategy is ready! Download the PDF above.',
      deliveredAt: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    assignedTo: {
      name: 'Sneha Mehta (Growth Lead)',
      role: 'Content Strategist',
      email: 'sneha@pulaaoo.in'
    },
    clarificationNeeded: false,
    messages: [
      {
        _id: 'msg-4',
        sender: 'system',
        senderName: 'Pulaaoo Bot',
        text: 'Order #ORD-9843 has been delivered! Please review your strategy deck.',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
      }
    ],
    review: {
      rating: 5,
      comment: 'Super crisp roadmap! The 50 viral hooks alone gave me clarity for the entire month.',
      reviewedAt: new Date(Date.now() - 3600000).toISOString()
    },
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  }
];

export const memoryStore = {
  services: [...initialServices],
  creators: [...initialCreators],
  orders: [...initialOrders],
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
    }
  ],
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
      createdAt: new Date(Date.now() - 86400000 * 30).toISOString()
    },
    {
      _id: 'staff-ops-1',
      name: 'Sneha Mehta',
      email: 'sneha@pulaaoo.in',
      role: 'Operations Manager',
      city: 'Bengaluru',
      specialty: 'Order Lifecycle & Assignment',
      isActive: true,
      createdBy: 'Super Admin',
      createdAt: new Date(Date.now() - 86400000 * 14).toISOString()
    },
    {
      _id: 'staff-provider-1',
      name: 'Rohit K.',
      email: 'rohit@pulaaoo.in',
      role: 'Service Provider',
      city: 'Delhi NCR',
      specialty: 'Senior Video Editor',
      isActive: true,
      createdBy: 'Super Admin',
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString()
    }
  ],
  auditLogs: [
    {
      _id: 'audit-init-1',
      action: 'ORDER_ASSIGNED',
      entityType: 'order',
      entityId: 'ORD-9843',
      summary: 'Assigned order #ORD-9843 to Sneha Mehta (Growth Lead)',
      details: { assignee: 'Sneha Mehta (Growth Lead)', role: 'Content Strategist' },
      actorName: 'Sneha Mehta',
      actorEmail: 'sneha@pulaaoo.in',
      actorRole: 'Operations Manager',
      timestamp: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      _id: 'audit-init-2',
      action: 'ORDER_DELIVERED',
      entityType: 'order',
      entityId: 'ORD-9843',
      summary: 'Published deliverable for order #ORD-9843',
      details: { deliverableUrl: 'https://drive.google.com/file/d/pulaaoo-pooja-30day-roadmap.pdf/view' },
      actorName: 'Rohit K.',
      actorEmail: 'rohit@pulaaoo.in',
      actorRole: 'Service Provider',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
    }
  ]
};
