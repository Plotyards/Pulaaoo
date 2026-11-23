import React from 'react';
import { ArrowUpRight, PlayCircle, Scissors, Camera, TrendingUp, ChevronRight, ShieldCheck } from 'lucide-react';

export default function Hero({ onOpenModal }) {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Decorative Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#450F73]/30 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-[#B8F500]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Anti-AI Guild Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono font-medium text-[#D4C3EC] shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#B8F500] animate-ping" />
            <span>ANTI-AI SLOP GUILD</span>
            <span className="text-[#B8F500]">●</span>
            <span>HUMAN EDITORS • CINEMA CREWS • TOP 1% SMMs</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-white">
            Stop Editing At 3 AM. <br className="hidden sm:inline" />
            Scale Like A <span className="text-gradient-lime font-black underline decoration-[#B8F500] decoration-wavy decoration-2">Media Company.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#D4C3EC] font-normal max-w-2xl mx-auto leading-relaxed">
            PULAA∞ is the end-to-end execution partner for creators and influencers. 
            Get retention-obsessed video editing, hire cinema-grade production crews, and onboard vetted Social Media Managers who actually understand the algorithm.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <button 
            onClick={() => onOpenModal({ service: 'all' })}
            className="btn-primary text-base py-3.5 px-8 font-bold"
          >
            <span>Scale My Content Engine</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
          <a href="#video-editing" className="btn-secondary text-base py-3.5 px-8 font-semibold">
            <PlayCircle className="w-5 h-5 text-[#B8F500]" />
            <span>See Live Work & Cuts</span>
          </a>
        </div>

        {/* Three Pillars Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-16">
          
          {/* Pillar 1: Video Editing */}
          <a href="#video-editing" className="pulaa-card p-6 block group hover:border-[#B8F500]/60 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#260542] border border-[#5E189B] flex items-center justify-center text-[#B8F500] group-hover:scale-110 transition-transform">
                <Scissors className="w-6 h-6" />
              </div>
              <span className="badge-lime text-[11px]">48H TURNAROUND</span>
            </div>
            <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
              1. Viral Video Editing
            </h3>
            <p className="text-sm text-[#D4C3EC] leading-relaxed mb-4">
              Reels, Shorts, and YouTube long-forms edited for maximum retention. Custom sound design, pattern interrupts, and no robotic AI subtitles.
            </p>
            <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
              <span>Explore Editing Suite</span> <ChevronRight className="w-4 h-4" />
            </div>
          </a>

          {/* Pillar 2: Book Shoot Crew */}
          <a href="#video-shoots" className="pulaa-card p-6 block group hover:border-[#B8F500]/60 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#260542] border border-[#5E189B] flex items-center justify-center text-[#B8F500] group-hover:scale-110 transition-transform">
                <Camera className="w-6 h-6" />
              </div>
              <span className="badge-purple text-[11px]">6+ CITIES READY</span>
            </div>
            <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
              2. On-Demand Shoot Crew
            </h3>
            <p className="text-sm text-[#D4C3EC] leading-relaxed mb-4">
              Need a professional camera setup? We dispatch cinema DPs with Sony FX3/FX6, Aputure lighting, and studio sound right to your location.
            </p>
            <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
              <span>Configure Your Shoot</span> <ChevronRight className="w-4 h-4" />
            </div>
          </a>

          {/* Pillar 3: Hire SMM */}
          <a href="#hire-smm" className="pulaa-card p-6 block group hover:border-[#B8F500]/60 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#260542] border border-[#5E189B] flex items-center justify-center text-[#B8F500] group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="badge-lime text-[11px]">VETTED TOP 1%</span>
            </div>
            <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
              3. Hire Dedicated SMM
            </h3>
            <p className="text-sm text-[#D4C3EC] leading-relaxed mb-4">
              Never stress about daily hooks, algorithm shifts, community DMs, or brand deal outreach. Hire a dedicated growth strategist.
            </p>
            <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
              <span>Meet Growth Managers</span> <ChevronRight className="w-4 h-4" />
            </div>
          </a>

        </div>

        {/* Real Brand Showcase Card (Derived directly from Logo & Color Palette) */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#20033A] border-2 border-[#5E189B] p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#B8F500]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-4 text-center md:text-left flex flex-col items-center md:items-start justify-center">
              <div className="mb-4 relative group">
                <img 
                  src="/Logo.jpeg" 
                  alt="PULAA∞ Brand Card" 
                  className="w-full max-w-[260px] rounded-2xl shadow-2xl border-2 border-[#5E189B] group-hover:border-[#B8F500] transition-colors object-cover" 
                />
                <span className="absolute -bottom-2.5 right-3 bg-[#140124] text-[#B8F500] border border-[#5E189B] text-[9px] font-mono px-2 py-0.5 rounded-full font-bold">
                  BRAND SYSTEM
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#2B064A] border border-[#5E189B] inline-block" title="Deep Purple"></span>
                <span className="w-4 h-4 rounded-full bg-[#B8F500] inline-block shadow-md" title="Electric Lime"></span>
                <span className="w-4 h-4 rounded-full bg-white inline-block shadow-md" title="Pure White"></span>
                <span className="text-xs font-mono text-[#D4C3EC] ml-1">PURPLE + LIME + WHITE</span>
              </div>
            </div>

            <div className="md:col-span-8 bg-[#140124]/90 rounded-2xl p-5 border border-[#450F73]">
              <div className="flex items-center justify-between mb-3 text-xs font-mono">
                <span className="text-[#B8F500] flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-4 h-4" /> THE ANTI-AI SLOP STANDARD
                </span>
                <span className="text-[#9E88BD]">Zero Automated Cookie-Cutter Templates</span>
              </div>
              <p className="text-sm text-[#D4C3EC] leading-relaxed mb-4">
                Generic AI auto-editors churn out flat captions and awkward cuts that get punished by Instagram and YouTube algorithms. At <strong>PULAA∞</strong>, every second is crafted by human viral strategists with comedic timing, tailored pacing, custom B-roll, and surgical retention engineering.
              </p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-[#260542] border border-[#450F73]">
                  <div className="text-[#B8F500] font-bold text-base">140M+</div>
                  <div className="text-[#9E88BD] text-[10px]">Views Generated</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#260542] border border-[#450F73]">
                  <div className="text-white font-bold text-base">78.4%</div>
                  <div className="text-[#9E88BD] text-[10px]">Avg 30s Retention</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#260542] border border-[#450F73]">
                  <div className="text-[#B8F500] font-bold text-base">48 Hours</div>
                  <div className="text-[#9E88BD] text-[10px]">First Draft SLA</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
