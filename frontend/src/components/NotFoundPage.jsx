import React from 'react';
import { Home, Sparkles, Bot, Compass } from 'lucide-react';

export default function NotFoundPage({ onGoHome, onExploreServices, onOpenAICoach }) {
  const attemptedPath = typeof window !== 'undefined' ? window.location.pathname : '/unknown';

  return (
    <main className="min-h-[82vh] flex items-center justify-center px-4 py-20 bg-[#140124] relative overflow-hidden">
      <div className="max-w-xl w-full text-center bg-[#1D0233] border-2 border-[#5E189B] rounded-3xl p-8 sm:p-12 shadow-2xl relative z-10 animate-fadeIn">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-[11px] font-mono font-bold text-[#B8F500] mb-6">
          <Compass className="w-3.5 h-3.5" />
          <span>ERROR 404 • ROUTE NOT FOUND</span>
        </div>

        <div className="font-display font-extrabold text-7xl sm:text-8xl tracking-tighter text-white leading-none">
          4<span className="text-[#B8F500]">0</span>4
        </div>

        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mt-4">
          Oops! Ye Page Nahi Mila
        </h1>
        <p className="text-sm text-[#D4C3EC] mt-3 leading-relaxed">
          Aapne jo link khola hai (<code className="px-2 py-0.5 rounded bg-[#140124] border border-[#450F73] text-[#B8F500] font-mono text-xs">{attemptedPath}</code>) wo move ho gaya hai ya exist nahi karta.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onGoHome}
            className="w-full sm:w-auto btn-primary px-6 py-3 text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <Home className="w-4 h-4" />
            <span>Back to Homepage</span>
          </button>

          <button
            onClick={onExploreServices}
            className="w-full sm:w-auto px-5 py-3 rounded-full bg-[#260542] hover:bg-[#340859] border border-[#5E189B] hover:border-[#B8F500] text-xs font-mono font-bold text-white flex items-center justify-center gap-2 transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#B8F500]" />
            <span>Explore Services</span>
          </button>

          {onOpenAICoach && (
            <button
              onClick={onOpenAICoach}
              className="w-full sm:w-auto px-5 py-3 rounded-full bg-[#140124] hover:bg-[#260542] border border-[#450F73] hover:border-[#B8F500] text-xs font-mono text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center gap-2 transition-all"
            >
              <Bot className="w-4 h-4 text-[#B8F500]" />
              <span>Ask AI</span>
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
