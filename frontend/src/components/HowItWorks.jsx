import React from 'react';
import {
  Sparkles,
  UserPlus,
  UserCheck,
  Scissors,
  Camera,
  FileEdit,
  TrendingUp,
  Handshake,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const SIMPLE_STEPS = [
  {
    num: '01',
    title: 'Want to Become a Content Creator?',
    desc: 'Have ideas, skills, or a passion to create? You do not need to figure out cameras, editing, or algorithms alone.',
    icon: Sparkles
  },
  {
    num: '02',
    title: 'Signup at Pulaaoo',
    desc: 'Create your free creator account in 30 seconds. Share your niche, platform, and growth goal — zero monthly fee.',
    icon: UserPlus
  },
  {
    num: '03',
    title: 'Get Your Social Media Manager',
    desc: 'Right after signup, you get a dedicated Free Social Media Manager who guides and handles your complete growth system.',
    icon: UserCheck,
    highlight: true
  }
];

const MANAGER_HANDLES = [
  {
    title: 'Editing',
    desc: 'High-retention reels & video cuts coordinated smoothly.',
    icon: Scissors
  },
  {
    title: 'Videography',
    desc: 'Shoot planning, direction & videographer crew support.',
    icon: Camera
  },
  {
    title: 'Scripting',
    desc: 'Viral hooks, storytelling & ready-to-shoot content scripts.',
    icon: FileEdit
  },
  {
    title: 'Optimisation',
    desc: 'SEO, captions, posting rhythm & retention optimisation.',
    icon: TrendingUp
  },
  {
    title: 'Paid Collaboration',
    desc: 'Brand outreach, creator collabs & paid partnership management.',
    icon: Handshake
  }
];

export default function HowItWorks({ onStartJourney }) {
  return (
    <section
      id="how-it-works"
      className="py-20 bg-[#1D0233] relative border-y border-[#450F73]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono font-bold text-[#B8F500] mb-3">
            <span>PULAAOO KA SIMPLE SYSTEM</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            One Simple System to{' '}
            <span className="text-gradient-lime">Grow as a Creator</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#D4C3EC] leading-relaxed">
            No confusing packages. No running after 5 different freelancers. Just signup and let
            your <strong className="text-[#B8F500]">Social Media Manager</strong> handle the rest.
          </p>
        </div>

        {/* 3-Step Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 relative">
          {SIMPLE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className={`rounded-3xl p-6 sm:p-7 relative transition-all group ${
                  step.highlight
                    ? 'bg-gradient-to-b from-[#260542] to-[#140124] border-2 border-[#B8F500] shadow-2xl shadow-[#B8F500]/10'
                    : 'bg-[#140124] border border-[#450F73] hover:border-[#B8F500]/60'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-mono text-3xl font-extrabold transition-colors ${
                      step.highlight
                        ? 'text-[#B8F500]'
                        : 'text-[#450F73] group-hover:text-[#B8F500]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${
                      step.highlight
                        ? 'bg-[#B8F500] text-[#140124] border-[#B8F500]'
                        : 'bg-[#260542] text-[#B8F500] border-[#5E189B]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-display font-bold text-xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#D4C3EC] leading-relaxed">{step.desc}</p>

                {/* Desktop Connector Arrow */}
                {idx < SIMPLE_STEPS.length - 1 && (
                  <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#260542] border border-[#B8F500]/60 items-center justify-center text-[#B8F500] shadow-lg">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Everything Your Manager Handles */}
        <div className="rounded-3xl bg-[#140124] border-2 border-[#5E189B] p-6 sm:p-8 shadow-xl">
          <div className="text-center max-w-2xl mx-auto mb-7">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#B8F500] uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>After You Get Your Social Media Manager</span>
            </div>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Everything Is Handled by Your Manager
            </h3>
            <p className="mt-2 text-sm text-[#D4C3EC]">
              You focus on being the creator — your manager coordinates the complete pipeline:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MANAGER_HANDLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#1D0233] border border-[#450F73] hover:border-[#B8F500]/60 p-4 text-center transition-all group"
                >
                  <div className="w-11 h-11 mx-auto mb-3 rounded-xl bg-[#260542] border border-[#5E189B] group-hover:border-[#B8F500] flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5 text-[#B8F500]" />
                  </div>
                  <div className="font-display font-bold text-sm text-white group-hover:text-[#B8F500] transition-colors mb-1">
                    {item.title}
                  </div>
                  <p className="text-xs text-[#9E88BD] leading-snug">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* CTA Bar */}
          <div className="mt-8 text-center">
            <button
              onClick={onStartJourney}
              className="btn-primary btn-shimmer py-3.5 px-8 text-sm sm:text-base font-bold shadow-xl inline-flex items-center gap-2"
            >
              <UserCheck className="w-5 h-5" />
              <span>Signup &amp; Get Your Free Social Media Manager</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
