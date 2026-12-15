import React, { useState, useEffect } from 'react';
import {
  Scissors, CheckCircle2, ShieldCheck, ArrowRight, ArrowLeft,
  Briefcase, ExternalLink, Clock, Sparkles, LogOut, Send, UserCheck,
  TrendingUp, Video
} from 'lucide-react';
import {
  registerEditorAPI,
  fetchEditorProfileAPI,
  fetchEditorWorkPoolAPI,
  claimOrderAsEditorAPI,
  deliverOrderAsEditorAPI
} from '../services/api';
import { openRazorpayCheckout } from '../utils/razorpay';

const ROLE_CONFIG = {
  editor: {
    id: 'editor',
    shortLabel: 'Editor',
    title: 'Video Editor',
    icon: Scissors,
    toolsLabel: 'Editing Software',
    toolsOptions: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut', 'Final Cut Pro'],
    defaultTools: ['Premiere Pro', 'After Effects'],
    skillOptions: ['Reel Editing', 'Kinetic Captions', 'Sound Design', 'Color Grading', 'Motion Graphics'],
    defaultSkills: ['Reel Editing', 'Kinetic Captions', 'Sound Design'],
    portfolioLabel: 'Portfolio / Showreel Drive Link',
    emailPlaceholder: 'editor@gmail.com',
    bioPlaceholder: 'Tell creators about your editing style and turnaround speed...'
  },
  digital_marketer: {
    id: 'digital_marketer',
    shortLabel: 'Digital Marketer',
    title: 'Digital Marketer',
    icon: TrendingUp,
    toolsLabel: 'Marketing Platforms & Tools',
    toolsOptions: ['Meta Ads Manager', 'Google Ads', 'Instagram Growth', 'YouTube Studio', 'Canva / Analytics'],
    defaultTools: ['Meta Ads Manager', 'Instagram Growth'],
    skillOptions: ['Paid Ads & ROAS', 'Reel Growth Strategy', 'Creator SEO', 'Funnel & Lead Gen', 'Social Media Management'],
    defaultSkills: ['Paid Ads & ROAS', 'Reel Growth Strategy', 'Social Media Management'],
    portfolioLabel: 'Case Studies / Campaign Portfolio Link',
    emailPlaceholder: 'marketer@gmail.com',
    bioPlaceholder: 'Tell creators about your growth results, campaigns, and niche expertise...'
  },
  videographer: {
    id: 'videographer',
    shortLabel: 'Videographer',
    title: 'Videographer',
    icon: Video,
    toolsLabel: 'Camera & Gear Setup',
    toolsOptions: ['Sony Alpha / FX3', 'Canon R5 / R6', 'DJI Gimbal / Ronin', 'Drone / 4K', 'Studio Lighting & Mic'],
    defaultTools: ['Sony Alpha / FX3', 'DJI Gimbal / Ronin'],
    skillOptions: ['Reel & Short-Form Shoots', 'Brand Commercials', 'Event Coverage', 'Podcast Setup', 'Lighting & Framing'],
    defaultSkills: ['Reel & Short-Form Shoots', 'Brand Commercials', 'Lighting & Framing'],
    portfolioLabel: 'Shoot Showreel / Drive Link',
    emailPlaceholder: 'videographer@gmail.com',
    bioPlaceholder: 'Tell creators about your camera gear, shoot style, and city availability...'
  }
};

export default function WorkingWithPulaaoo({ showToast, onBackToMain }) {
  const [editor, setEditor] = useState(() => {
    try {
      const saved = localStorage.getItem('pulaaoo_editor');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Signup & ₹999 One-Time Payout State
  const [step, setStep] = useState(1); // 1: Profile Form, 2: ₹999 One-Time Payout
  const [loginEmail, setLoginEmail] = useState('');
  const [showExistingLogin, setShowExistingLogin] = useState(false);

  const [selectedRole, setSelectedRole] = useState('editor');
  const activeRole = ROLE_CONFIG[selectedRole];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Delhi NCR');
  const [experience, setExperience] = useState('1-3 Years');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [bio, setBio] = useState('');
  const [selectedSoftware, setSelectedSoftware] = useState(ROLE_CONFIG.editor.defaultTools);
  const [selectedSkills, setSelectedSkills] = useState(ROLE_CONFIG.editor.defaultSkills);

  const handleRoleChange = (roleId) => {
    const cfg = ROLE_CONFIG[roleId];
    if (!cfg) return;
    setSelectedRole(roleId);
    setSelectedSoftware(cfg.defaultTools);
    setSelectedSkills(cfg.defaultSkills);
  };

  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiApp, setUpiApp] = useState('gpay');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Active Editor Work Pool State
  const [workPool, setWorkPool] = useState([]);
  const [loadingPool, setLoadingPool] = useState(false);
  const [deliveringOrderId, setDeliveringOrderId] = useState(null);
  const [deliverUrl, setDeliverUrl] = useState('');

  const loadWorkPool = async () => {
    setLoadingPool(true);
    const res = await fetchEditorWorkPoolAPI();
    if (res?.success) {
      setWorkPool(res.data || []);
    }
    setLoadingPool(false);
  };

  useEffect(() => {
    if (editor?.onboardingFeePaid) {
      loadWorkPool();
    }
  }, [editor]);

  const toggleItem = (list, setList, item) => {
    if (list.includes(item)) {
      if (list.length > 1) setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleExistingLogin = async (e) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    setIsSubmitting(true);
    const res = await fetchEditorProfileAPI(loginEmail.trim());
    setIsSubmitting(false);
    if (res?.success && res.data) {
      setEditor(res.data);
      try {
        localStorage.setItem('pulaaoo_editor', JSON.stringify(res.data));
      } catch {}
      showToast(`Welcome back, ${res.data.name}!`);
    } else {
      showToast(res?.message || 'No editor profile found with this email');
    }
  };

  const handleProfileNext = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      showToast('Please enter your full name and email');
      return;
    }
    setStep(2);
  };

  const handlePayAndActivate = async () => {
    setIsSubmitting(true);
    try {
      const paymentDetails = await openRazorpayCheckout({
        amount: 999,
        description: `Working with Pulaaoo — ${activeRole.title} Onboarding (₹999)`,
        prefill: {
          name: name.trim(),
          email: email.trim(),
          contact: phone.trim()
        },
        notes: {
          type: 'editor_onboarding',
          role: activeRole.id,
          email: email.trim().toLowerCase()
        }
      });

      const res = await registerEditorAPI({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city,
        role: activeRole.id,
        roleLabel: activeRole.title,
        experience,
        portfolioUrl: portfolioUrl.trim(),
        bio: bio.trim(),
        software: selectedSoftware,
        skills: selectedSkills,
        paymentMethod: `Razorpay (${paymentMethod})`,
        razorpayOrderId: paymentDetails.razorpayOrderId,
        razorpayPaymentId: paymentDetails.razorpayPaymentId,
        razorpaySignature: paymentDetails.razorpaySignature
      });

      if (res?.success && res.data) {
        setEditor(res.data);
        try {
          localStorage.setItem('pulaaoo_editor', JSON.stringify(res.data));
        } catch {}
        showToast(`₹999 One-Time Payout verified! Your Pulaaoo ${activeRole.title} Profile is now active.`);
      } else {
        showToast(res?.message || 'Could not complete partner registration');
      }
    } catch (err) {
      showToast(err?.message === 'Payment cancelled' ? 'Payment cancelled' : (err?.message || 'Registration failed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClaimOrder = async (orderId) => {
    const res = await claimOrderAsEditorAPI(orderId, editor);
    if (res?.success) {
      showToast(`Order #${orderId} accepted! You can now edit and submit the final reel.`);
      loadWorkPool();
    } else {
      showToast(res?.message || 'Could not accept order');
    }
  };

  const handleDeliverOrder = async (orderId) => {
    if (!deliverUrl.trim()) {
      showToast('Please paste the final edited reel link');
      return;
    }
    const res = await deliverOrderAsEditorAPI(orderId, {
      editorName: editor.name,
      editorEmail: editor.email,
      deliverableUrl: deliverUrl.trim()
    });
    if (res?.success) {
      showToast(`Order #${orderId} delivered to creator!`);
      setDeliveringOrderId(null);
      setDeliverUrl('');
      loadWorkPool();
    } else {
      showToast(res?.message || 'Could not deliver order');
    }
  };

  const handleEditorLogout = () => {
    setEditor(null);
    setStep(1);
    try {
      localStorage.removeItem('pulaaoo_editor');
    } catch {}
    showToast('Signed out of Editor Portal');
  };

  return (
    <div className="min-h-screen bg-[#140124] text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B8F500]/15 border border-[#B8F500]/50 text-[11px] font-mono font-bold text-[#B8F500] mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>WORKING WITH PULAAOO • TALENT NETWORK</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              {editor?.onboardingFeePaid
                ? `${editor.roleLabel || 'Partner'} Work Portal`
                : `Join Pulaaoo as a ${activeRole.title}`}
            </h1>
            <p className="text-sm text-[#D4C3EC] mt-1">
              {editor?.onboardingFeePaid
                ? 'Accept incoming creator orders, collaborate, and deliver directly on Pulaaoo.'
                : 'Create your partner profile, complete your onboarding, and start working on Pulaaoo creator projects.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {editor?.onboardingFeePaid && (
              <button
                onClick={handleEditorLogout}
                className="py-2 px-4 rounded-xl bg-[#1D0233] border border-[#450F73] hover:border-red-400 text-xs font-mono text-[#D4C3EC] hover:text-red-300 flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Editor Sign Out</span>
              </button>
            )}
            <button
              onClick={onBackToMain}
              className="py-2 px-4 rounded-xl bg-[#260542] border border-[#5E189B] text-xs font-mono text-[#B8F500] hover:bg-[#340859]"
            >
              Back to Marketplace
            </button>
          </div>
        </div>

        {/* IF NOT REGISTERED / NOT PAID YET */}
        {!editor?.onboardingFeePaid ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Card */}
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#260542] via-[#1D0233] to-[#140124] border-2 border-[#B8F500]/60 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <span className="badge-lime text-[10px]">EDITOR NETWORK</span>
                <span className="font-mono text-xs font-extrabold text-[#B8F500]">
                  {step === 2 ? '₹999 ONE-TIME' : 'VERIFIED PARTNER'}
                </span>
              </div>

              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Why Work With Pulaaoo?
                </h2>
                <p className="text-xs text-[#D4C3EC] mt-2 leading-relaxed">
                  Creators come to Pulaaoo every day with raw Drive footage for 12-hour and 24-hour reels. Create your editor profile and complete onboarding to unlock direct access to Pulaaoo’s editing work pool.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  'One-time onboarding payout — zero monthly commissions or renewal fees',
                  'Consistent reel editing orders from verified creators',
                  'Clear Google Drive raw footage & creator briefs',
                  'Direct work tracking inside your Editor Portal'
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#D4C3EC]">
                    <CheckCircle2 className="w-4 h-4 text-[#B8F500] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#450F73]">
                <button
                  type="button"
                  onClick={() => setShowExistingLogin(!showExistingLogin)}
                  className="text-xs font-mono text-[#B8F500] underline"
                >
                  {showExistingLogin ? 'New Editor? Create Profile' : 'Already an Active Editor? Sign in with Email'}
                </button>

                {showExistingLogin && (
                  <form onSubmit={handleExistingLogin} className="mt-3 flex gap-2">
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="kabir.editor@pulaaoo.in"
                      className="flex-1 bg-[#140124] border border-[#5E189B] rounded-xl px-3 py-2 text-xs text-white outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary px-4 py-2 text-xs font-bold"
                    >
                      Open
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Form / Payout Card */}
            <div className="lg:col-span-7 rounded-3xl bg-[#1D0233] border border-[#5E189B] p-6 sm:p-8">
              {/* Step Indicator */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${step === 1 ? 'bg-[#B8F500] text-[#140124]' : 'bg-[#260542] text-[#D4C3EC]'}`}>
                  1. {activeRole.shortLabel} Profile
                </div>
                <div className="h-px flex-1 bg-[#450F73]" />
                <div className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${step === 2 ? 'bg-[#B8F500] text-[#140124]' : 'bg-[#260542] text-[#D4C3EC]'}`}>
                  2. One-Time Payout
                </div>
              </div>

              {step === 1 ? (
                <form onSubmit={handleProfileNext} className="space-y-4">
                  {/* Role Selector */}
                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] block mb-2">Select Your Role *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {Object.values(ROLE_CONFIG).map((roleItem) => {
                        const RoleIcon = roleItem.icon;
                        const isSelected = selectedRole === roleItem.id;
                        return (
                          <button
                            key={roleItem.id}
                            type="button"
                            onClick={() => handleRoleChange(roleItem.id)}
                            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                              isSelected
                                ? 'bg-[#B8F500] text-[#140124] border-[#B8F500] shadow-md'
                                : 'bg-[#140124] text-[#D4C3EC] border-[#450F73] hover:border-[#B8F500]/60'
                            }`}
                          >
                            <RoleIcon className="w-4 h-4 shrink-0" />
                            <span>{roleItem.shortLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rohan Verma"
                        className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={activeRole.emailPlaceholder}
                        className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98..."
                        className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Experience</label>
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                      >
                        <option value="0-1 Year">0-1 Year</option>
                        <option value="1-3 Years">1-3 Years</option>
                        <option value="3-5 Years">3-5 Years</option>
                        <option value="5+ Years">5+ Years</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">{activeRole.portfolioLabel}</label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://drive.google.com/drive/folders/..."
                      className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1.5">{activeRole.toolsLabel}</label>
                    <div className="flex flex-wrap gap-2">
                      {activeRole.toolsOptions.map((sw) => {
                        const active = selectedSoftware.includes(sw);
                        return (
                          <button
                            key={sw}
                            type="button"
                            onClick={() => toggleItem(selectedSoftware, setSelectedSoftware, sw)}
                            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border ${
                              active ? 'bg-[#B8F500] text-[#140124] border-[#B8F500] font-bold' : 'bg-[#140124] text-[#D4C3EC] border-[#450F73]'
                            }`}
                          >
                            {sw}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1.5">Specialties</label>
                    <div className="flex flex-wrap gap-2">
                      {activeRole.skillOptions.map((sk) => {
                        const active = selectedSkills.includes(sk);
                        return (
                          <button
                            key={sk}
                            type="button"
                            onClick={() => toggleItem(selectedSkills, setSelectedSkills, sk)}
                            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border ${
                              active ? 'bg-[#B8F500]/20 text-[#B8F500] border-[#B8F500] font-bold' : 'bg-[#140124] text-[#D4C3EC] border-[#450F73]'
                            }`}
                          >
                            {sk}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] block mb-1">Short Bio</label>
                    <textarea
                      rows={2}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder={activeRole.bioPlaceholder}
                      className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2 text-sm text-white outline-none resize-none"
                    />
                  </div>

                  <button type="submit" className="w-full btn-primary py-3 font-bold text-sm flex items-center justify-center gap-2">
                    <span>Continue to Onboarding Payout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#D4C3EC]">Working with Pulaaoo — {activeRole.title} Onboarding</span>
                      <span className="font-mono font-bold text-white">₹999</span>
                    </div>
                    <div className="text-xs text-[#9E88BD]">
                      {activeRole.shortLabel}: <strong className="text-white">{name}</strong> ({email})
                    </div>
                    <div className="border-t border-[#450F73] pt-3 flex items-baseline justify-between">
                      <div>
                        <span className="text-xs font-mono uppercase text-[#9E88BD] block">One-Time Payout</span>
                        <span className="text-[10px] text-[#D4C3EC]">Lifetime access to Pulaaoo creator work pool</span>
                      </div>
                      <span className="text-3xl font-mono font-extrabold text-[#B8F500]">₹999</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#140124] border border-[#450F73] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono text-[#B8F500] uppercase block font-bold">
                        Secured by Razorpay Live Checkout
                      </span>
                      <span className="text-[11px] text-[#D4C3EC]">
                        Pay ₹999 via UPI (GPay, PhonePe, Paytm), Cards, or NetBanking
                      </span>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-[#B8F500] shrink-0" />
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="py-3 px-4 rounded-xl bg-[#140124] border border-[#450F73] text-xs font-semibold text-[#D4C3EC] flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handlePayAndActivate}
                      className="flex-1 btn-primary py-3 font-bold text-sm flex items-center justify-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>{isSubmitting ? 'Processing ₹999...' : 'Pay ₹999 One-Time & Start Working'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ACTIVE EDITOR WORKSPACE */
          <div className="space-y-8">
            {/* Verified Editor Profile Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-[#260542] via-[#1D0233] to-[#260542] border-2 border-[#B8F500]/60 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#B8F500] text-[#140124] font-display font-extrabold text-xl flex items-center justify-center shrink-0">
                  {editor.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">{editor.name}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#B8F500]/15 border border-[#B8F500]/50 text-[10px] font-mono font-bold text-[#B8F500]">
                      VERIFIED EDITOR • ₹999 PAID
                    </span>
                  </div>
                  <p className="text-xs text-[#D4C3EC] mt-1">
                    {editor.email} • {editor.city} • {editor.experience}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(editor.software || []).map((sw) => (
                      <span key={sw} className="px-2 py-0.5 rounded bg-[#140124] border border-[#450F73] text-[10px] font-mono text-[#B8F500]">
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#140124] border border-[#450F73] text-center min-w-[140px]">
                <span className="text-[10px] font-mono text-[#9E88BD] uppercase block">Reels Delivered</span>
                <span className="text-2xl font-mono font-extrabold text-[#B8F500]">{editor.completedReels || 0}</span>
              </div>
            </div>

            {/* Incoming Reel Editing Work Pool */}
            <div className="rounded-3xl bg-[#1D0233] border border-[#450F73] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-white flex items-center gap-2">
                    <Scissors className="w-5 h-5 text-[#B8F500]" />
                    <span>Pulaaoo Editor Work Pool</span>
                  </h3>
                  <p className="text-xs text-[#D4C3EC] mt-0.5">
                    Accept creator reel editing orders below and upload your final edited link.
                  </p>
                </div>
                <button
                  onClick={loadWorkPool}
                  className="px-3 py-1.5 rounded-xl bg-[#140124] border border-[#5E189B] text-xs font-mono text-[#B8F500] hover:bg-[#260542]"
                >
                  Refresh Work
                </button>
              </div>

              {loadingPool ? (
                <div className="text-center py-10 text-xs font-mono text-[#9E88BD]">Loading work pool...</div>
              ) : workPool.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-[#450F73] rounded-2xl space-y-2">
                  <Sparkles className="w-8 h-8 text-[#5E189B] mx-auto" />
                  <p className="text-sm font-bold text-white">No active reel orders in the pool right now</p>
                  <p className="text-xs text-[#9E88BD]">New creator reel orders will appear here automatically.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {workPool.map((order) => {
                    const isMine = order.assignedTo?.email?.toLowerCase() === editor.email.toLowerCase();
                    const isDelivering = deliveringOrderId === order.orderId;

                    return (
                      <div key={order._id || order.orderId} className="p-5 rounded-2xl bg-[#140124] border border-[#450F73] flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-[#B8F500]">{order.orderId}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#260542] border border-[#5E189B] text-white uppercase">
                              {order.status.replace('_', ' ')}
                            </span>
                          </div>

                          <h4 className="font-display font-bold text-base text-white">{order.serviceTitle}</h4>
                          <p className="text-xs text-[#9E88BD]">
                            Creator: <strong className="text-[#D4C3EC]">{order.creatorName}</strong> ({order.creatorHandle || order.creatorEmail})
                          </p>

                          {order.brief?.deliveryTiming && (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#B8F500]/10 border border-[#B8F500]/30 text-[11px] font-mono text-[#B8F500]">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Turnaround: {order.brief.deliveryTiming === '12h' ? '12 Hours Express' : '24 Hours Standard'}</span>
                            </div>
                          )}

                          {order.brief?.footageUrl && (
                            <a
                              href={order.brief.footageUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-1.5 text-xs text-[#B8F500] hover:underline break-all"
                            >
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              <span>Open Creator Raw Drive Footage</span>
                            </a>
                          )}

                          {order.brief?.instructions && (
                            <p className="text-xs text-[#D4C3EC] bg-[#1D0233] p-2.5 rounded-xl border border-[#450F73]">
                              "{order.brief.instructions}"
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#450F73]/50 space-y-2">
                          {order.status === 'delivered' || order.status === 'completed' ? (
                            <div className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Delivered</span>
                            </div>
                          ) : !isMine && order.status === 'order_confirmed' ? (
                            <button
                              onClick={() => handleClaimOrder(order.orderId)}
                              className="w-full btn-primary py-2 text-xs font-bold flex items-center justify-center gap-1.5"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>Accept & Start Editing</span>
                            </button>
                          ) : isDelivering ? (
                            <div className="space-y-2">
                              <input
                                type="url"
                                value={deliverUrl}
                                onChange={(e) => setDeliverUrl(e.target.value)}
                                placeholder="Paste final edited reel Drive link..."
                                className="w-full bg-[#1D0233] border border-[#B8F500] rounded-xl px-3 py-2 text-xs text-white outline-none"
                              />
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleDeliverOrder(order.orderId)}
                                  className="flex-1 btn-primary py-2 text-xs font-bold flex items-center justify-center gap-1"
                                >
                                  <Send className="w-3.5 h-3.5" />
                                  <span>Submit Final Reel</span>
                                </button>
                                <button
                                  onClick={() => setDeliveringOrderId(null)}
                                  className="px-3 py-2 rounded-xl bg-[#260542] text-xs text-[#D4C3EC]"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeliveringOrderId(order.orderId)}
                              className="w-full py-2 px-3 rounded-xl bg-[#B8F500]/15 border border-[#B8F500] text-xs font-mono font-bold text-[#B8F500] hover:bg-[#B8F500] hover:text-[#140124] transition-all"
                            >
                              Upload Edited Reel Link
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
