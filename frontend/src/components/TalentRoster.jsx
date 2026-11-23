import React, { useState, useEffect } from 'react';
import { UserCheck, Check, ArrowRight, Calendar, FileText, MessageSquare, Mail } from 'lucide-react';
import { fetchTalents } from '../services/api';

const DEFAULT_TALENTS = [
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
    ]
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
    ]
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
    ]
  }
];

export default function TalentRoster({ onOpenModal }) {
  const [filter, setFilter] = useState('all');
  const [talents, setTalents] = useState(DEFAULT_TALENTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchTalents(filter)
      .then((data) => {
        if (data && data.length > 0) {
          setTalents(data);
        } else {
          // Client-side filter fallback
          if (filter === 'all') {
            setTalents(DEFAULT_TALENTS);
          } else {
            setTalents(DEFAULT_TALENTS.filter(t => t.categories.includes(filter)));
          }
        }
      })
      .catch(() => {
        setTalents(DEFAULT_TALENTS);
      })
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <section id="hire-smm" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold uppercase mb-3">
              <UserCheck className="w-3.5 h-3.5" /> Service 03 • Dedicated SMM Talent
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Stop Hiring Interns For Your Brand. <br />
              <span className="text-gradient-lime">Hire Battle-Tested Growth Strategists.</span>
            </h2>
          </div>
          <p className="text-[#D4C3EC] max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            Our managers don't just "schedule posts". They write viral hooks, analyze audience drop-off data, reply to high-value DMs, and manage inbound brand sponsorships.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {[
            { id: 'all', label: 'ALL STRATEGISTS' },
            { id: 'tech', label: 'TECH & SAAS' },
            { id: 'lifestyle', label: 'LIFESTYLE & D2C' },
            { id: 'finance', label: 'FINANCE & PODCASTS' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-colors ${
                filter === btn.id
                  ? 'bg-[#B8F500] text-[#140124]'
                  : 'bg-[#260542] text-white hover:text-[#B8F500]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* SMM Talent Cards Roster */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {talents.map((talent) => (
            <div 
              key={talent._id}
              className="talent-card pulaa-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#3A0A64] border-2 border-[#B8F500] flex items-center justify-center font-display font-black text-xl text-[#B8F500]">
                    {talent.initials}
                  </div>
                  <span className="badge-lime text-[10px]">{talent.badge || 'TOP 1% VETTED'}</span>
                </div>
                
                <h3 className="font-display font-bold text-xl text-white">{talent.name}</h3>
                <p className="text-xs font-mono text-[#B8F500] mb-3">{talent.role}</p>
                <p className="text-xs text-[#D4C3EC] leading-relaxed mb-4">
                  {talent.bio}
                </p>

                {/* Key Stats Box */}
                {talent.stats && (
                  <div className="p-3 rounded-xl bg-[#140124] border border-[#450F73] grid grid-cols-2 gap-2 text-center text-xs font-mono mb-5">
                    <div>
                      <div className="text-[#B8F500] font-bold">{talent.stats.metric1Value}</div>
                      <div className="text-[10px] text-[#9E88BD]">{talent.stats.metric1Label}</div>
                    </div>
                    <div>
                      <div className="text-white font-bold">{talent.stats.metric2Value}</div>
                      <div className="text-[10px] text-[#9E88BD]">{talent.stats.metric2Label}</div>
                    </div>
                  </div>
                )}

                {/* Deliverables */}
                {talent.deliverables && (
                  <div className="space-y-1.5 text-xs text-[#D4C3EC] mb-5">
                    {talent.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#B8F500] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button 
                onClick={() => onOpenModal({
                  service: 'smm',
                  prefillNotes: `I want to schedule an interview with ${talent.name} (${talent.role}) for my creator channel.`
                })}
                className="w-full btn-primary text-xs py-2.5 font-bold mt-2"
              >
                Interview {talent.name.split(' ')[0]} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* SMM Deliverables Checklist Banner */}
        <div className="pulaa-glass rounded-2xl p-6 sm:p-8 border border-[#5E189B]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5">
              <span className="badge-lime text-[10px] mb-2">FULL-STACK EXECUTION</span>
              <h4 className="font-display font-bold text-2xl text-white mb-2">What Every PULAA∞ SMM Manages:</h4>
              <p className="text-xs text-[#D4C3EC]">You talk to your dedicated manager daily on a private Slack / WhatsApp group. Total transparency, zero micromanagement.</p>
            </div>
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white">
              <div className="p-3 bg-[#1D0233] rounded-xl border border-[#450F73] flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#B8F500]" /> 30-Day Rolling Content Calendar
              </div>
              <div className="p-3 bg-[#1D0233] rounded-xl border border-[#450F73] flex items-center gap-3">
                <FileText className="w-4 h-4 text-[#B8F500]" /> Script Hooks & Talking Points
              </div>
              <div className="p-3 bg-[#1D0233] rounded-xl border border-[#450F73] flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-[#B8F500]" /> First 60-Minute Comment Triage
              </div>
              <div className="p-3 bg-[#1D0233] rounded-xl border border-[#450F73] flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B8F500]" /> Brand Deal Media Kit & Rate Negotiation
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
