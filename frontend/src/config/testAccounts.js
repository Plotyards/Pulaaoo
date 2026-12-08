export const TEST_ACCOUNTS = [
  {
    id: 'creator-aarav',
    label: 'Aarav Sharma',
    roleTag: 'CREATOR',
    roleType: 'creator',
    description: 'YouTuber • Has active orders',
    badgeColor: 'bg-[#B8F500] text-[#140124]',
    user: {
      _id: 'creator-demo-1',
      name: 'Aarav Sharma',
      email: 'aarav@creator.in',
      phone: '+91 98765 43210',
      city: 'Bengaluru',
      category: 'YouTuber',
      handle: '@aaravcodes',
      channelUrl: 'https://youtube.com/@aaravcodes',
      goals: 'Scale short-form presence and outsource reel editing'
    }
  },
  {
    id: 'creator-pooja',
    label: 'Pooja Verma',
    roleTag: 'CREATOR',
    roleType: 'creator',
    description: 'Lifestyle • SMM & Shoot orders',
    badgeColor: 'bg-[#B8F500] text-[#140124]',
    user: {
      _id: 'creator-demo-2',
      name: 'Pooja Verma',
      email: 'pooja@lifestyle.in',
      phone: '+91 98201 55443',
      city: 'Mumbai',
      category: 'Lifestyle & Fashion',
      handle: '@poojastyles',
      channelUrl: 'https://instagram.com/poojastyles',
      goals: 'Launch 30-day content roadmap and studio reels'
    }
  },
  {
    id: 'admin-super',
    label: 'Super Admin',
    roleTag: 'SUPER ADMIN',
    roleType: 'admin',
    adminRole: 'Super Admin',
    description: 'Full Ops, Pricing, CRM & Financials',
    badgeColor: 'bg-purple-400 text-[#140124]',
    user: {
      _id: 'admin-super-1',
      name: 'Pulaaoo Super Admin',
      email: 'admin@pulaaoo.in',
      city: 'Mumbai',
      category: 'Platform Admin',
      handle: '@pulaaoo_admin',
      role: 'Super Admin'
    }
  },
  {
    id: 'admin-ops',
    label: 'Sneha Mehta',
    roleTag: 'OPS MANAGER',
    roleType: 'admin',
    adminRole: 'Operations Manager',
    description: 'Order lifecycle & specialist assignment',
    badgeColor: 'bg-cyan-400 text-[#140124]',
    user: {
      _id: 'admin-ops-1',
      name: 'Sneha Mehta',
      email: 'sneha@pulaaoo.in',
      city: 'Bengaluru',
      category: 'Operations Manager',
      handle: '@sneha_ops',
      role: 'Operations Manager'
    }
  },
  {
    id: 'admin-provider',
    label: 'Rohit K.',
    roleTag: 'SERVICE PROVIDER',
    roleType: 'admin',
    adminRole: 'Service Provider',
    description: 'Senior Video Editor • Deliverables',
    badgeColor: 'bg-amber-400 text-[#140124]',
    user: {
      _id: 'admin-provider-1',
      name: 'Rohit K.',
      email: 'rohit@pulaaoo.in',
      city: 'Delhi NCR',
      category: 'Senior Video Editor',
      handle: '@rohit_edits',
      role: 'Service Provider'
    }
  },
  {
    id: 'guest',
    label: 'Guest Visitor',
    roleTag: 'LOGGED OUT',
    roleType: 'guest',
    description: 'Test public signup & visitor flow',
    badgeColor: 'bg-[#450F73] text-[#D4C3EC]',
    user: null
  }
];
