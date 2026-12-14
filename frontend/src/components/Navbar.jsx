import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, Menu, X, LayoutDashboard, Globe, 
  User, ArrowRight, Layers, HelpCircle, Tag, LogOut, Mail, UserCheck, Briefcase 
} from 'lucide-react';

export default function Navbar({ 
  onStartJourney, 
  onOpenAuth, 
  creator, 
  accountRole = 'guest',
  onLogout,
  activeView, 
  setActiveView, 
  dbStatus,
  adminRole
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hasCreatorProfile = Boolean(creator && accountRole === 'creator');

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#140124] border-b border-[#450F73]/60 py-2 px-3 sm:px-4 text-[10px] sm:text-xs font-mono tracking-wide text-center flex flex-wrap items-center justify-center gap-2 sm:gap-3 relative z-30">
        <span className="inline-flex items-center gap-1.5 text-[#B8F500] font-bold">
          <span className="w-2 h-2 rounded-full bg-[#B8F500] animate-pulse"></span>
          INDIA’S CREATOR MARKETPLACE: FREE TO JOIN • PAY PER SERVICE
        </span>
        <span className="text-[#9E88BD] hidden md:inline">|</span>
        <span className="text-[#D4C3EC] hidden md:inline">
          {hasCreatorProfile
            ? 'Launch Specials: ₹500 Reel Editing & ₹999 Lifetime SMM'
            : 'Main Feature: Hire Free Social Media Manager • Create Profile to Unlock Pricing'}
        </span>
        
        {dbStatus && (
          <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#260542] border border-[#5E189B] text-[10px] text-[#B8F500]">
            <span className={`w-1.5 h-1.5 rounded-full ${dbStatus.connected ? 'bg-[#B8F500]' : 'bg-yellow-400'}`}></span>
            {dbStatus.connected ? 'DB Online' : 'Local Fallback'}
          </span>
        )}
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 pulaa-glass border-b border-[#450F73]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Branding */}
          <a 
            href="#" 
            onClick={(e) => { 
              e.preventDefault(); 
              setActiveView('main'); 
              window.scrollTo({ top: 0, behavior: 'smooth' }); 
            }}
            className="flex items-center gap-3 group"
          >
            <div className="flex items-center">
              <span className="font-display font-extrabold text-2xl tracking-tighter text-white group-hover:text-[#B8F500] transition-colors">
                PULAA<span className="text-[#B8F500] inline-block transform group-hover:rotate-12 transition-transform text-3xl font-mono leading-none">OO</span>
              </span>
            </div>
            <div className="hidden sm:flex flex-col border-l border-[#450F73] pl-3 py-0.5">
              <span className="text-[10px] font-mono tracking-widest text-[#B8F500] uppercase font-bold">ZERO TO CREATOR</span>
              <span className="text-[9px] text-[#9E88BD] tracking-wider font-medium">CREATOR SERVICES MARKETPLACE</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#D4C3EC]">
            {activeView === 'main' ? (
              <>
                <a href="#hire-free-smm" className="text-[#B8F500] hover:text-[#c9ff1a] transition-colors flex items-center gap-1.5 font-bold">
                  <UserCheck className="w-4 h-4" /> Hire Free SMM
                </a>
                <a href="#services" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#B8F500]" /> Services
                </a>
                <a href="#how-it-works" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#B8F500]" /> How It Works
                </a>
                {hasCreatorProfile && (
                  <a href="#pricing" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-[#B8F500]" /> Pricing
                  </a>
                )}
                <a href="#faqs" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-[#B8F500]" /> FAQs
                </a>
                <button
                  onClick={() => setActiveView('working-with-pulaaoo')}
                  className="text-xs font-mono px-3 py-1.5 rounded-full bg-[#260542] border border-[#5E189B] hover:border-[#B8F500] text-[#B8F500] font-bold flex items-center gap-1.5 transition-all"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Working with Pulaaoo</span>
                </button>
              </>
            ) : (
              <button 
                onClick={() => setActiveView('main')}
                className="hover:text-[#B8F500] transition-colors flex items-center gap-2 font-bold text-white"
              >
                <Globe className="w-4 h-4 text-[#B8F500]" /> Return to Marketplace
              </button>
            )}

            {/* Role-isolated Portal Button */}
            {accountRole === 'creator' && creator && (
              <button
                onClick={() => setActiveView(activeView === 'creator' ? 'main' : 'creator')}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-full border transition-all flex items-center gap-1.5 ${
                  activeView === 'creator'
                    ? 'bg-[#B8F500] text-[#140124] border-[#B8F500] font-bold'
                    : 'bg-[#260542] text-[#D4C3EC] border-[#5E189B] hover:border-[#B8F500]'
                }`}
              >
                <User className="w-3.5 h-3.5 text-[#B8F500]" />
                <span>{creator.name.split(' ')[0]} (Dashboard)</span>
              </button>
            )}

            {accountRole === 'admin' && (
              <button
                onClick={() => setActiveView(activeView === 'admin' ? 'main' : 'admin')}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-full border transition-all flex items-center gap-1.5 ${
                  activeView === 'admin' 
                    ? 'bg-[#B8F500] text-[#140124] border-[#B8F500] font-bold' 
                    : 'bg-[#260542] text-[#D4C3EC] border-[#5E189B] hover:border-[#B8F500]'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#B8F500]" />
                <span>Admin Ops ({adminRole})</span>
              </button>
            )}
          </nav>

          {/* Desktop Primary CTA & Auth Action */}
          <div className="hidden sm:flex items-center gap-2.5">
            {accountRole === 'guest' ? (
              <button
                onClick={onOpenAuth}
                className="text-xs font-mono px-3.5 py-2 rounded-full bg-[#260542] hover:bg-[#340859] border border-[#5E189B] hover:border-[#B8F500] text-white flex items-center gap-1.5 transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#B8F500]" />
                <span>Login</span>
              </button>
            ) : (
              <button
                onClick={onLogout}
                className="text-xs font-mono px-3 py-2 rounded-full bg-[#140124] hover:bg-[#260542] border border-[#450F73] hover:border-red-400 text-[#D4C3EC] hover:text-red-300 flex items-center gap-1.5 transition-all"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}

            {accountRole !== 'admin' && (
              <button 
                onClick={onStartJourney}
                className="btn-primary text-xs py-2.5 px-4 font-bold flex items-center gap-1.5 shadow-lg"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#260542] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#1D0233] border-b border-[#450F73] px-4 pt-3 pb-6 space-y-3">
            <a 
              href="#hire-free-smm" 
              onClick={() => { setMobileMenuOpen(false); setActiveView('main'); }}
              className="block py-2 text-sm text-[#B8F500] font-bold"
            >
              Hire Free Social Media Manager
            </a>
            <a 
              href="#services" 
              onClick={() => { setMobileMenuOpen(false); setActiveView('main'); }}
              className="block py-2 text-sm text-[#D4C3EC] font-semibold"
            >
              Services Catalogue (6 Services)
            </a>
            <a 
              href="#how-it-works" 
              onClick={() => { setMobileMenuOpen(false); setActiveView('main'); }}
              className="block py-2 text-sm text-[#D4C3EC] font-semibold"
            >
              How It Works (6 Steps)
            </a>
            {hasCreatorProfile && (
              <a 
                href="#pricing" 
                onClick={() => { setMobileMenuOpen(false); setActiveView('main'); }}
                className="block py-2 text-sm text-[#D4C3EC] font-semibold"
              >
                Pricing (₹500 Reel / ₹999 SMM)
              </a>
            )}
            <a 
              href="#faqs" 
              onClick={() => { setMobileMenuOpen(false); setActiveView('main'); }}
              className="block py-2 text-sm text-[#D4C3EC] font-semibold"
            >
              FAQs
            </a>
            <button
              onClick={() => { setMobileMenuOpen(false); setActiveView('working-with-pulaaoo'); }}
              className="w-full text-left py-2 text-sm text-[#B8F500] font-bold flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              <span>Working with Pulaaoo (Editors)</span>
            </button>

            <div className="pt-3 border-t border-[#450F73] flex flex-col gap-2">
              {accountRole === 'creator' && creator && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveView('creator');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#260542] text-xs font-mono text-[#B8F500] font-bold text-center"
                >
                  Dashboard: {creator.name}
                </button>
              )}

              {accountRole === 'admin' && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveView('admin');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#260542] text-xs font-mono text-[#B8F500] font-bold text-center"
                >
                  Admin Ops ({adminRole})
                </button>
              )}

              {accountRole === 'guest' ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#260542] text-xs font-mono text-[#B8F500] font-bold text-center"
                >
                  Login / Register
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#140124] border border-[#450F73] text-xs font-mono text-red-300 text-center"
                >
                  Logout
                </button>
              )}

              {accountRole !== 'admin' && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onStartJourney();
                  }}
                  className="w-full btn-primary py-2.5 text-xs font-bold text-center"
                >
                  Start Your Creator Journey
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
