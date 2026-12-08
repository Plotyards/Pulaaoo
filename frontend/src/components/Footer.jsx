import React from 'react';
import { Mail, MessageCircle, Heart, Shield } from 'lucide-react';

export default function Footer({ onStartJourney }) {
  return (
    <footer className="bg-[#10011C] border-t border-[#450F73] pt-16 pb-12 text-xs text-[#9E88BD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#450F73]/60">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-2xl text-white">
                PULAA<span className="text-[#B8F500]">OO</span>
              </span>
            </div>
            <p className="text-xs text-[#D4C3EC] max-w-sm leading-relaxed">
              India’s creator services marketplace. Helping creators move from zero to an established, growing creator presence. Free registration, pay-per-service booking.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-block px-2.5 py-1 rounded bg-[#260542] border border-[#5E189B] text-[10px] font-mono text-[#B8F500] font-bold">
                ZERO TO CREATOR
              </span>
              <span className="inline-block px-2.5 py-1 rounded bg-[#260542] border border-[#5E189B] text-[10px] font-mono text-white">
                MADE FOR INDIAN CREATORS
              </span>
            </div>
          </div>

          {/* Links Col 1: Services */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">Services</div>
            <div><a href="#services" className="hover:text-[#B8F500] transition-colors">Reel Editing (₹500)</a></div>
            <div><a href="#services" className="hover:text-[#B8F500] transition-colors">Social Media Manager (₹999)</a></div>
            <div><a href="#services" className="hover:text-[#B8F500] transition-colors">SEO & Discoverability (₹799)</a></div>
            <div><a href="#services" className="hover:text-[#B8F500] transition-colors">Marketing & Promotion (₹1,499)</a></div>
            <div><a href="#services" className="hover:text-[#B8F500] transition-colors">Content Scripting (₹699)</a></div>
            <div><a href="#services" className="hover:text-[#B8F500] transition-colors">Videographer Crew (₹3,499)</a></div>
          </div>

          {/* Links Col 2: Marketplace */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">Marketplace</div>
            <div><a href="#how-it-works" className="hover:text-[#B8F500] transition-colors">The 6-Step Journey</a></div>
            <div><a href="#pricing" className="hover:text-[#B8F500] transition-colors">Pricing Structure</a></div>
            <div><a href="#faqs" className="hover:text-[#B8F500] transition-colors">Creator FAQs</a></div>
            <div><a href="#faqs" className="hover:text-[#B8F500] transition-colors">Refund & Revision Policy</a></div>
          </div>

          {/* Contact Box */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">Creator Fast Lane</div>
            <p className="text-xs text-[#D4C3EC]">
              Direct support for briefs, order inquiries, and production clarifications.
            </p>
            <div className="space-y-1 text-xs">
              <div className="text-white flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B8F500]" />
                <span>support@pulaaoo.in</span>
              </div>
              <div className="text-white flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#B8F500]" />
                <span>WhatsApp: +91 98765 43210</span>
              </div>
            </div>
            <button
              onClick={onStartJourney}
              className="mt-2 w-full btn-primary py-2 font-bold text-xs"
            >
              Start Your Creator Journey
            </button>
          </div>

        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#9E88BD] gap-3">
          <div>
            © {new Date().getFullYear()} PULAAOO Marketplace. All rights reserved. Zero to Creator.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Refund Rules</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
