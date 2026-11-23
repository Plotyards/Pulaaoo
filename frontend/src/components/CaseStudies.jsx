import React, { useState, useEffect } from 'react';
import { Award } from 'lucide-react';
import { fetchCaseStudies } from '../services/api';

const DEFAULT_CASES = [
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

export default function CaseStudies() {
  const [cases, setCases] = useState(DEFAULT_CASES);

  useEffect(() => {
    fetchCaseStudies().then(data => {
      if (data && data.length > 0) setCases(data);
    }).catch(() => {});
  }, []);

  return (
    <section id="creator-proof" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold uppercase mb-3">
            <Award className="w-3.5 h-3.5" /> Verifiable Influencer Growth
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Real Creators. Real Retention. <br />
            <span className="text-gradient-lime">Zero Fake Follower Gimmicks.</span>
          </h2>
          <p className="mt-4 text-[#D4C3EC] text-sm leading-relaxed">
            Here is what happens when you combine cinema-grade production with viral editing pacing and disciplined social management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <div 
              key={c._id || i}
              className={`pulaa-card p-6 ${i === 1 ? 'border-[#5E189B]' : ''}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="badge-lime text-[10px]">{c.category}</span>
                <span className="text-xs font-mono text-[#9E88BD]">{c.platform}</span>
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-1">{c.title}</h3>
              <p className="text-xs text-[#D4C3EC] leading-relaxed mb-6">
                {c.description}
              </p>

              <div className="space-y-3 pt-4 border-t border-[#450F73] text-xs font-mono">
                {c.metrics && c.metrics.map((m, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-[#9E88BD]">{m.label}</span>
                    <span className={`font-bold ${m.highlight ? 'text-[#B8F500]' : 'text-white'}`}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
