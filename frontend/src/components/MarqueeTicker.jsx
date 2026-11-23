import React from 'react';
import { Zap, Video, Users, Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';

export default function MarqueeTicker() {
  return (
    <div className="py-4 bg-[#140124] border-y border-[#450F73]/70 overflow-hidden relative">
      <div className="marquee-track flex items-center gap-12 text-sm font-mono tracking-widest text-[#D4C3EC]">
        <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-[#B8F500]" /> REELS & SHORTS RETENTION</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><Video className="w-4 h-4 text-[#B8F500]" /> SONY FX3 4K ON-LOCATION CREWS</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><Users className="w-4 h-4 text-[#B8F500]" /> DEDICATED SOCIAL MEDIA STRATEGISTS</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#B8F500]" /> KINETIC TYPOGRAPHY & SOUND DESIGN</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B8F500]" /> ZERO AI SLOP</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-[#B8F500]" /> PODCAST MULTI-CAM PRODUCTIONS</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-[#B8F500]" /> BRAND DEAL SPONSORSHIP PACKAGING</span>
        <span className="text-[#5E189B]">/</span>
        {/* Duplicate for seamless infinite loop */}
        <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-[#B8F500]" /> REELS & SHORTS RETENTION</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><Video className="w-4 h-4 text-[#B8F500]" /> SONY FX3 4K ON-LOCATION CREWS</span>
        <span className="text-[#5E189B]">/</span>
        <span className="flex items-center gap-2"><Users className="w-4 h-4 text-[#B8F500]" /> DEDICATED SOCIAL MEDIA STRATEGISTS</span>
        <span className="text-[#5E189B]">/</span>
      </div>
    </div>
  );
}
