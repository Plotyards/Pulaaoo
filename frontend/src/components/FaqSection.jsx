import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';

const FAQS = [
  {
    q: 'Is the Social Media Manager really free for creators?',
    a: 'Yes! Creators can hire a dedicated Social Media Manager for free on Pulaaoo. Your manager helps you grow by handling scripting, trend & topic searching, and bringing brand & creator collaborations.'
  },
  {
    q: 'What is included in Reel Editing and how fast is delivery?',
    a: 'Share your Google Drive raw footage link right from your Creator Dashboard. Our editors turn it into a polished 9:16 vertical reel (up to 1 min) with kinetic captions, sound design, and color grading. You can choose 24-hour standard delivery or 12-hour express delivery.'
  },
  {
    q: 'Why are service rates hidden before login?',
    a: 'Transparent rates for Reel Editing, Videography, and other production services unlock immediately once you create your free creator profile or submit your query.'
  },
  {
    q: 'Where is the Videographer service available right now?',
    a: 'Currently, our 1-day Videographer shoot service is available across Delhi NCR (New Delhi, Gurugram, Noida, Faridabad, and Ghaziabad).'
  },
  {
    q: 'How can a video editor join Working with Pulaaoo?',
    a: 'Any editor who wants to work with Pulaaoo can sign up in the Working with Pulaaoo portal, build their editor profile, complete the one-time onboarding payout, and start accepting incoming creator reel projects.'
  },
  {
    q: 'How does payment and invoicing work in India?',
    a: 'We accept all standard Indian payment methods: UPI (Google Pay, PhonePe, Paytm, BHIM), Debit & Credit Cards, and Net Banking. You receive an instant order confirmation, unique Order ID, and a downloadable Tax Invoice / Receipt.'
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
