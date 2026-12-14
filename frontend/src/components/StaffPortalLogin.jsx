import React, { useState } from 'react';
import { Shield, Mail, KeyRound, ArrowLeft, Home } from 'lucide-react';
import { sendGmailOtpAPI, verifyGmailOtpAPI } from '../services/api';
import { TEST_ACCOUNTS } from '../config/testAccounts';

const STAFF_ROLES = ['Operations Manager', 'Service Provider', 'Super Admin'];

export default function StaffPortalLogin({ onAuthSuccess, onSwitchTestAccount, onGoHome, showToast }) {
  const [selectedRole, setSelectedRole] = useState('Operations Manager');
  const [step, setStep] = useState('email'); // 'email' | 'otp'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');
  const [sentViaSmtp, setSentViaSmtp] = useState(false);
  const [loading, setLoading] = useState(false);

  const staffQuickAccounts = TEST_ACCOUNTS.filter((a) => a.roleType === 'admin');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast('Please enter a valid staff Gmail address');
      return;
    }

    setLoading(true);
    try {
      const res = await sendGmailOtpAPI({
        email: email.trim(),
        name: email.split('@')[0],
        role: selectedRole
      });
      if (res && res.success) {
        setStep('otp');
        setSentViaSmtp(Boolean(res.sentViaSmtp));
        setDevOtpHint(res.devOtp || '');
        showToast(res.sentViaSmtp ? `6-digit OTP sent to ${email}` : '6-digit Staff OTP generated');
      } else {
        showToast(res?.message || 'Failed to send OTP');
      }
    } catch {
      showToast('Error sending staff OTP');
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
        name: email.split('@')[0],
        role: selectedRole
      });
      if (res && res.success) {
        showToast(`🛡️ ${res.message}`);
        onAuthSuccess(res.data, { roleType: 'admin', adminRole: res.adminRole || selectedRole });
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
    <main className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#140124]">
      <div className="w-full max-w-lg bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-6 sm:p-8 shadow-2xl text-white animate-fadeIn">
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-[10px] font-mono font-bold text-[#B8F500] uppercase">
            <Shield className="w-3.5 h-3.5" />
            <span>Restricted Staff & Ops Portal</span>
          </span>
          <button
            type="button"
            onClick={onGoHome}
            className="text-xs font-mono text-[#D4C3EC] hover:text-[#B8F500] flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" /> Public Site
          </button>
        </div>

        <div className="text-center mb-6">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            Admin & Operations Login
          </h1>
          <p className="text-xs text-[#D4C3EC] mt-1">
            Dedicated portal for Super Admin, Operations Manager & Service Providers via 6-digit Gmail OTP.
          </p>
        </div>

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1.5">
                Select Staff Role
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {STAFF_ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono font-bold border transition-all ${
                      selectedRole === role
                        ? 'bg-[#B8F500]/15 border-[#B8F500] text-[#B8F500]'
                        : 'bg-[#140124] border-[#450F73] text-[#D4C3EC] hover:border-[#5E189B]'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1">
                Staff Gmail Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ops@pulaaoo.in or yourname@gmail.com"
                className="w-full bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#9E88BD] outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{loading ? 'Sending 6-Digit OTP...' : 'Send 6-Digit OTP to Staff Gmail'}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            {!sentViaSmtp && devOtpHint && (
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/50 text-xs text-amber-200">
                <strong>Dev OTP Preview:</strong>{' '}
                <span className="font-mono text-sm font-bold text-[#B8F500]">{devOtpHint}</span>
              </div>
            )}

            <div>
              <label className="text-[11px] font-mono text-[#D4C3EC] uppercase block mb-1.5">
                6-Digit Staff OTP *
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
              <span>{loading ? 'Verifying...' : `Verify & Enter ${selectedRole}`}</span>
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => { setStep('email'); setOtp(''); }}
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
                Resend OTP
              </button>
            </div>
          </form>
        )}

        {/* Quick QA Staff Access (Dev / QA only) */}
        {import.meta.env.DEV && onSwitchTestAccount && step === 'email' && (
          <div className="mt-6 pt-4 border-t border-[#450F73]">
            <div className="text-[10px] font-mono font-bold text-[#9E88BD] uppercase mb-2.5">
              Quick Staff Access (Dev / QA)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {staffQuickAccounts.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => onSwitchTestAccount(acc)}
                  className="text-left p-2.5 rounded-xl bg-[#140124] hover:bg-[#2F0752] border border-[#450F73] hover:border-[#B8F500] transition-all"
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
    </main>
  );
}
