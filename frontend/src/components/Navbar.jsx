import React, { useState } from 'react';
import { Scissors, Video, UserCheck, Calculator, Sparkles, Flame, ArrowRight, Menu, X, LayoutDashboard, Globe } from 'lucide-react';

export default function Navbar({ onOpenModal, activeView, setActiveView, dbStatus }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#140124] border-b border-[#450F73]/60 py-2 px-4 text-xs font-mono tracking-wide text-center flex items-center justify-center gap-3 relative z-30">
        <span className="inline-flex items-center gap-1.5 text-[#B8F500] font-bold">
          <span className="w-2 h-2 rounded-full bg-[#B8F500] animate-pulse"></span>
          CREATOR POD CAPACITY: 3 SLOTS REMAINING THIS MONTH
        </span>
        <span className="text-[#9E88BD] hidden md:inline">|</span>
        <span className="text-[#D4C3EC] hidden md:inline">⚡ 48-Hour Viral First Cut Guarantee</span>
        <span className="text-[#9E88BD] hidden md:inline">|</span>
        <span className="text-white hidden lg:inline">Cinema Crews Ready in Mumbai, Delhi-NCR, Bangalore & Dubai</span>
        
        {dbStatus && (
          <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#260542] border border-[#5E189B] text-[10px] text-[#B8F500]">
            <span className={`w-1.5 h-1.5 rounded-full ${dbStatus.connected ? 'bg-[#B8F500]' : 'bg-yellow-400'}`}></span>
            {dbStatus.connected ? 'MongoDB Active' : 'Offline State'}
          </span>
        )}
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 pulaa-glass border-b border-[#450F73]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Branding */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); setActiveView('main'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 group"
          >
            <div className="flex items-center">
              <span className="font-display font-extrabold text-2xl tracking-tighter text-white group-hover:text-[#B8F500] transition-colors">
                PULAA<span className="text-[#B8F500] inline-block transform group-hover:rotate-12 transition-transform text-3xl font-mono leading-none">∞</span>
              </span>
            </div>
            <div className="hidden sm:flex flex-col border-l border-[#450F73] pl-3 py-0.5">
              <span className="text-[10px] font-mono tracking-widest text-[#B8F500] uppercase font-bold">CREATOR ENGINE</span>
              <span className="text-[9px] text-[#9E88BD] tracking-wider font-medium">ONE BRAND. EVERY INDUSTRY.</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#D4C3EC]">
            {activeView === 'main' ? (
              <>
                <a href="#video-editing" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <Scissors className="w-4 h-4 text-[#B8F500]" /> Video Editing
                </a>
                <a href="#video-shoots" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-[#B8F500]" /> Book A Shoot
                </a>
                <a href="#hire-smm" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[#B8F500]" /> Hire SMM
                </a>
                <a href="#scope-calculator" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-[#B8F500]" /> Scope Calculator
                </a>
                <a href="#creator-proof" className="hover:text-[#B8F500] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#B8F500]" /> Proof
                </a>
              </>
            ) : (
              <button 
                onClick={() => setActiveView('main')}
                className="hover:text-[#B8F500] transition-colors flex items-center gap-2 font-bold text-white"
              >
                <Globe className="w-4 h-4 text-[#B8F500]" /> Back to Public Website
              </button>
            )}

            {/* Admin CRM Portal Toggle */}
            <button
              onClick={() => setActiveView(activeView === 'main' ? 'admin' : 'main')}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-all flex items-center gap-1.5 ${
                activeView === 'admin' 
                  ? 'bg-[#B8F500] text-[#140124] border-[#B8F500] font-bold' 
                  : 'bg-[#260542] text-[#D4C3EC] border-[#5E189B] hover:border-[#B8F500]'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#B8F500]" />
              <span>{activeView === 'admin' ? 'Viewing CRM' : 'Admin CRM'}</span>
            </button>
          </nav>

          {/* Header CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button 
              onClick={() => onOpenModal({ service: 'free-sample', prefillNotes: 'Claiming 1 Free 15-Second Retention Hook Cut for my channel.' })} 
              className="btn-secondary text-xs py-2.5 px-4 font-semibold"
            >
              <Flame className="w-4 h-4 text-[#B8F500]" /> Test Cut (Free)
            </button>
            <button 
              onClick={() => onOpenModal({ service: 'all' })} 
              className="btn-primary text-xs py-2.5 px-5 font-bold"
            >
              Start Scaling <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#D4C3EC] hover:text-[#B8F500] focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#1D0233] border-b border-[#450F73] px-6 py-5 space-y-4 text-sm font-semibold">
            <button
              onClick={() => { setActiveView(activeView === 'main' ? 'admin' : 'main'); setMobileMenuOpen(false); }}
              className="w-full text-left py-2 px-3 rounded-lg bg-[#260542] border border-[#5E189B] text-[#B8F500] flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{activeView === 'admin' ? 'Switch to Public Site' : 'Switch to Admin / Leads CRM'}</span>
            </button>

            {activeView === 'main' && (
              <>
                <a 
                  href="#video-editing" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-white hover:text-[#B8F500]"
                >
                  <Scissors className="w-5 h-5 text-[#B8F500]" /> Video Editing Suite
                </a>
                <a 
                  href="#video-shoots" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-white hover:text-[#B8F500]"
                >
                  <Video className="w-5 h-5 text-[#B8F500]" /> Book On-Location Shoot
                </a>
                <a 
                  href="#hire-smm" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-white hover:text-[#B8F500]"
                >
                  <UserCheck className="w-5 h-5 text-[#B8F500]" /> Hire Social Media Manager
                </a>
                <a 
                  href="#scope-calculator" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-white hover:text-[#B8F500]"
                >
                  <Calculator className="w-5 h-5 text-[#B8F500]" /> Custom Scope Calculator
                </a>
                <a 
                  href="#creator-proof" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-white hover:text-[#B8F500]"
                >
                  <Sparkles className="w-5 h-5 text-[#B8F500]" /> Creator Case Studies
                </a>
              </>
            )}

            <div className="pt-4 border-t border-[#450F73] flex flex-col gap-3">
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenModal({ service: 'free-sample' }); }}
                className="btn-secondary w-full text-center"
              >
                Get 1st Hook Cut Free
              </button>
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenModal({ service: 'all' }); }}
                className="btn-primary w-full text-center"
              >
                Book Discovery Call
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
