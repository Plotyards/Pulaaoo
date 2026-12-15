import React, { useState } from 'react';
import { X, Mail, KeyRound, Shield, CheckCircle2, ArrowLeft } from 'lucide-react';
import { sendGmailOtpAPI, verifyGmailOtpAPI } from '../services/api';
import { TEST_ACCOUNTS } from '../config/testAccounts';

export default function AuthModal({ isOpen, onClose, onAuthSuccess, onSwitchTestAccount, showToast }) {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [step, setStep] = useState('email'); // 'email' or 'otp'
  const [selectedRole, setSelectedRole] = useState('Creator'); // 'Creator', 'Operations Manager', 'Service Provider', 'Super Admin'

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');
  const [sentViaSmtp, setSentViaSmtp] = useState(false);

  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [category, setCategory] = useState('YouTuber');
  const [handle, setHandle] = useState('');
  const [channelUrl, setChannelUrl] = useState('');
  const [goals, setGoals] = useState('Scale audience & outsource high-retention video editing');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const resetModalState = () => {
    setStep('email');
    setOtp('');
    setDevOtpHint('');
    setSentViaSmtp(false);
  };

  const handleClose = () => {
    resetModalState();
    onClose();
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast('Please enter a valid Gmail address');
      return;
    }
    if (mode === 'register' && !name.trim()) {
      showToast('Please enter your full name');
      return;
    }

    setLoading(true);
    try {
      const res = await sendGmailOtpAPI({
        email: email.trim(),
        name: name.trim() || email.split('@')[0],
        role: 'Creator',
        mode
      });
      if (res && res.success) {
        setStep('otp');
        setSentViaSmtp(Boolean(res.sentViaSmtp));
        setDevOtpHint(res.devOtp || '');
        showToast(res.sentViaSmtp ? `6-digit OTP sent to ${email}` : '6-digit OTP generated (see preview)');
      } else {
        if (res?.code === 'ACCOUNT_NOT_FOUND') {
          setMode('register');
        } else if (res?.code === 'ACCOUNT_EXISTS') {
          setMode('login');
        }
        showToast(res?.message || 'Could not send OTP');
      }
    } catch {
      showToast('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp.trim())) {
      showToast('Please enter the 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const res = await verifyGmailOtpAPI({
        email: email.trim(),
        otp: otp.trim(),
        name: name.trim() || email.split('@')[0],
        phone,
        city,
        category,
        handle: handle ? (handle.startsWith('@') ? handle : `@${handle}`) : `@${(name || email.split('@')[0]).toLowerCase().replace(/\s+/g, '')}`,
        channelUrl,
        goals,
        role: 'Creator',
        mode
      });

      if (res && res.success) {
        showToast(`🎉 ${res.message}`);
        onAuthSuccess(res.data, { roleType: res.roleType, adminRole: res.adminRole });
        handleClose();
      } else {
        showToast(res?.message || 'Invalid OTP');
      }
    } catch {
      showToast('OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div onClick={handleClose} className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#1D0233] border-2 border-[#5E189B] rounded-2xl sm:rounded-3xl p-5 sm:p-8 relative shadow-2xl my-4 sm:my-8 text-white animate-fadeIn max-h-[92dvh] overflow-y-auto custom-scrollbar"
      >
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#140124] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Tab Toggle: Sign In / Register */}
        <div className="flex p-1 rounded-2xl bg-[#140124] border border-[#450F73] mt-7 sm:mt-1 mb-5 max-w-xs mx-auto">
          <button
            type="button"
            onClick={() => { setMode('login'); resetModalState(); }}
            className={`flex-1 py-2 text-xs font-mono font-bold rounded-xl transition-all ${
              mode === 'login' ? 'bg-[#B8F500] text-[#140124]' : 'text-[#D4C3EC]'
            }`}
          >
            Gmail Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setSelectedRole('Creator'); resetModalState(); }}
            className={`flex-1 py-2 text-xs font-mono font-bold rounded-xl transition-all ${
              mode === 'register' ? 'bg-[#B8F500] text-[#140124]' : 'text-[#D4C3EC]'
            }`}
          >
            Free Register
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-5">
          <h3 className="font-display font-extrabold text-2xl text-white flex items-center justify-center gap-2">
            <Mail className="w-6 h-6 text-[#B8F500]" />
            <span>{step === 'otp' ? 'Enter 6-Digit Gmail OTP' : mode === 'register' ? 'Create Free Creator Account' : 'Sign In with Gmail OTP'}</span>
          </h3>
          <p className="text-xs text-[#D4C3EC] mt-1">
            {step === 'otp'
              ? `We sent a 6-digit verification code to ${email}`
              : 'Enter your Gmail to receive a 6-digit OTP. Order & status notifications go directly to your mail.'}
          </p>
        </div>

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#9E88BD] outline-none"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={mode === 'login' ? 'sm:col-span-2' : ''}>
                <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">
                  Gmail Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#9E88BD] outline-none"
                />
              </div>

              {mode === 'register' && (
                <div>
                  <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">
                    Mobile (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#9E88BD] outline-none"
                  />
                </div>
              )}
            </div>

            {mode === 'register' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">City</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                    >
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Pune">Pune</option>
                      <option value="Kolkata">Kolkata</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Other">Other City</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">Creator Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                    >
                      <option value="YouTuber">YouTuber</option>
                      <option value="Instagrammer">Instagrammer</option>
                      <option value="Educator">Educator & Coach</option>
                      <option value="Fitness & Health">Fitness & Health</option>
                      <option value="Tech & Gaming">Tech & Gaming</option>
                      <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
                      <option value="Podcaster">Podcaster</option>
                      <option value="Realtor">Realtor</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">Social Handle</label>
                    <input
                      type="text"
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="@yourhandle"
                      className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#9E88BD] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">Channel / Profile URL</label>
                    <input
                      type="url"
                      value={channelUrl}
                      onChange={(e) => setChannelUrl(e.target.value)}
                      placeholder="https://instagram.com/..."
                      className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#9E88BD] outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 btn-primary py-3 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{loading ? 'Sending 6-Digit OTP...' : 'Send 6-Digit OTP to Gmail'}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            {!sentViaSmtp && devOtpHint && (
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/50 text-xs text-amber-200">
                <strong>Dev OTP Preview:</strong> <span className="font-mono text-sm font-bold text-[#B8F500]">{devOtpHint}</span>
                <div className="text-[11px] text-amber-200/80 mt-0.5">
                  (Real Gmail delivery ke liye <code>backend/.env</code> me <code>GMAIL_USER</code> aur <code>GMAIL_APP_PASSWORD</code> add karein.)
                </div>
              </div>
            )}

            <div>
              <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1.5">
                6-Digit OTP Code *
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="123456"
                className="w-full bg-[#140124] border-2 border-[#5E189B] focus:border-[#B8F500] rounded-xl px-4 py-3 text-center font-mono text-2xl tracking-[0.5em] text-[#B8F500] placeholder-[#5E189B] outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full btn-primary py-3 font-bold text-sm shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <KeyRound className="w-4 h-4" />
              <span>{loading ? 'Verifying OTP...' : 'Verify & Sign In as Creator'}</span>
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={resetModalState}
                className="text-[#D4C3EC] hover:text-[#B8F500] flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Change Email
              </button>
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={loading}
                className="text-[#B8F500] hover:underline font-mono"
              >
                Resend 6-Digit OTP
              </button>
            </div>
          </form>
        )}

        {/* Quick Test Accounts (Dev / QA only) */}
        {import.meta.env.DEV && onSwitchTestAccount && step === 'email' && (
          <div className="mt-6 pt-4 border-t border-[#450F73]">
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#9E88BD] uppercase mb-2.5">
              <Shield className="w-3.5 h-3.5 text-[#B8F500]" />
              <span>Quick Switch (Dev / QA)</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {TEST_ACCOUNTS.filter(a => a.roleType === 'creator').map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => {
                    onSwitchTestAccount(acc);
                    handleClose();
                  }}
                  className="text-left p-2 rounded-xl bg-[#140124] hover:bg-[#2F0752] border border-[#450F73] hover:border-[#B8F500] transition-all"
                >
                  <span className={`inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded mb-1 ${acc.badgeColor}`}>
                    {acc.roleTag}
                  </span>
                  <div className="text-xs font-bold text-white truncate">{acc.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
