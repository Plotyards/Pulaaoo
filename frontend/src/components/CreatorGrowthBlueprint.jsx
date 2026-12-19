import React, { useState } from 'react';
import {
  Compass,
  PenTool,
  TrendingUp,
  Handshake,
  UserCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Bot,
  Target,
  ShieldCheck
} from 'lucide-react';

const GROWTH_STAGES = [
  {
    id: 'clarity',
    step: '01',
    tabLabel: '01 · Niche & Clarity',
    title: 'Find Your Niche & Clear Positioning',
    outcome: 'Strong First Impression',
    icon: Compass,
    summary:
      'Most creators stay stuck because their profile confuses new visitors. Build a sharp identity so people know why to follow you in 3 seconds.',
    selfActions: [
      'Pick 1 core topic and 2–3 repeatable content pillars',
      'Rewrite your bio around who you help & what value you bring',
      'Study 5 winning creators in your niche for format inspiration'
    ],
    smmSupport: [
      'Free 360° profile audit with clear fix checklist',
      'Niche & audience positioning tailored to your strengths',
      'Content pillar blueprint built for Instagram & YouTube'
    ]
  },
  {
    id: 'consistency',
    step: '02',
    tabLabel: '02 · Hooks & Rhythm',
    title: 'Master Hooks, Scripts & Consistency',
    outcome: '3x More Consistent',
    icon: PenTool,
    summary:
      'Going viral starts with the first 3 seconds. Turn random ideas into a simple, burnout-free weekly system you can actually stick to.',
    selfActions: [
      'Keep a running idea bank of audience questions & myths',
      'Open every reel with a strong visual or curiosity hook',
      'Batch-record 3–4 short videos in one session every week'
    ],
    smmSupport: [
      'Weekly trending topics & viral hook research for free',
      'Ready-to-shoot reel scripting & storytelling structure',
      'Realistic posting schedule matched to your routine'
    ]
  },
  {
    id: 'reach',
    step: '03',
    tabLabel: '03 · Reach & Retention',
    title: 'Turn Views Into Loyal Followers',
    outcome: 'Higher Organic Reach',
    icon: TrendingUp,
    summary:
      'Views only matter when viewers stay, save, and follow. Focus on watch time, searchability, and genuine community conversations.',
    selfActions: [
      'Cut slow intros and keep pacing tight for higher retention',
      'Reply to every comment in the first hour to spark momentum',
      'Track saves & shares to double down on what already works'
    ],
    smmSupport: [
      'Retention & hook feedback on your recent uploads',
      'SEO keyword, caption & discoverability guidance',
      'Weekly growth check-ins on what to repeat or drop'
    ]
  },
  {
    id: 'scale',
    step: '04',
    tabLabel: '04 · Collabs & Scale',
    title: 'Grow With Collabs & Smart Delegation',
    outcome: 'Brand-Ready Growth',
    icon: Handshake,
    summary:
      'Once your rhythm clicks, grow faster by borrowing trusted audiences and delegating heavy editing or shoots only when you need them.',
    selfActions: [
      'Collaborate with creators in adjacent niches each month',
      'Build a simple media kit showcasing your audience & best reels',
      'Spend your energy on camera presence, ideas & community'
    ],
    smmSupport: [
      'Creator & brand collaboration outreach guidance',
      'Growth roadmap for reaching your next follower milestone',
      'Optional human editor & shoot support only when you choose'
    ]
  }
];

export default function CreatorGrowthBlueprint({
  hasCreatorProfile = false,
  onScrollToFreeSmm,
  onOpenAICoach,
  onOpenAuth
}) {
  const [selectedStageId, setSelectedStageId] = useState('all');

  const visibleStages =
    selectedStageId === 'all'
      ? GROWTH_STAGES
      : GROWTH_STAGES.filter((stage) => stage.id === selectedStageId);

  return (
    <section
      id="creator-growth"
      className="py-20 bg-[#140124] relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-[#5E189B]/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono font-bold text-[#B8F500] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>YOUR PERSONAL CREATOR GROWTH ASSISTANT</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            How You Can{' '}
            <span className="text-gradient-lime">Grow Yourself as a Creator</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#D4C3EC] leading-relaxed">
            This isn&apos;t just a place to order edits. Pulaaoo is built to guide your{' '}
            <strong className="text-white">complete creator journey</strong> — starting with a{' '}
            <strong className="text-[#B8F500]">Free Social Media Manager</strong> who helps you
            plan, grow, and stay consistent step by step.
          </p>

          {/* Interactive Stage Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              type="button"
              onClick={() => setSelectedStageId('all')}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all ${
                selectedStageId === 'all'
                  ? 'bg-[#B8F500] text-[#140124] shadow-md shadow-[#B8F500]/20'
                  : 'bg-[#260542] text-[#D4C3EC] border border-[#450F73] hover:border-[#B8F500]/50'
              }`}
            >
              Full Growth Roadmap (4 Steps)
            </button>
            {GROWTH_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageId(stage.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all ${
                  selectedStageId === stage.id
                    ? 'bg-[#B8F500] text-[#140124] shadow-md shadow-[#B8F500]/20'
                    : 'bg-[#260542] text-[#D4C3EC] border border-[#450F73] hover:border-[#B8F500]/50'
                }`}
              >
                {stage.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Growth Roadmap Cards */}
        <div
          className={`grid grid-cols-1 ${
            selectedStageId === 'all' ? 'md:grid-cols-2' : 'max-w-3xl mx-auto'
          } gap-6 mb-12`}
        >
          {visibleStages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.id}
                className="rounded-3xl bg-gradient-to-b from-[#260542]/90 to-[#1D0233] border border-[#5E189B] hover:border-[#B8F500]/70 p-6 sm:p-7 transition-all duration-300 shadow-xl flex flex-col justify-between group"
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#140124] border border-[#450F73] group-hover:border-[#B8F500]/60 flex items-center justify-center transition-colors">
                        <Icon className="w-6 h-6 text-[#B8F500]" />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-widest text-[#9E88BD] uppercase">
                        Stage {stage.step}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#B8F500]/10 border border-[#B8F500]/40 text-[10px] font-mono font-bold text-[#B8F500] uppercase whitespace-nowrap">
                      {stage.outcome}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#B8F500] transition-colors mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#D4C3EC] leading-relaxed mb-5">
                    {stage.summary}
                  </p>

                  {/* Two-column Practical Guide */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* What You Can Do */}
                    <div className="rounded-2xl bg-[#140124]/85 border border-[#450F73] p-4">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-white uppercase tracking-wider mb-3">
                        <Target className="w-3.5 h-3.5 text-[#D4C3EC]" />
                        <span>How You Grow</span>
                      </div>
                      <ul className="space-y-2">
                        {stage.selfActions.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#D4C3EC] leading-snug"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9E88BD] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* How Your Free SMM Helps */}
                    <div className="rounded-2xl bg-[#140124]/95 border border-[#B8F500]/40 p-4">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#B8F500] uppercase tracking-wider mb-3">
                        <UserCheck className="w-3.5 h-3.5 text-[#B8F500]" />
                        <span>Free SMM Assists You</span>
                      </div>
                      <ul className="space-y-2">
                        {stage.smmSupport.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-white leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#B8F500] mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Focus CTA Banner: Hire Free Social Media Manager */}
        <div className="rounded-3xl bg-gradient-to-r from-[#260542] via-[#1D0233] to-[#260542] border-2 border-[#B8F500] p-6 sm:p-10 shadow-2xl shadow-[#B8F500]/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-3 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B8F500] text-[#140124] text-[10px] font-mono font-extrabold uppercase tracking-wider">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Main Focus • 100% Free to Start</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Don&apos;t Figure It Out Alone —{' '}
                <span className="text-[#B8F500]">Hire Your Free Social Media Manager</span>
              </h3>
              <p className="text-sm sm:text-base text-[#D4C3EC] leading-relaxed">
                Get a dedicated growth partner matched to your niche to help with content ideas,
                viral hooks, audits, and collaborations — completely free.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-mono text-[#9E88BD] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#B8F500] shrink-0" />
                <span>Real human guidance • Zero forced packages • Free creator roadmap</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={onScrollToFreeSmm || onOpenAuth}
                className="btn-primary btn-shimmer py-3.5 px-7 text-sm sm:text-base font-bold flex items-center justify-center gap-2 shadow-xl whitespace-nowrap"
              >
                <UserCheck className="w-5 h-5" />
                <span>Hire Free Social Media Manager</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {onOpenAICoach && (
                <button
                  type="button"
                  onClick={onOpenAICoach}
                  className="py-3 px-6 rounded-full bg-[#140124] hover:bg-[#340859] border border-[#5E189B] hover:border-[#B8F500] text-xs sm:text-sm font-mono font-bold text-white flex items-center justify-center gap-2 transition-all whitespace-nowrap"
                >
                  <Bot className="w-4 h-4 text-[#B8F500]" />
                  <span>Ask AI Growth Coach</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
