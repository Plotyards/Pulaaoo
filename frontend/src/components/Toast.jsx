import React from 'react';

export default function Toast({ toast }) {
  if (!toast || !toast.visible) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#140124] border-2 border-[#B8F500] shadow-[0_0_30px_rgba(184,245,0,0.4)] transition-all animate-bounce">
      <div className="w-2.5 h-2.5 rounded-full bg-[#B8F500] animate-ping shrink-0" />
      <span className="text-xs sm:text-sm font-semibold text-white font-mono">{toast.message}</span>
    </div>
  );
}
