import React from 'react';
import { X, CheckCircle2, Clock, RotateCcw, AlertCircle, ArrowRight, Sparkles, FileText, Lock } from 'lucide-react';

export default function ServiceDetailModal({ service, isOpen, onClose, onBookNow, hasCreatorProfile = false, onOpenAuth }) {
  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-6 sm:p-8 relative shadow-2xl my-8 text-white animate-fadeIn"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#140124] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Badge & Title */}
        <div className="mb-4">
          {service.badge && (
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#B8F500] text-[#140124] mb-3">
              {hasCreatorProfile
                ? service.badge
                : (service.serviceId === 'social-media-manager'
                    ? '100% FREE • GROWTH MANAGER'
                    : 'UNLOCK RATE AFTER SIGNUP')}
            </span>
          )}
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            {service.title}
          </h2>
          <p className="text-sm text-[#D4C3EC] mt-1 font-medium">
            {service.tagline || service.description}
          </p>
        </div>

        {/* Price & Turnaround Snapshot Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#140124] border border-[#450F73] mb-6">
          <div>
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Price</span>
            {hasCreatorProfile ? (
              <>
                <span className="text-xl sm:text-2xl font-mono font-extrabold text-[#B8F500]">
                  ₹{service.price}
                </span>
                <span className="text-[10px] text-[#D4C3EC] block">
                  {service.pricingType === 'one_time_lifetime' ? 'One-time Lifetime' : (service.pricingNote || 'Per booking')}
                </span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1 text-sm font-mono font-bold text-[#B8F500] mt-1">
                  <Lock className="w-3.5 h-3.5" /> Locked
                </span>
                <span className="text-[10px] text-[#D4C3EC] block">
                  Create profile to view
                </span>
              </>
            )}
          </div>

          <div>
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Turnaround</span>
            <div className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-white mt-0.5">
              <Clock className="w-4 h-4 text-[#B8F500]" />
              <span>{service.turnaround || '48 Hours'}</span>
            </div>
            <span className="text-[10px] text-[#D4C3EC] block">Rapid delivery</span>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Revisions</span>
            <div className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-white mt-0.5">
              <RotateCcw className="w-4 h-4 text-[#B8F500]" />
              <span>{service.revisions || '2 Free Revisions'}</span>
            </div>
            <span className="text-[10px] text-[#D4C3EC] block">Satisfaction guaranteed</span>
          </div>
        </div>

        {/* Lifetime Notice Alert if SMM */}
        {service.serviceId === 'social-media-manager' && hasCreatorProfile && (
          <div className="mb-6 p-4 rounded-xl bg-[#260542] border-2 border-[#B8F500]/50 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#B8F500] shrink-0 mt-0.5" />
            <div className="text-xs text-[#D4C3EC] leading-relaxed">
              <strong className="text-white block mb-0.5 font-bold uppercase tracking-wider text-[11px] text-[#B8F500]">
                Important Pricing Rule: One-Time Lifetime Access
              </strong>
              This ₹999 plan is strictly a <span className="text-white font-semibold">one-time purchase</span> for your complete 360° account analysis, 30-day roadmap, and viral hook library. <span className="underline">There is NO recurring monthly subscription</span>.
            </div>
          </div>
        )}

        <div className="space-y-6 max-h-[45vh] overflow-y-auto pr-2 custom-scrollbar">
          {/* Deliverables */}
          <div>
            <h4 className="text-xs font-mono font-bold tracking-wider text-[#B8F500] uppercase mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> What Is Included (Deliverables)
            </h4>
            <ul className="space-y-2">
              {service.deliverables && service.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D4C3EC] bg-[#260542]/50 p-2.5 rounded-xl border border-[#450F73]/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8F500] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inputs Required */}
          <div>
            <h4 className="text-xs font-mono font-bold tracking-wider text-[#D4C3EC] uppercase mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#B8F500]" /> Inputs You Need To Provide
            </h4>
            <ul className="space-y-2">
              {service.inputsRequired && service.inputsRequired.map((input, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9E88BD] bg-[#140124] p-2.5 rounded-xl border border-[#450F73]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5E189B] mt-1.5 shrink-0" />
                  <span>{input}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div>
              <h4 className="text-xs font-mono font-bold tracking-wider text-[#D4C3EC] uppercase mb-3">
                Frequently Asked Questions
              </h4>
              <div className="space-y-2.5">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-[#140124] p-3 rounded-xl border border-[#450F73]">
                    <div className="text-xs font-bold text-white mb-1">Q: {faq.q}</div>
                    <div className="text-xs text-[#D4C3EC] leading-relaxed">A: {faq.a}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTA Footer */}
        <div className="mt-8 pt-4 border-t border-[#450F73] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">
              {hasCreatorProfile ? 'Ready to order?' : 'Creator Profile Required'}
            </span>
            {hasCreatorProfile ? (
              <>
                <span className="text-lg font-mono font-bold text-[#B8F500]">₹{service.price}</span>
                <span className="text-xs text-[#D4C3EC] ml-2">No hidden platform fees</span>
              </>
            ) : (
              <span className="text-xs font-mono font-bold text-[#B8F500]">
                Create your free profile to unlock pricing
              </span>
            )}
          </div>

          <button
            onClick={() => {
              onClose();
              if (hasCreatorProfile) {
                onBookNow(service);
              } else if (onOpenAuth) {
                onOpenAuth();
              }
            }}
            className="w-full sm:w-auto btn-primary py-3 px-6 text-sm font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <span>{hasCreatorProfile ? 'Book This Service Now' : 'Create Profile & Unlock'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
