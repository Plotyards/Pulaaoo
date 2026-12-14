import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight, Sparkles, ShieldCheck, Bot, UserCheck,
  Lock, Film, TrendingUp
} from 'lucide-react';

const CREATOR_THOUGHTS = [
  '🎬 Editing reels at 3 AM again?',
  '📉 Posting daily but stuck at 200 views?',
  '⏰ Spending 6 hours on cuts & captions?',
  '🚀 Ready for a Free Social Media Manager?'
];

export default function Hero({
  hasCreatorProfile = false,
  onStartJourney,
  onExploreServices,
  onBookService,
  onOpenAICoach,
  onScrollToFreeSmm
}) {
  const [thoughtIndex, setThoughtIndex] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  // Cycle relatable creator thoughts
  useEffect(() => {
    const interval = setInterval(() => {
      setThoughtIndex((prev) => (prev + 1) % CREATOR_THOUGHTS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Smooth Mouse-Following Background Particle & Mesh Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = section.offsetWidth);
    let height = (canvas.height = section.offsetHeight);

    const mouse = {
      targetX: width / 2,
      targetY: height / 2,
      x: width / 2,
      y: height / 2,
      vx: 0,
      vy: 0,
      active: false
    };

    const handleResize = () => {
      if (!section || !canvas) return;
      width = canvas.width = section.offsetWidth;
      height = canvas.height = section.offsetHeight;
    };

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);

    const nodeCount = Math.min(68, Math.max(30, Math.floor(width / 22)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: 1.5 + Math.random() * 2,
      isLime: Math.random() > 0.45
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Silky lerp for mouse position & velocity
      const prevX = mouse.x;
      const prevY = mouse.y;
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;
      mouse.vx = mouse.x - prevX;
      mouse.vy = mouse.y - prevY;

      // Soft mouse-following aura glow
      if (mouse.active) {
        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
        aura.addColorStop(0, 'rgba(184, 245, 0, 0.16)');
        aura.addColorStop(0.45, 'rgba(94, 24, 155, 0.14)');
        aura.addColorStop(1, 'rgba(20, 1, 36, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Gentle attraction & velocity follow when mouse is near
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220 && dist > 1) {
            const pull = (1 - dist / 220) * 0.035;
            n.vx += dx * pull * 0.04 + mouse.vx * 0.025;
            n.vy += dy * pull * 0.04 + mouse.vy * 0.025;
          }
        }

        // Smooth damping back to gentle drift
        n.vx *= 0.96;
        n.vy *= 0.96;
        if (Math.abs(n.vx) < 0.15) n.vx += (Math.random() - 0.5) * 0.04;
        if (Math.abs(n.vy) < 0.15) n.vy += (Math.random() - 0.5) * 0.04;

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        // Draw node
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isLime ? 'rgba(184, 245, 0, 0.78)' : 'rgba(192, 132, 252, 0.7)';
        ctx.fill();

        // Connect node to mouse cursor when nearby
        if (mouse.active) {
          const md = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (md < 180) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(184, 245, 0, ${(1 - md / 180) * 0.42})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            const alpha = (1 - d / 130) * 0.2;
            ctx.strokeStyle = n.isLime || m.isLime
              ? `rgba(184, 245, 0, ${alpha})`
              : `rgba(168, 85, 247, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleBannerMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleBannerMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative pt-8 pb-16 sm:pt-14 md:pt-20 md:pb-24 overflow-hidden"
    >
      {/* Interactive Mouse-Moving Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none -z-10"
      />

      {/* Mouse-Following Soft Radial Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(184, 245, 0, 0.12), rgba(94, 24, 155, 0.1) 45%, transparent 75%)`
        }}
      />

      {/* Decorative Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#450F73]/30 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-[#B8F500]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Floating Creator Studio HUD Badges (Desktop) */}
      <div className="hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#260542]/90 border border-[#5E189B] shadow-xl absolute top-14 left-8 xl:left-16 animate-float-slow pointer-events-none">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-rec-pulse" />
        <span className="font-mono text-[11px] font-bold text-white tracking-wider">REC 00:00:14</span>
        <span className="text-[10px] font-mono text-[#B8F500] bg-[#140124] px-2 py-0.5 rounded-md">CREATOR MODE</span>
      </div>

      <div className="hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#260542]/90 border border-[#B8F500]/50 shadow-xl absolute top-20 right-8 xl:right-16 animate-float-reverse pointer-events-none">
        <TrendingUp className="w-4 h-4 text-[#B8F500]" />
        <span className="font-mono text-[11px] font-bold text-white">+78% RETENTION</span>
        <span className="text-[10px] font-mono text-[#D4C3EC]">HOOK LOCKED</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline Pill + Animated Relatable Creator Thought */}
        <div className="flex flex-col items-center justify-center gap-3 mb-6">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#260542] border border-[#5E189B] text-[10px] sm:text-xs font-mono font-medium text-[#D4C3EC] shadow-lg text-center">
            <span className="w-2 h-2 rounded-full bg-[#B8F500] animate-ping shrink-0" />
            <span className="text-[#B8F500] font-bold">ZERO TO CREATOR</span>
            <span className="text-[#9E88BD] hidden xs:inline">●</span>
            <span>INDIA'S CREATOR SERVICES MARKETPLACE</span>
          </div>

          {/* Relatable Creator Cycling Ticker */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1D0233] border border-[#B8F500]/40 text-xs sm:text-sm font-medium text-white shadow-md">
            <Film className="w-3.5 h-3.5 text-[#B8F500] shrink-0" />
            <span key={thoughtIndex} className="animate-ticker-word font-mono text-xs sm:text-sm text-[#B8F500]">
              {CREATOR_THOUGHTS[thoughtIndex]}
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-white">
            One Platform. Every Creator. <br className="hidden sm:inline" />
            <span className="text-gradient-lime font-black">
              Grow Without Burnout.
            </span>
          </h1>
          <p className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-[#D4C3EC] font-normal max-w-2xl mx-auto leading-relaxed">
            Start by hiring a <span className="text-[#B8F500] font-bold">Free Social Media Manager</span> to plan your growth. Create your free creator profile anytime to unlock editing, shoots, and transparent pricing.
          </p>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-14">
          <button 
            onClick={onScrollToFreeSmm}
            className="btn-primary btn-shimmer w-full sm:w-auto text-sm sm:text-base py-3.5 px-7 sm:px-8 font-bold flex items-center justify-center gap-2 shadow-2xl"
          >
            <UserCheck className="w-5 h-5" />
            <span>Hire Free Social Media Manager</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={onStartJourney}
            className="btn-secondary w-full sm:w-auto text-sm sm:text-base py-3.5 px-7 sm:px-8 font-semibold flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-[#B8F500]" />
            <span>{hasCreatorProfile ? 'Explore Creator Services' : 'Create Free Creator Profile'}</span>
          </button>

          <button 
            onClick={onOpenAICoach}
            className="w-full sm:w-auto py-3.5 px-7 rounded-full bg-[#260542] hover:bg-[#340859] border-2 border-[#B8F500]/70 hover:border-[#B8F500] text-white text-sm sm:text-base font-bold flex items-center justify-center gap-2 shadow-xl transition-all"
          >
            <Bot className="w-5 h-5 text-[#B8F500]" />
            <span>AI Mode • Share Your Ideas</span>
          </button>
        </div>

        {/* Flagship Spotlight Cards (Pricing hidden until profile is created) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-14">
          
          {/* Card 1: MAIN FEATURE — Hire Free Social Media Manager */}
          <div 
            onClick={onScrollToFreeSmm}
            className="pulaa-card p-6 block group border-2 border-[#B8F500] hover:border-[#c9ff1a] transition-all cursor-pointer relative shadow-2xl shadow-[#B8F500]/10"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="badge-lime text-[11px] font-bold">MAIN FEATURE • FREE</span>
              <span className="text-xs font-mono text-[#B8F500] font-bold">₹0 TO START</span>
            </div>
            
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-mono text-3xl font-extrabold text-[#B8F500]">FREE</span>
              <span className="text-xs text-white uppercase font-bold">Dedicated Growth Match</span>
            </div>

            <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
              Hire Free Social Media Manager
            </h3>
            <p className="text-xs text-[#D4C3EC] leading-relaxed mb-4">
              Get a vetted SMM matched to your niche for free: 360° channel audit, 30-day content roadmap, and weekly viral hook ideas.
            </p>

            <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
              <span>Match With Your Free SMM</span> <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Card 2: Profile-Gated Pricing / Unlocked Offers */}
          {hasCreatorProfile ? (
            <div 
              onClick={() => onBookService({ serviceId: 'reel-editing', title: 'Reel Editing', price: 500 })}
              className="pulaa-card p-6 block group hover:border-[#B8F500] transition-all cursor-pointer relative"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="badge-lime text-[11px] font-bold">PRICING UNLOCKED</span>
                <span className="text-xs font-mono text-[#D4C3EC]">24-48h Delivery</span>
              </div>
              
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-mono text-3xl font-extrabold text-[#B8F500]">₹500</span>
                <span className="text-xs text-[#D4C3EC]">/ per edited reel</span>
              </div>

              <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
                Viral Reel Editing
              </h3>
              <p className="text-xs text-[#D4C3EC] leading-relaxed mb-4">
                Submit raw footage + references. Pulaaoo delivers high-retention cuts with kinetic subtitles, color grading & beat sound design.
              </p>

              <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
                <span>Book Reel for ₹500</span> <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ) : (
            <div 
              onClick={onStartJourney}
              className="pulaa-card p-6 block group hover:border-[#B8F500] transition-all cursor-pointer border-2 border-[#5E189B]"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="badge-purple text-[11px] font-bold text-[#B8F500] bg-[#260542]">
                  <Lock className="w-3 h-3" /> CREATOR PROFILE GATE
                </span>
                <span className="text-xs font-mono text-[#D4C3EC]">30s Setup</span>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-mono text-2xl sm:text-3xl font-extrabold text-white">Unlock Pricing</span>
              </div>

              <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
                Create Your Creator Profile
              </h3>
              <p className="text-xs text-[#D4C3EC] leading-relaxed mb-4">
                Pricing is exclusive to registered creators. Build your free creator profile to unlock transparent rates for Editing, Shoots & SEO.
              </p>

              <div className="flex items-center text-xs font-mono text-[#B8F500] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
                <span>Create Profile & See Pricing</span> <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          )}

        </div>

        {/* Anti-virality promise note */}
        <div className="text-center text-xs text-[#9E88BD] flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#B8F500]" />
          <span>Free SMM matching • Pricing unlocks after creator profile • Real human editors & strategists</span>
        </div>

      </div>
    </section>
  );
}
