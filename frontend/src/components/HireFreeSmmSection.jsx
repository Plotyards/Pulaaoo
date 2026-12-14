import React, { useState } from 'react';
import {
  UserCheck, Sparkles, CheckCircle2, ArrowRight,
  Calendar, TrendingUp, MessageSquare, ShieldCheck, Zap
} from 'lucide-react';

const NICHES = [
  { id: 'tech', label: 'Tech & AI', manager: 'Aarav K.', focus: 'Viral SaaS hooks, dev reels & YouTube retention' },
  { id: 'lifestyle', label: 'Lifestyle & Fashion', manager: 'Sneha M.', focus: 'Trending audio timing, aesthetic grids & D2C collabs' },
  { id: 'finance', label: 'Finance & Business', manager: 'Devansh R.', focus: 'Podcast micro-clips, authority hooks & LinkedIn/YT growth' },
  { id: 'vlogs', label: 'Fitness & Vlogs', manager: 'Kabir S.', focus: 'Storytelling pacing, daily vlogs & community challenges' },
  { id: 'education', label: 'Education & Coaching', manager: 'Ananya P.', focus: 'High-save carousel/reel scripts & lead-gen funnels' }
];

const PLATFORMS = [
  { id: 'instagram', label: 'Instagram Reels' },
  { id: 'youtube', label: 'YouTube & Shorts' },
  { id: 'both', label: 'Both IG + YouTube' }
];

export default function HireFreeSmmSection({ hasCreatorProfile, onHireFreeSmm, onOpenAuth }) {
  const [selectedNiche, setSelectedNiche] = useState(NICHES[0]);
  const [selectedPlatform, setSelectedPlatform] = useState(PLATFORMS[2]);

  const handleHireClick = () => {
    if (!hasCreatorProfile) {
      onOpenAuth();
      return;
    }
    onHireFreeSmm({
      serviceId: 'free-social-media-manager',
      title: `Free Social Media Manager (${selectedNiche.label})`,
      price: 0,
      isFree: true,
      niche: selectedNiche.label,
      platform: selectedPlatform.label,
      managerName: selectedNiche.manager
    });
  };

  return (
    <section id="hire-free-smm" className="py-20 bg-[#140124] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[400px] bg-[#B8F500]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B8F500]/15 border border-[#B8F500]/50 text-xs font-mono font-bold text-[#B8F500] mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>MAIN FEATURE • ₹0 / FREE FOR CREATORS</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Hire Your <span className="text-gradient-lime">Free Social Media Manager</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#D4C3EC] leading-relaxed">
            Stop guessing hooks, posting times, and algorithm shifts alone. Get matched with a dedicated Social Media Manager for <strong className="text-[#B8F500]">FREE</strong> — zero upfront cost, zero monthly trap.
          </p>
        </div>

        {/* Interactive Matcher Card */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-[#260542] via-[#1D0233] to-[#140124] border-2 border-[#B8F500]/60 p-6 sm:p-10 shadow-2xl shadow-[#B8F500]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Niche & Platform Selector (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#B8F500] font-bold block mb-3">
                  1. Pick Your Creator Niche
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {NICHES.map((niche) => {
                    const active = selectedNiche.id === niche.id;
                    return (
                      <button
                        key={niche.id}
                        type="button"
                        onClick={() => setSelectedNiche(niche)}
                        className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all ${
                          active
                            ? 'bg-[#B8F500] text-[#140124] shadow-md shadow-[#B8F500]/30 scale-[1.02]'
                            : 'bg-[#140124] text-[#D4C3EC] border border-[#5E189B] hover:border-[#B8F500]/60'
                        }`}
                      >
                        {niche.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#B8F500] font-bold block mb-3">
                  2. Primary Growth Platform
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PLATFORMS.map((plat) => {
                    const active = selectedPlatform.id === plat.id;
                    return (
                      <button
                        key={plat.id}
                        type="button"
                        onClick={() => setSelectedPlatform(plat)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all border text-center ${
                          active
                            ? 'bg-[#B8F500]/15 text-[#B8F500] border-[#B8F500] font-bold'
                            : 'bg-[#140124] text-[#D4C3EC] border-[#450F73] hover:border-[#5E189B]'
                        }`}
                      >
                        {plat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Included Free Deliverables */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { icon: Sparkles, text: 'Scripting — Viral Hooks & Reel Scripts (Free)' },
                  { icon: Calendar, text: 'Searching — Trending Topics & Audio Research (Free)' },
                  { icon: MessageSquare, text: 'Collaboration — Brand & Creator Collabs (Free)' },
                  { icon: TrendingUp, text: '1-on-1 Growth Support & Strategy (Free)' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#140124]/80 border border-[#450F73] text-xs text-[#D4C3EC]">
                    <item.icon className="w-4 h-4 text-[#B8F500] shrink-0" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Matched SMM Preview & Hire CTA (5 Cols) */}
            <div className="lg:col-span-5 bg-[#140124] rounded-2xl p-6 border border-[#5E189B] flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="badge-lime text-[10px]">INSTANT MATCH READY</span>
                  <span className="font-mono text-lg font-extrabold text-[#B8F500]">FREE (₹0)</span>
                </div>

                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#260542] border-2 border-[#B8F500] flex items-center justify-center font-display font-extrabold text-lg text-[#B8F500]">
                    {selectedNiche.manager.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-white">
                      {selectedNiche.manager}
                    </div>
                    <div className="text-xs font-mono text-[#B8F500]">
                      {selectedNiche.label} Strategist
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#D4C3EC] leading-relaxed bg-[#1D0233] p-3.5 rounded-xl border border-[#450F73]">
                  <strong className="text-white">Focus for {selectedPlatform.label}:</strong> {selectedNiche.focus}.
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleHireClick}
                  className="w-full btn-primary btn-shimmer py-3.5 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>
                    {hasCreatorProfile
                      ? 'Hire Free Social Media Manager'
                      : 'Create Profile & Hire Free SMM'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#9E88BD] font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B8F500]" />
                  <span>
                    {hasCreatorProfile
                      ? 'Profile verified • Zero cost to start'
                      : 'Free creator profile takes 30s'}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
