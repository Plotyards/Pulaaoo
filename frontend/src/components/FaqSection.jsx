import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How does the 48-hour video editing turnaround work?',
    a: 'Once you upload your raw clips to your dedicated Google Drive or Frame.io folder, your assigned editing pod immediately begins work. You receive the complete color-graded, sound-designed cut within 48 hours. If you need any tweaks, revisions are turned around in under 24 hours.'
  },
  {
    q: 'Can I book a shoot crew in my city on short notice?',
    a: 'Yes! We have standing cinema camera kits and seasoned DPs on standby in Mumbai, Delhi-NCR, Bengaluru, Hyderabad, Goa, and Dubai. We typically require 48 to 72 hours notice to coordinate gear and call sheets, but emergency 24-hour crew dispatch is available for urgent creator shoots.'
  },
  {
    q: 'How do you interview and vet the Social Media Managers?',
    a: 'Only the top 1% of applicants make it into the PULAA guild. Every manager must demonstrate verifiable proof of scaling creator accounts, deep knowledge of short-form audio trends, scriptwriting chops, and experience negotiating brand deals. You also get a 1-on-1 interview call with them before finalizing.'
  },
  {
    q: 'Why "No AI Slop"? What\'s wrong with automated AI video generators?',
    a: 'AI auto-clippers place generic emojis on every word and miss comedic pauses, dramatic tension, and cultural nuances. Viewers can spot AI-generated edits within 1.5 seconds and swipe away immediately. Our human editors craft custom foley, deliberate comedic cuts, and strategic visual hooks that keep audiences hooked.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="py-20 bg-[#160127] border-t border-[#450F73]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-14">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">Frequently Asked Questions</h2>
          <p className="text-xs font-mono text-[#9E88BD] mt-2">Everything you need to know about partnering with PULAA∞</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div 
              key={i}
              onClick={() => toggle(i)}
              className="faq-item pulaa-card p-5 cursor-pointer transition-all"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-base text-white">{faq.q}</h4>
                <ChevronDown 
                  className={`w-5 h-5 text-[#B8F500] transition-transform duration-200 ${openIndex === i ? 'rotate-180' : 'rotate-0'}`} 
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

      </div>
    </section>
  );
}
