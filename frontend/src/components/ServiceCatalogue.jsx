import React, { useState } from 'react';
import { 
  Scissors, TrendingUp, Search, Megaphone, 
  FileEdit, Camera, Check, ArrowRight, Eye, Sparkles, Shield, Lock 
} from 'lucide-react';
import { ServiceCatalogueSkeleton } from './Skeleton';

export default function ServiceCatalogue({
  services = [],
  hasCreatorProfile = false,
  onSelectService,
  onViewDetail,
  onOpenAuth
}) {
  const [activeTab, setActiveTab] = useState('all');

  const getServiceIcon = (id) => {
    switch (id) {
      case 'reel-editing':
        return <Scissors className="w-6 h-6 text-[#B8F500]" />;
      case 'social-media-manager':
        return <TrendingUp className="w-6 h-6 text-[#B8F500]" />;
      case 'seo':
        return <Search className="w-6 h-6 text-[#B8F500]" />;
      case 'marketing':
        return <Megaphone className="w-6 h-6 text-[#B8F500]" />;
      case 'content-scripting':
        return <FileEdit className="w-6 h-6 text-[#B8F500]" />;
      case 'videographer':
        return <Camera className="w-6 h-6 text-[#B8F500]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#B8F500]" />;
    }
  };

  const filteredServices = services.filter(s => {
    if (activeTab === 'all') return true;
    if (activeTab === 'video') return s.category === 'video' || s.category === 'production';
    if (activeTab === 'strategy') return s.category === 'strategy' || s.category === 'growth' || s.category === 'marketing';
    if (activeTab === 'writing') return s.category === 'writing';
    return true;
  });

  return (
    <section id="services" className="py-20 bg-[#140124] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono font-bold text-[#B8F500] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ONE MARKETPLACE • EVERY CREATOR NEED</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Creator Services Catalogue
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#D4C3EC] leading-relaxed">
            Free to join, zero monthly membership fee. Discover the exact service you need, review transparent deliverables, and pay per booking.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Services (6)' },
              { id: 'video', label: 'Editing & Video Shoots' },
              { id: 'strategy', label: 'SMM, SEO & Marketing' },
              { id: 'writing', label: 'Scripting & Hooks' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#B8F500] text-[#140124] shadow-md shadow-[#B8F500]/20'
                    : 'bg-[#260542] text-[#D4C3EC] border border-[#450F73] hover:border-[#B8F500]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Services Grid (Dark Mode Skeleton while loading) */}
        {services.length === 0 ? (
          <ServiceCatalogueSkeleton count={6} />
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isHighlight = service.serviceId === 'reel-editing' || service.serviceId === 'social-media-manager';

            return (
              <div 
                key={service._id || service.serviceId}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all duration-300 group ${
                  isHighlight 
                    ? 'bg-gradient-to-b from-[#260542] to-[#1D0233] border-2 border-[#B8F500]/60 shadow-2xl hover:border-[#B8F500]' 
                    : 'bg-[#1D0233] border border-[#450F73] hover:border-[#5E189B]'
                }`}
              >
                {/* Top Badge (hide any ₹ rates until logged in) */}
                {service.badge && (
                  <div className="absolute -top-3.5 left-6">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-[#B8F500] text-[#140124] shadow-md">
                      {hasCreatorProfile
                        ? service.badge
                        : (service.serviceId === 'social-media-manager'
                            ? '100% FREE • GROWTH MANAGER'
                            : 'UNLOCK RATE AFTER SIGNUP')}
                    </span>
                  </div>
                )}

                <div>
                  {/* Service Header: Icon + Turnaround */}
                  <div className="flex items-start justify-between mb-4 pt-2">
                    <div className="w-12 h-12 rounded-2xl bg-[#140124] border border-[#450F73] flex items-center justify-center group-hover:scale-105 transition-transform">
                      {getServiceIcon(service.serviceId)}
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-[#140124] text-[#D4C3EC] border border-[#450F73]/80">
                      ⏱ {service.turnaround}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#B8F500] transition-colors mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#9E88BD] font-medium mb-4 line-clamp-2">
                    {service.tagline || service.description}
                  </p>

                  {/* Pricing Box (Only shown after creator creates profile) */}
                  {hasCreatorProfile ? (
                    <div className="p-3.5 rounded-2xl bg-[#140124]/90 border border-[#450F73]/80 mb-5">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <span className="text-2xl sm:text-3xl font-mono font-extrabold text-[#B8F500]">
                            ₹{service.price}
                          </span>
                          <span className="text-[11px] text-[#D4C3EC] ml-2 font-medium">
                            {service.pricingType === 'one_time_lifetime' 
                              ? 'One-Time Lifetime' 
                              : (service.pricingNote || 'Per booking')}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-[#9E88BD]">
                          {service.revisions}
                        </span>
                      </div>

                      {service.serviceId === 'social-media-manager' && (
                        <p className="text-[10px] font-mono text-[#B8F500] font-bold mt-1 tracking-tight">
                          ✓ NOT A SUBSCRIPTION • ONE-TIME AUDIT & ROADMAP
                        </p>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenAuth}
                      className="w-full text-left p-3.5 rounded-2xl bg-[#140124]/90 border border-[#5E189B] hover:border-[#B8F500] mb-5 transition-colors group/lock"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#B8F500]">
                          <Lock className="w-3.5 h-3.5" />
                          Create Profile to Unlock Pricing
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#D4C3EC] group-hover/lock:translate-x-1 transition-transform" />
                      </div>
                      <p className="text-[10px] text-[#9E88BD] mt-1">
                        Free creator account • {service.revisions}
                      </p>
                    </button>
                  )}

                  {/* Key Deliverables Snapshot */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] font-mono uppercase text-[#9E88BD] block font-semibold">
                      Deliverables:
                    </span>
                    {service.deliverables && service.deliverables.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#D4C3EC]">
                        <Check className="w-3.5 h-3.5 text-[#B8F500] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">
                          {hasCreatorProfile ? item : item.replace(/\s*\(₹[^)]+\)/g, '').replace(/₹\d[\d,]*/g, '').trim()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-[#450F73]/50">
                  <button
                    onClick={() => onViewDetail(service)}
                    className="py-2.5 px-3 rounded-xl bg-[#260542] hover:bg-[#340859] border border-[#5E189B] text-xs font-semibold text-[#D4C3EC] hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Scope</span>
                  </button>

                  <button
                    onClick={() => (hasCreatorProfile ? onSelectService(service) : onOpenAuth())}
                    className="py-2.5 px-3 rounded-xl bg-[#B8F500] hover:bg-[#c9ff1a] text-[#140124] text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md hover:scale-[1.02]"
                  >
                    <span>{hasCreatorProfile ? 'Book Now' : 'Unlock & Book'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        )}

        {/* Transparent Guarantee Pill */}
        <div className="mt-14 max-w-2xl mx-auto p-4 rounded-2xl bg-[#260542]/60 border border-[#5E189B] text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <Shield className="w-5 h-5 text-[#B8F500] shrink-0" />
          <p className="text-xs text-[#D4C3EC]">
            <strong className="text-white">Pulaaoo Product Promise:</strong> We provide transparent deliverables, professional turnaround, and verified revisions. We never sell fake bots or guarantee algorithmic virality.
          </p>
        </div>

      </div>
    </section>
  );
}
