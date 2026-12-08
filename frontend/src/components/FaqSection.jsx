import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';

const FAQS = [
  {
    q: 'Is the ₹999 Social Media Manager plan a monthly subscription?',
    a: 'NO. This is strictly a one-time purchase with lifetime access. You receive a comprehensive 360° account audit, a custom 30-day content pillar roadmap, profile optimization blueprint, and 50+ viral hook templates. There is no recurring fee or subscription trap. Ongoing 1-on-1 human daily posting is available separately as an optional retainer.'
  },
  {
    q: 'What is included in the ₹500 Reel Editing offer?',
    a: 'For ₹500 per reel, you submit up to 5 minutes of raw footage via Google Drive or Dropbox. Our editors turn it into one polished, high-retention 9:16 vertical video (30-60s) complete with animated kinetic captions, sound design, hook retention pacing, color grading, and export in 1080p/4K MP4 within 24-48 hours.'
  },
  {
    q: 'How do revisions work if I want changes to my video?',
    a: 'Every video edit includes 2 free revision rounds within 48 hours of delivery. Minor adjustments such as caption rephrasing, background music swaps, and trim timing are handled with priority turnaround in under 24 hours.'
  },
  {
    q: 'Do you guarantee follower count or virality?',
    a: 'No, and we are proud to be transparent about this. Algorithms depend on audience behavior and watch time. We guarantee cinema-grade retention, dynamic hooks, professional sound, and data-backed content strategy — but we never promise fake bot numbers or guaranteed virality.'
  },
  {
    q: 'How does payment and invoicing work in India?',
    a: 'We accept all standard Indian payment methods: UPI (Google Pay, PhonePe, Paytm, BHIM), Debit & Credit Cards, and Net Banking. You receive an instant order confirmation, unique Order ID, and a downloadable Tax Invoice / Receipt for your records.'
  },
  {
    q: 'Can I book camera crews and videographers for in-person shoots?',
    a: 'Yes! We dispatch cinema camera operators equipped with Sony FX3 / A7S III 4K rigs, wireless lav mics, and studio lighting in Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, and Chennai.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faqs" className="py-20 bg-[#160127] border-t border-[#450F73]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono font-bold text-[#B8F500] mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>TRANSPARENT CREATOR FAQ</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">Frequently Asked Questions</h2>
          <p className="text-xs font-mono text-[#9E88BD] mt-2">Clear answers to your pricing, delivery, and revision questions.</p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, i) => (
            <div 
              key={i}
              onClick={() => toggle(i)}
              className="faq-item pulaa-card p-5 cursor-pointer transition-all border border-[#450F73] hover:border-[#B8F500]/50"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-base text-white">{faq.q}</h4>
                <ChevronDown 
                  className={`w-5 h-5 text-[#B8F500] transition-transform duration-200 shrink-0 ml-3 ${openIndex === i ? 'rotate-180' : 'rotate-0'}`} 
                />
              </div>
              {openIndex === i && (
                <div className="mt-3 pt-3 border-t border-[#450F73] text-xs text-[#D4C3EC] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Product Principle Banner (Slide 14) */}
        <div className="mt-12 p-4 rounded-2xl bg-[#260542]/70 border border-[#5E189B] text-center flex items-center justify-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#B8F500] shrink-0" />
          <span className="text-xs text-[#D4C3EC]">
            <strong className="text-white">Pulaaoo Core Principle:</strong> Transparent deliverables and guidance — never fake virality promises.
          </span>
        </div>

      </div>
    </section>
  );
}
