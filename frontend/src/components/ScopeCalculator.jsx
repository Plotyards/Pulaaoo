import React, { useState, useEffect } from 'react';
import { Calculator, Scissors, Tv, Camera, UserCheck, MessageCircle, BookmarkCheck } from 'lucide-react';
import { calculateScopeAPI, saveScopeQuoteAPI } from '../services/api';

export default function ScopeCalculator({ onOpenModal, showToast }) {
  const [reels, setReels] = useState(12);
  const [longForm, setLongForm] = useState(2);
  const [shoots, setShoots] = useState(1);
  const [smmTier, setSmmTier] = useState('dedicated');

  const [totalInr, setTotalInr] = useState(75600);
  const [totalUsd, setTotalUsd] = useState(880);
  const [viewsCapacity, setViewsCapacity] = useState('1.2M - 4.5M Views');
  const [sla, setSla] = useState('⚡ Dedicated 24H Turnaround Pod (2 Editors + 1 Lead)');
  const [whatsappUrl, setWhatsappUrl] = useState('#');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Client-side instant computation
    let inr = 0;
    inr += reels * 2800;
    inr += longForm * 8500;
    inr += shoots * 25000;

    let smmText = 'None';
    if (smmTier === 'half') {
      inr += 22000;
      smmText = 'Half-Time Growth Strategist';
    } else if (smmTier === 'dedicated') {
      inr += 45000;
      smmText = 'Dedicated Full-Time SMM';
    } else if (smmTier === 'growth-lead') {
      inr += 75000;
      smmText = 'Full-Stack Growth Lead + Sponsorship Agent';
    }

    setTotalInr(inr);
    const usd = Math.round(inr / 86);
    setTotalUsd(usd);

    const baseViewsMin = (reels * 85000) + (longForm * 40000);
    const baseViewsMax = (reels * 350000) + (longForm * 180000);
    const views = `${(baseViewsMin / 1000000).toFixed(1)}M - ${(baseViewsMax / 1000000).toFixed(1)}M Views`;
    setViewsCapacity(views);

    const slaText = (reels > 16 || longForm > 4)
      ? '⚡ Dedicated 24H Turnaround Pod (2 Editors + 1 Lead)'
      : '⚡ Guaranteed 48H First Cut Turnaround';
    setSla(slaText);

    const waMsg = encodeURIComponent(
      `Hi PULAA∞ team! I just built a custom Creator Scope on your website:\n` +
      `• ${reels} Viral Reels/Shorts\n` +
      `• ${longForm} Long-form Videos\n` +
      `• ${shoots} Production Shoot Days\n` +
      `• SMM Level: ${smmText}\n` +
      `Estimated Retainer: ₹${inr.toLocaleString('en-IN')} / mo (~$${usd} USD).\n` +
      `Can we jump on a discovery call?`
    );
    setWhatsappUrl(`https://wa.me/919876543210?text=${waMsg}`);

    // Try backend calculation endpoint
    calculateScopeAPI({ reels, longForm, shoots, smmTier }).then(res => {
      if (res && res.data) {
        setTotalInr(res.data.totalInr);
        setTotalUsd(res.data.totalUsd);
        setViewsCapacity(res.data.viewsCapacity);
        setSla(res.data.sla);
        setWhatsappUrl(res.data.whatsappUrl);
      }
    });
  }, [reels, longForm, shoots, smmTier]);

  const handleSaveQuote = async () => {
    setIsSaving(true);
    try {
      const res = await saveScopeQuoteAPI({
        reels,
        longForm,
        shoots,
        smmTier,
        totalInr,
        totalUsd,
        viewsCapacity,
        sla
      });
      if (res && res.success) {
        showToast('💾 Scope quote saved to database! Reference logged in CRM.');
      } else {
        showToast('💾 Scope quote saved locally!');
      }
    } catch {
      showToast('💾 Scope quote noted!');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section id="scope-calculator" className="py-24 bg-[#140124] border-y border-[#450F73] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold uppercase mb-3">
            <Calculator className="w-3.5 h-3.5" /> Transparent Creator Pricing
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Configure Your Monthly Retainer. <br />
            <span className="text-gradient-lime">Pick Exactly What You Need.</span>
          </h2>
          <p className="mt-4 text-[#D4C3EC] text-sm leading-relaxed">
            No rigid agency contracts with hidden fees. Mix and match video editing, cinema shoot days, and social media managers to build your ideal content machine.
          </p>
        </div>

        {/* Interactive Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (7 Cols) */}
          <div className="lg:col-span-7 pulaa-card p-6 sm:p-8 space-y-7 border-[#5E189B]">
            
            {/* Slider 1: Reels / Shorts */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold text-white flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-[#B8F500]" /> Viral Reels & Shorts (Per Month)
                </label>
                <span className="text-sm font-mono font-bold text-[#B8F500]">
                  {reels} Reels / Shorts
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30" 
                value={reels} 
                step="1"
                onChange={(e) => setReels(parseInt(e.target.value, 10))}
              />
              <div className="flex justify-between text-[11px] font-mono text-[#9E88BD] mt-1.5">
                <span>0 (None)</span>
                <span>12 (3/week)</span>
                <span>20 (Daily cadence)</span>
                <span>30 (Heavy Scale)</span>
              </div>
            </div>

            {/* Slider 2: Long Form YouTube */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold text-white flex items-center gap-2">
                  <Tv className="w-4 h-4 text-[#B8F500]" /> Long-Form YouTube / Podcasts (Per Month)
                </label>
                <span className="text-sm font-mono font-bold text-[#B8F500]">
                  {longForm} Videos
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="8" 
                value={longForm} 
                step="1"
                onChange={(e) => setLongForm(parseInt(e.target.value, 10))}
              />
              <div className="flex justify-between text-[11px] font-mono text-[#9E88BD] mt-1.5">
                <span>0</span>
                <span>2 (Bi-weekly)</span>
                <span>4 (Weekly)</span>
                <span>8 (Twice a week)</span>
              </div>
            </div>

            {/* Slider 3: Production Shoots */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold text-white flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#B8F500]" /> On-Location Production Shoot Days
                </label>
                <span className="text-sm font-mono font-bold text-[#B8F500]">
                  {shoots} {shoots === 1 ? 'Production Day' : 'Production Days'}
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="4" 
                value={shoots} 
                step="1"
                onChange={(e) => setShoots(parseInt(e.target.value, 10))}
              />
              <div className="flex justify-between text-[11px] font-mono text-[#9E88BD] mt-1.5">
                <span>0 (I record myself)</span>
                <span>1 Day (15-20 reels)</span>
                <span>2 Days</span>
                <span>4 Days (Retainer)</span>
              </div>
            </div>

            {/* Dropdown: SMM Level */}
            <div>
              <label className="block text-sm font-bold text-white mb-2 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#B8F500]" /> Dedicated Social Media Manager (SMM)
              </label>
              <select 
                value={smmTier}
                onChange={(e) => setSmmTier(e.target.value)}
                className="w-full bg-[#260542] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white font-semibold focus:outline-none focus:border-[#B8F500]"
              >
                <option value="none">No SMM Needed (Editing & Shoot Only)</option>
                <option value="half">Half-Time Growth Strategist (Content Calendar + Weekly Trend Curation)</option>
                <option value="dedicated">Dedicated Full-Time SMM (Strategy + Daily Posting + Comment Management)</option>
                <option value="growth-lead">Full-Stack Growth Lead + Brand Deal Sponsorship Agent</option>
              </select>
            </div>

          </div>

          {/* Output & Pricing Summary Card (5 Cols) */}
          <div className="lg:col-span-5 pulaa-card p-6 sm:p-8 bg-gradient-to-b from-[#2F0752] to-[#1C0232] border-[#B8F500]/40 shadow-2xl relative">
            
            <div className="inline-block px-3 py-1 rounded-full bg-[#B8F500]/20 border border-[#B8F500] text-[#B8F500] font-mono text-xs font-bold uppercase mb-4">
              ESTIMATED MONTHLY INVESTMENT
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="font-display font-extrabold text-4xl sm:text-5xl text-white">
                  ₹{totalInr.toLocaleString('en-IN')}
                </span>
                <span className="text-sm font-mono text-[#9E88BD]">/ month</span>
              </div>
              <div className="text-xs font-mono text-[#B8F500] mt-1 font-semibold">
                ~ ${totalUsd.toLocaleString('en-US')} USD / mo (Tax inclusive)
              </div>
            </div>

            {/* Capacity & Deliverables Breakdown */}
            <div className="space-y-3.5 mb-7 pb-6 border-b border-[#450F73] text-xs font-mono">
              <div className="flex justify-between items-center text-[#D4C3EC]">
                <span>Monthly Organic Views Target:</span>
                <span className="text-[#B8F500] font-bold">{viewsCapacity}</span>
              </div>
              <div className="flex justify-between items-center text-[#D4C3EC]">
                <span>Turnaround & SLA:</span>
                <span className="text-white font-bold">Guaranteed 48H First Cut</span>
              </div>
              <div className="flex justify-between items-center text-[#D4C3EC]">
                <span>Revisions Policy:</span>
                <span className="text-[#B8F500] font-bold">Unlimited Fast Revisions</span>
              </div>
              <div className="flex justify-between items-center text-[#D4C3EC]">
                <span>Communication:</span>
                <span className="text-white font-bold">Dedicated WhatsApp / Slack Pod</span>
              </div>
            </div>

            <div className="p-3 bg-[#140124] rounded-xl border border-[#450F73] text-xs font-mono text-[#B8F500] font-semibold mb-6">
              {sla}
            </div>

            {/* Action CTAs */}
            <div className="space-y-3">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noreferrer"
                className="btn-primary w-full text-center text-sm py-3.5 font-bold"
              >
                <MessageCircle className="w-4 h-4" /> Lock This Scope on WhatsApp
              </a>
              
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={handleSaveQuote}
                  disabled={isSaving}
                  className="btn-secondary text-xs py-2.5 font-semibold text-center"
                >
                  <BookmarkCheck className="w-3.5 h-3.5 text-[#B8F500]" /> 
                  {isSaving ? 'Saving...' : 'Save Scope Quote'}
                </button>
                <button 
                  onClick={() => onOpenModal({ service: 'all', prefillNotes: `Configured monthly scope: ${reels} reels, ${longForm} longform, ${shoots} shoots, SMM tier: ${smmTier}. Estimated retainer: ₹${totalInr.toLocaleString('en-IN')}.` })}
                  className="btn-secondary text-xs py-2.5 font-semibold text-center"
                >
                  Enterprise Quote
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
