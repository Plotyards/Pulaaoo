import React from 'react';
import { Check, Sparkles, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function PricingMatrix({ onBookService }) {
  return (
    <section id="pricing" className="py-20 bg-[#140124] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono font-bold text-[#B8F500] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TRANSPARENT LAUNCH PRICING</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Pay Only For What You Book
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#D4C3EC]">
            No monthly subscription traps. Register for free, order the exact service you need, and scale at your own pace.
          </p>
        </div>

        {/* Featured Two Launch Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          
          {/* Card 1: Reel Editing */}
          <div className="relative rounded-3xl p-8 bg-gradient-to-b from-[#260542] to-[#1D0233] border-2 border-[#5E189B] shadow-2xl flex flex-col justify-between hover:border-[#B8F500]/60 transition-all">
            <div className="absolute -top-3.5 left-8">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#5E189B] text-white">
                LAUNCH SPECIAL OFFER
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 mt-2">
                <h3 className="font-display font-extrabold text-2xl text-white">
                  Reel Editing
                </h3>
                <span className="text-xs font-mono text-[#D4C3EC] bg-[#140124] px-2.5 py-1 rounded-lg border border-[#450F73]">
                  24-48h Delivery
                </span>
              </div>

              <p className="text-sm text-[#D4C3EC] mb-6">
                Turn your raw camera or phone footage into a ready-to-post, high-retention vertical short video.
              </p>

              {/* Price */}
              <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-extrabold text-[#B8F500]">₹500</span>
                  <span className="text-sm font-semibold text-[#D4C3EC]">/ per edited reel</span>
                </div>
                <span className="text-xs text-[#9E88BD] block mt-1">
                  Includes raw footage trimming, sound design, hook captions & color grading.
                </span>
              </div>

              {/* Scope Checklist */}
              <div className="space-y-3 mb-8">
                <span className="text-xs font-mono uppercase text-[#B8F500] font-bold block">
                  What’s Included:
                </span>
                {[
                  '1 High-retention vertical reel (up to 60s length)',
                  'Input: Up to 5 minutes raw footage submitted via Drive',
                  'Dynamic animated subtitles & kinetic text hooks',
                  'Beat-synced sound effects & trending audio pairing',
                  '2 Free revisions included within 48h of delivery'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D4C3EC]">
                    <Check className="w-4 h-4 text-[#B8F500] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onBookService({ serviceId: 'reel-editing', title: 'Reel Editing', price: 500 })}
              className="w-full btn-primary py-3.5 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
            >
              <span>Book Reel Editing (₹500)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Social Media Manager (Highlighting One-Time Lifetime Rule) */}
          <div className="relative rounded-3xl p-8 bg-gradient-to-b from-[#2F0752] to-[#1D0233] border-2 border-[#B8F500] shadow-2xl shadow-[#B8F500]/10 flex flex-col justify-between hover:scale-[1.01] transition-all">
            <div className="absolute -top-3.5 left-8">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#B8F500] text-[#140124] shadow-md">
                ⭐ BEST VALUE • ONE-TIME ACCESS
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 mt-2">
                <h3 className="font-display font-extrabold text-2xl text-white">
                  Social Media Manager
                </h3>
                <span className="text-xs font-mono text-[#140124] font-bold bg-[#B8F500] px-2.5 py-1 rounded-lg">
                  Lifetime Value
                </span>
              </div>

              <p className="text-sm text-[#D4C3EC] mb-6">
                Complete 360° account analysis, content strategy, and practical step-by-step roadmap to scale your creator profile.
              </p>

              {/* Price */}
              <div className="p-4 rounded-2xl bg-[#140124] border-2 border-[#B8F500]/40 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-extrabold text-[#B8F500]">₹999</span>
                  <span className="text-sm font-bold text-white uppercase tracking-wider">
                    One-Time Purchase
                  </span>
                </div>
                <div className="mt-2 text-[11px] font-mono text-[#B8F500] font-bold bg-[#260542] px-2.5 py-1.5 rounded-lg border border-[#5E189B]">
                  ⚠️ IMPORTANT: NOT A MONTHLY SUBSCRIPTION. You pay once for lifetime access to your custom audit & roadmap!
                </div>
              </div>

              {/* Scope Checklist */}
              <div className="space-y-3 mb-8">
                <span className="text-xs font-mono uppercase text-[#B8F500] font-bold block">
                  What’s Included:
                </span>
                {[
                  'Complete 360° Profile Audit (bio, retention, aesthetics, bottlenecks)',
                  'Custom 30-Day Content Pillar & Posting Calendar Blueprint',
                  'Library of 50+ Evergreen Viral Hooks & High-Converting CTAs',
                  'Monetization roadmap & brand deal rate card guidance',
                  '1 Strategy Clarification Round with senior strategist'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D4C3EC]">
                    <Check className="w-4 h-4 text-[#B8F500] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onBookService({ serviceId: 'social-media-manager', title: 'Social Media Manager', price: 999, isLifetime: true })}
              className="w-full btn-primary py-3.5 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
            >
              <span>Get SMM Strategy (₹999 One-Time)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Other 4 Services Quick Price Grid */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#1D0233] border border-[#450F73] max-w-5xl mx-auto">
          <h4 className="font-display font-bold text-lg text-white mb-4 text-center sm:text-left">
            Additional Creator Specialized Services
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                id: 'content-scripting',
                name: 'Content Scripting',
                price: '₹699',
                note: '5 Viral Scripts + Hooks',
                turnaround: '48h'
              },
              {
                id: 'seo',
                name: 'SEO & Discoverability',
                price: '₹799',
                note: 'Keyword & Tag Cluster',
                turnaround: '24h'
              },
              {
                id: 'marketing',
                name: 'Marketing & Promotion',
                price: '₹1,499',
                note: 'Campaign & Sponsor Pitch',
                turnaround: '3-4 Days'
              },
              {
                id: 'videographer',
                name: 'Videographer Shoot',
                price: '₹3,499',
                note: 'Half-Day Cinema FX3 Crew',
                turnaround: '6+ Cities'
              }
            ].map((s) => (
              <div key={s.id} className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] flex flex-col justify-between">
                <div>
                  <div className="text-sm font-bold text-white">{s.name}</div>
                  <div className="text-xs text-[#9E88BD] mb-2">{s.note}</div>
                  <div className="text-xl font-mono font-extrabold text-[#B8F500]">{s.price}</div>
                  <div className="text-[10px] text-[#D4C3EC]">Turnaround: {s.turnaround}</div>
                </div>
                <button
                  onClick={() => onBookService({ serviceId: s.id, title: s.name, price: parseInt(s.price.replace(/[^\d]/g, '')) })}
                  className="mt-3 w-full py-1.5 px-3 rounded-lg bg-[#260542] hover:bg-[#B8F500] text-[#D4C3EC] hover:text-[#140124] text-xs font-mono font-bold transition-colors"
                >
                  Book Service
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
