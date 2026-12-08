import React from 'react';
import { ArrowRight, Scissors, TrendingUp, Sparkles, CheckCircle2, ShieldCheck, Bot } from 'lucide-react';

export default function Hero({ onStartJourney, onExploreServices, onBookService, onOpenAICoach }) {
  return (
    <section className="relative pt-8 pb-16 sm:pt-14 md:pt-20 md:pb-28 overflow-hidden">
      {/* Decorative Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#450F73]/30 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-[#B8F500]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tagline Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#260542] border border-[#5E189B] text-[10px] sm:text-xs font-mono font-medium text-[#D4C3EC] shadow-lg text-center">
            <span className="w-2 h-2 rounded-full bg-[#B8F500] animate-ping shrink-0" />
            <span className="text-[#B8F500] font-bold">ZERO TO CREATOR</span>
            <span className="text-[#9E88BD] hidden xs:inline">●</span>
            <span>INDIA'S CREATOR SERVICES MARKETPLACE</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-white">
            One Platform. Every Creator. <br className="hidden sm:inline" />
            <span className="text-gradient-lime font-black underline decoration-[#B8F500] decoration-wavy decoration-2">
              Every Essential Service.
            </span>
          </h1>
          <p className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-[#D4C3EC] font-normal max-w-2xl mx-auto leading-relaxed">
            Move seamlessly from an idea to a thriving creator presence. Discover verified editors, strategists, and cinema camera crews. 
            <span className="text-white font-semibold"> Free to join — pay only for the services you book.</span>
          </p>
        </div>

        {/* Primary CTAs as specified in Developer Brief Slide 10 */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-14">
          <button 
            onClick={onStartJourney}
            className="btn-primary w-full sm:w-auto text-sm sm:text-base py-3.5 px-7 sm:px-8 font-bold flex items-center justify-center gap-2 shadow-2xl"
          >
            <span>Start Your Creator Journey</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={onExploreServices}
            className="btn-secondary w-full sm:w-auto text-sm sm:text-base py-3.5 px-7 sm:px-8 font-semibold flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-[#B8F500]" />
            <span>Explore Services</span>
          </button>

          <button 
            onClick={onOpenAICoach}
            className="w-full sm:w-auto py-3.5 px-7 rounded-full bg-[#260542] hover:bg-[#340859] border-2 border-[#B8F500]/70 hover:border-[#B8F500] text-white text-sm sm:text-base font-bold flex items-center justify-center gap-2 shadow-xl transition-all"
          >
            <Bot className="w-5 h-5 text-[#B8F500]" />
            <span>AI Mode • Share Your Ideas</span>
          </button>
        </div>

        {/* Launch Offers Spotlight Cards (Slide 4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-16">
          
          {/* Card 1: Reel Editing ₹500 */}
          <div 
            onClick={() => onBookService({ serviceId: 'reel-editing', title: 'Reel Editing', price: 500 })}
            className="pulaa-card p-6 block group hover:border-[#B8F500] transition-all cursor-pointer relative"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="badge-lime text-[11px] font-bold">LAUNCH SPECIAL</span>
              <span className="text-xs font-mono text-[#D4C3EC]">24-48h Delivery</span>
            </div>
            
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-mono text-3xl font-extrabold text-[#B8F500]">₹500</span>
              <span className="text-xs text-[#D4C3EC]">/ per reel</span>
            </div>

            <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
              Viral Reel Editing
            </h3>
            <p className="text-xs text-[#D4C3EC] leading-relaxed mb-4">
              Submit your raw video footage + references. Pulaaoo delivers one high-retention cut with kinetic subtitles, color grading & beat sound design.
            </p>

            <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
              <span>Book Reel for ₹500</span> <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 2: Social Media Manager ₹999 Lifetime */}
          <div 
            onClick={() => onBookService({ serviceId: 'social-media-manager', title: 'Social Media Manager', price: 999, isLifetime: true })}
            className="pulaa-card p-6 block group hover:border-[#B8F500] transition-all cursor-pointer border-2 border-[#5E189B]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="badge-purple text-[11px] font-bold text-[#B8F500] bg-[#260542]">ONE-TIME LIFETIME</span>
              <span className="text-xs font-mono text-[#B8F500] font-bold">NOT A SUBSCRIPTION</span>
            </div>

            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-mono text-3xl font-extrabold text-[#B8F500]">₹999</span>
              <span className="text-xs text-white uppercase font-bold">Lifetime Access</span>
            </div>

            <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
              Social Media Manager (SMM)
            </h3>
            <p className="text-xs text-[#D4C3EC] leading-relaxed mb-4">
              Comprehensive 360° profile audit + custom 30-day content pillar roadmap + 50 viral hook templates. Actionable guidance on how to grow.
            </p>

            <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
              <span>Get Lifetime SMM for ₹999</span> <ArrowRight className="w-4 h-4" />
            </div>
          </div>

        </div>

        {/* Anti-virality promise note (Slide 14) */}
        <div className="text-center text-xs text-[#9E88BD] flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#B8F500]" />
          <span>Transparent fulfillment • Clear revision rules • Real human editors & strategists</span>
        </div>

      </div>
    </section>
  );
}
