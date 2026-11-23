import React from 'react';
import { PhoneCall } from 'lucide-react';

export default function Footer({ onOpenModal }) {
  return (
    <footer className="bg-[#10011C] border-t border-[#450F73] pt-16 pb-12 text-xs text-[#9E88BD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#450F73]/60">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-2xl text-white">
                PULAA<span className="text-[#B8F500]">∞</span>
              </span>
            </div>
            <p className="text-xs text-[#D4C3EC] max-w-sm leading-relaxed">
              The full-stack growth and production partner for creators, podcasters, and influencers. Video editing, on-location cinema shoots, and social media management.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-block px-2.5 py-1 rounded bg-[#260542] border border-[#5E189B] text-[10px] font-mono text-[#B8F500] font-bold">
                PURPLE + LIME + WHITE
              </span>
              <span className="inline-block px-2.5 py-1 rounded bg-[#260542] border border-[#5E189B] text-[10px] font-mono text-white">
                ONE BRAND. EVERY INDUSTRY.
              </span>
            </div>
          </div>

          {/* Links Col 1: Services */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">Services</div>
            <div><a href="#video-editing" className="hover:text-[#B8F500] transition-colors">Viral Video Editing</a></div>
            <div><a href="#video-shoots" className="hover:text-[#B8F500] transition-colors">Book Shoot Crew</a></div>
            <div><a href="#hire-smm" className="hover:text-[#B8F500] transition-colors">Hire Dedicated SMM</a></div>
            <div><a href="#scope-calculator" className="hover:text-[#B8F500] transition-colors">Retainer Calculator</a></div>
          </div>

          {/* Links Col 2: Hubs */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">Shoot Hubs</div>
            <div><a href="#video-shoots" className="hover:text-[#B8F500] transition-colors">Mumbai Studio Hub</a></div>
            <div><a href="#video-shoots" className="hover:text-[#B8F500] transition-colors">Delhi - NCR Hub</a></div>
            <div><a href="#video-shoots" className="hover:text-[#B8F500] transition-colors">Bengaluru Hub</a></div>
            <div><a href="#video-shoots" className="hover:text-[#B8F500] transition-colors">Dubai, UAE Unit</a></div>
          </div>

          {/* Contact Box */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">Fast Response Contact</div>
            <p className="text-xs text-[#D4C3EC]">Need a crew in 24 hours or have an urgent viral edit request?</p>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#B8F500] hover:underline"
            >
              <PhoneCall className="w-4 h-4" /> +91 (WhatsApp Creator Hotline)
            </a>
            <div className="text-[11px] font-mono text-[#9E88BD]">
              Average Response Time: <span className="text-white font-bold">&lt; 12 Minutes</span>
            </div>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono">
          <div>
            © 2026 PULAA∞ Agency. All rights reserved. No AI Slop Guarantee.
          </div>
          <div className="flex items-center gap-4 text-[#D4C3EC]">
            <a href="#" className="hover:text-[#B8F500]">Privacy Protocol</a>
            <span>•</span>
            <a href="#" className="hover:text-[#B8F500]">Creator NDA Terms</a>
            <span>•</span>
            <a href="#" className="hover:text-[#B8F500]">SLA Commitments</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
