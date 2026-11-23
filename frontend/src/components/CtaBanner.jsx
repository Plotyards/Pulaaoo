import React from 'react';
import { Rocket, ArrowRight, MessageCircle } from 'lucide-react';

export default function CtaBanner({ onOpenModal }) {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-gradient-to-r from-[#2F0752] via-[#240441] to-[#140124] border-2 border-[#B8F500]/50 p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -left-24 w-60 h-60 bg-[#B8F500]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140124] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold mb-6">
            <Rocket className="w-4 h-4" /> START IN UNDER 60 SECONDS
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Ready To Turn Your Channel Into An Empire?
          </h2>
          <p className="text-sm sm:text-base text-[#D4C3EC] max-w-xl mx-auto mb-8 leading-relaxed">
            Book your first cinema shoot, claim a free test edit cut, or interview your dedicated growth manager today.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button 
              onClick={() => onOpenModal({ service: 'all' })}
              className="btn-primary text-base py-4 px-9 font-bold"
            >
              Book Discovery Call <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="https://wa.me/919876543210?text=Hi%20PULAA%E2%88%9E!%20I%20am%20an%20influencer%20interested%20in%20your%20editing%20and%20shoot%20services." 
              target="_blank" 
              rel="noreferrer"
              className="btn-secondary text-base py-4 px-8 font-semibold"
            >
              <MessageCircle className="w-5 h-5 text-[#B8F500]" /> WhatsApp Creative Director
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
