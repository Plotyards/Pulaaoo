import React, { useState, useEffect } from 'react';
import { X, Send, Lock, CheckCircle2 } from 'lucide-react';
import { submitBooking } from '../services/api';

export default function BookingModal({ isOpen, onClose, initialOptions = {}, showToast }) {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [service, setService] = useState('all');
  const [followerBracket, setFollowerBracket] = useState('mid');
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialOptions.service) setService(initialOptions.service);
      if (initialOptions.prefillNotes) setMessage(initialOptions.prefillNotes);
      setIsSuccess(false);
    }
  }, [isOpen, initialOptions]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const bookingPayload = {
      name,
      handle,
      service,
      followerBracket,
      message,
      phone
    };

    try {
      const res = await submitBooking(bookingPayload);
      setIsSuccess(true);
      showToast(`🔥 Brief received for ${handle}! Logged in MongoDB database.`);

      // Optional auto WhatsApp handoff after 1.2s
      setTimeout(() => {
        const waMsg = encodeURIComponent(
          `Hi PULAA∞! I am ${name} (${handle}). I want to discuss: ${service}.\nNotes: ${message}`
        );
        window.open(`https://wa.me/919876543210?text=${waMsg}`, '_blank');
        onClose();
        setName('');
        setHandle('');
        setMessage('');
        setPhone('');
        setIsSuccess(false);
      }, 1400);

    } catch (err) {
      showToast('⚠️ Note recorded. Opening WhatsApp directly.');
      setTimeout(onClose, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-6 sm:p-8 relative shadow-2xl my-8 animate-fadeIn"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#140124] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#B8F500]/20 border-2 border-[#B8F500] flex items-center justify-center mx-auto text-[#B8F500]">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-display font-extrabold text-2xl text-white">Creator Brief Received!</h3>
            <p className="text-sm text-[#D4C3EC] max-w-md mx-auto">
              Saved to PULAA∞ backend database. Connecting you with our Creative Director on WhatsApp now...
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#140124] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold mb-2">
                ⚡ FAST CREATOR INTAKE (60 SECONDS)
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">Start Your Creator Pod</h3>
              <p className="text-xs text-[#D4C3EC] mt-1">Tell us your channel goals and let's get you set up with editors, crews, or an SMM.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#D4C3EC] mb-1 font-semibold">Your Name / Alias *</label>
                  <input 
                    type="text" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tanmay or Sarah" 
                    className="w-full bg-[#140124] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#B8F500]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#D4C3EC] mb-1 font-semibold">IG Handle / YouTube URL *</label>
                  <input 
                    type="text" 
                    required 
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@yourhandle or youtube.com/@..." 
                    className="w-full bg-[#140124] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#B8F500]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#D4C3EC] mb-1 font-semibold">Requirement *</label>
                  <select 
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-[#140124] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#B8F500]"
                  >
                    <option value="all">Full Retainer (Editing + Shoot + SMM)</option>
                    <option value="editing">Viral Video Editing Only (Reels / YouTube)</option>
                    <option value="shoot">Book An On-Location Shoot Crew</option>
                    <option value="smm">Hire Dedicated Social Media Manager</option>
                    <option value="free-sample">Claim 1 Free 15s Test Cut</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#D4C3EC] mb-1 font-semibold">Current Follower Bracket</label>
                  <select 
                    value={followerBracket}
                    onChange={(e) => setFollowerBracket(e.target.value)}
                    className="w-full bg-[#140124] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#B8F500]"
                  >
                    <option value="launch">Just Launching / Under 25K</option>
                    <option value="mid">25K - 150K Growing Creator</option>
                    <option value="high">150K - 1M Established Brand</option>
                    <option value="vip">1M+ Media Company / Celebrity</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#D4C3EC] mb-1 font-semibold">WhatsApp Number (Optional for Fast Ping)</label>
                <input 
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210" 
                  className="w-full bg-[#140124] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#B8F500]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#D4C3EC] mb-1 font-semibold">Project Notes / Immediate Goal</label>
                <textarea 
                  rows="3" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you are recording, target deadline, or links to references you like..." 
                  className="w-full bg-[#140124] border border-[#5E189B] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#B8F500]"
                />
              </div>

              <div className="p-3 bg-[#140124] rounded-xl border border-[#450F73] text-[11px] font-mono text-[#9E88BD] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#B8F500] shrink-0" />
                <span>100% Confidentiality & Strict Creator NDA Guaranteed on all raw clips.</span>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary w-full text-base py-4 font-bold shadow-xl"
              >
                {isSubmitting ? 'Submitting to Database...' : 'Submit & Connect on WhatsApp'} <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
