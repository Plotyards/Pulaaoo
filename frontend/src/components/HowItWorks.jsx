import React from 'react';
import { 
  Compass, UserPlus, Layers, FileSpreadsheet, CreditCard, CheckCircle, ArrowRight 
} from 'lucide-react';

export default function HowItWorks({ onStartJourney }) {
  const steps = [
    {
      num: '01',
      title: 'Visit Pulaaoo',
      desc: 'Browse clear service cards with visible prices and scopes. No mandatory membership fee.',
      icon: <Compass className="w-5 h-5 text-[#B8F500]" />
    },
    {
      num: '02',
      title: 'Register Free',
      desc: 'Quick email/phone onboarding. Set up your creator category, social links, and goals.',
      icon: <UserPlus className="w-5 h-5 text-[#B8F500]" />
    },
    {
      num: '03',
      title: 'Choose Service',
      desc: 'Select from Reel Editing (₹500), Lifetime SMM (₹999), SEO, Marketing, Scripting, or Shoots.',
      icon: <Layers className="w-5 h-5 text-[#B8F500]" />
    },
    {
      num: '04',
      title: 'Submit Brief',
      desc: 'Paste your Drive/Dropbox footage link, select goals, target audience, and style instructions.',
      icon: <FileSpreadsheet className="w-5 h-5 text-[#B8F500]" />
    },
    {
      num: '05',
      title: 'Pay & Confirm',
      desc: 'Secure checkout with UPI, Cards, or Net Banking. Instant unique Order ID and invoice.',
      icon: <CreditCard className="w-5 h-5 text-[#B8F500]" />
    },
    {
      num: '06',
      title: 'Track & Receive',
      desc: 'Follow live 7-stage order status, exchange clarifications with the team, and download final masters.',
      icon: <CheckCircle className="w-5 h-5 text-[#B8F500]" />
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#1D0233] relative border-y border-[#450F73]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono font-bold text-[#B8F500] mb-3">
            <span>THE CREATOR JOURNEY</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            From Zero to Creator in 6 Steps
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#D4C3EC]">
            Designed mobile-first. Transparent from the moment you explore until your finished content is published.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="bg-[#140124] border border-[#450F73] rounded-3xl p-6 relative hover:border-[#B8F500]/60 transition-all group"
            >
              {/* Step Number & Icon */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-3xl font-extrabold text-[#450F73] group-hover:text-[#B8F500] transition-colors">
                  {step.num}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#260542] border border-[#5E189B] flex items-center justify-center">
                  {step.icon}
                </div>
              </div>

              {/* Title & Desc */}
              <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#D4C3EC] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="mt-14 text-center">
          <button
            onClick={onStartJourney}
            className="btn-primary py-3.5 px-8 text-base font-bold shadow-xl inline-flex items-center gap-2"
          >
            <span>Start Your Creator Journey</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
