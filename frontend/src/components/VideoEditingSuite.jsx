import React, { useState, useEffect, useRef } from 'react';
import { Scissors, Code2, Activity, Play, Pause, Upload, Smartphone, Tv, Volume2, ArrowRight } from 'lucide-react';

export default function VideoEditingSuite({ onOpenModal, showToast }) {
  // 1. Before / After Slider State
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDraggingRef = useRef(false);

  const handleSliderMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    const pct = (x / rect.width) * 100;
    setSliderPos(pct);
  };

  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    handleSliderMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => { isDraggingRef.current = false; };
    const handleGlobalMouseMove = (e) => {
      if (isDraggingRef.current) {
        handleSliderMove(e.clientX);
      }
    };

    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, []);

  // 2. Retention Simulator State
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(15);
  const [activeNode, setActiveNode] = useState(0);

  const timelineNotes = {
    0: '⚡ 0:00 - 0:03s Hook: Visual pattern interrupt + 3-frame punch-in cut keeps 82% past first swipe.',
    1: '🎵 0:08s Sound Design Drop: Custom bass whoosh + kinetic typography accentuating the core punchline.',
    2: '🔥 0:17s Retention Spike: Dynamic B-roll overlay + zoom transition eliminates audience drop-off.',
    3: '🔄 0:28s Seamless Loop: Ending sentence connects directly back into opening hook sentence for 130% replay rate.'
  };

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 100);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const toggleSimulation = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      showToast('▶ Live retention simulation playing: High-retention pacing active');
    } else {
      setIsPlaying(false);
    }
  };

  return (
    <section id="video-editing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#260542] border border-[#5E189B] text-xs font-mono text-[#B8F500] font-bold uppercase mb-3">
              <Scissors className="w-3.5 h-3.5" /> Service 01 • Post-Production Suite
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Cuts That Stop The Thumb. <br />
              <span className="text-gradient-lime">Engineered For 100%+ Retention.</span>
            </h2>
          </div>
          <p className="text-[#D4C3EC] max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            From high-velocity Reels to documentary-style YouTube video essays. We handle the cuts, rhythm, color grade, sound FX, and thumbnail hooks so you only focus on talking to the lens.
          </p>
        </div>

        {/* Interactive Before / After Split Comparison */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-white font-bold">INTERACTIVE COMPARISON:</span>
              <span className="text-[#9E88BD]">Drag the lime slider to inspect the grading & pacing jump</span>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="text-[#9E88BD] flex items-center gap-1">◀ Raw Ungraded Flat</span>
              <span className="text-[#B8F500] font-bold flex items-center gap-1">PULAA∞ Viral Grade ▶</span>
            </div>
          </div>

          {/* Slider Container */}
          <div 
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchMove={handleTouchMove}
            className="ba-container group cursor-ew-resize select-none"
          >
            {/* Background Layer: Raw Flat Clip */}
            <div className="absolute inset-0 bg-[#160228] flex items-center justify-center p-8 select-none">
              <div className="text-center max-w-lg">
                <div className="inline-block px-3 py-1 bg-red-950/80 border border-red-500/40 text-red-400 font-mono text-xs rounded mb-3">
                  BEFORE: RAW UNEDITED CLIP (42% DROP-OFF AT 3 SEC)
                </div>
                <h4 className="font-display text-2xl text-zinc-400 font-bold mb-2">Flat Pacing • No Sound Design</h4>
                <p className="text-xs text-zinc-500 font-mono">
                  Monotone audio, awkward breathing pauses, dead pauses, unoptimized mobile framing, no kinetic subtitles.
                </p>
              </div>
              <div className="absolute bottom-4 left-4 font-mono text-xs text-zinc-500 bg-black/60 px-3 py-1 rounded">
                Raw S-Log3 1080p • 24fps
              </div>
            </div>

            {/* Foreground Layer: PULAA Viral Master Layer */}
            <div 
              className="ba-after-layer bg-gradient-to-br from-[#2D0652] via-[#1D0233] to-[#120120] border-r border-[#B8F500] flex items-center justify-center p-8 select-none"
              style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
            >
              <div className="text-center max-w-lg">
                <div className="inline-block px-3 py-1 bg-[#B8F500]/20 border border-[#B8F500] text-[#B8F500] font-mono text-xs rounded mb-3 font-bold">
                  AFTER: PULAA∞ RETENTION MASTER (84% WATCH TIME)
                </div>
                <h4 className="font-display text-2xl text-white font-black mb-2">
                  Dynamic 4K Rec.709 Color • SFX Punch • Kinetic Captions
                </h4>
                <p className="text-xs text-[#D4C3EC] font-mono">
                  Visual hook at 0.5s, multi-layered sound design (whooshes, risers, bass drops), zoom punch-ins, B-roll overlay, seamless loop outro.
                </p>
              </div>
              <div className="absolute bottom-4 left-4 font-mono text-xs text-[#B8F500] bg-[#140124]/90 border border-[#B8F500]/50 px-3 py-1 rounded font-bold">
                ⚡ 4K Mastered • Audio -14 LUFS • Viral Ready
              </div>
            </div>

            {/* Draggable Divider Handle */}
            <div className="ba-handle" style={{ left: `${sliderPos}%` }}>
              <div className="ba-handle-btn">
                <Code2 className="w-5 h-5 text-[#B8F500]" />
              </div>
            </div>
          </div>
        </div>

        {/* Video Retention Simulator & Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Interactive Player Console (7 cols) */}
          <div className="lg:col-span-7 pulaa-card p-6 md:p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#450F73]">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-[#B8F500]" />
                <span className="text-xs font-mono text-[#D4C3EC] ml-2">PULAA_RETENTION_STUDIO_V4.prproj</span>
              </div>
              <span className={`text-[11px] font-mono tracking-wider ${isPlaying ? 'badge-lime' : 'badge-purple'}`}>
                {isPlaying ? '● LIVE SIMULATION PLAYING' : '⏸ PAUSED / READY'}
              </span>
            </div>

            {/* Retention Graph Visualizer */}
            <div className="mb-6 bg-[#170228] p-5 rounded-xl border border-[#450F73]">
              <div className="flex items-center justify-between mb-3 text-xs font-mono">
                <span className="text-white font-bold flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#B8F500]" /> RETENTION CURVE ANALYSIS
                </span>
                <span className="text-[#B8F500] font-bold">+42% Above Platform Benchmark</span>
              </div>

              {/* Graph Visual Bars */}
              <div className="h-28 flex items-end gap-1.5 pt-4 pb-2 border-b border-[#450F73]/50">
                <div className="flex-1 bg-[#B8F500] rounded-t transition-all" style={{ height: '98%' }} title="0:00 - Viral Hook" />
                <div className="flex-1 bg-[#B8F500] rounded-t transition-all" style={{ height: '92%' }} title="0:02 - Fast Pacing" />
                <div className="flex-1 bg-[#9B51E0] rounded-t transition-all" style={{ height: '88%' }} title="0:05 - Question setup" />
                <div className="flex-1 bg-[#9B51E0] rounded-t transition-all" style={{ height: '85%' }} title="0:08 - Sound drop" />
                <div className="flex-1 bg-[#B8F500] rounded-t transition-all" style={{ height: '91%' }} title="0:11 - Visual pattern interrupt" />
                <div className="flex-1 bg-[#9B51E0] rounded-t transition-all" style={{ height: '84%' }} title="0:14 - Story escalation" />
                <div className="flex-1 bg-[#9B51E0] rounded-t transition-all" style={{ height: '82%' }} title="0:18 - B-roll punch" />
                <div className="flex-1 bg-[#B8F500] rounded-t transition-all" style={{ height: '89%' }} title="0:22 - Core insight" />
                <div className="flex-1 bg-[#9B51E0] rounded-t transition-all" style={{ height: '80%' }} title="0:25 - Payoff transition" />
                <div className="flex-1 bg-[#B8F500] rounded-t transition-all" style={{ height: '96%' }} title="0:29 - Seamless loop back" />
              </div>

              {/* Animated Progress Bar Indicator */}
              <div className="w-full bg-[#140124] h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-[#B8F500] h-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Scrubber Nodes */}
              <div className="grid grid-cols-4 gap-2 mt-4">
                {[
                  { id: 0, time: '0:00 - 0:03s', title: 'The Hook Punch' },
                  { id: 1, time: '0:08s', title: 'SFX Drop' },
                  { id: 2, time: '0:17s', title: 'Pattern Break' },
                  { id: 3, time: '0:28s', title: 'Infinite Loop' }
                ].map((node) => (
                  <button
                    key={node.id}
                    onClick={() => setActiveNode(node.id)}
                    className={`p-2 text-left rounded-lg transition-colors border ${
                      activeNode === node.id 
                        ? 'border-[#B8F500] bg-[#3A0A64]' 
                        : 'border-[#450F73] bg-[#260542] hover:border-[#B8F500]'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-[#B8F500] font-bold">{node.time}</div>
                    <div className="text-xs font-bold text-white truncate">{node.title}</div>
                  </button>
                ))}
              </div>

              {/* Selected Node Insight Note */}
              <div className="mt-4 p-3 bg-[#1D0233] rounded-lg border border-[#450F73] text-xs font-mono text-[#D4C3EC]">
                {timelineNotes[activeNode]}
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleSimulation}
                  className="w-11 h-11 rounded-full bg-[#B8F500] text-[#140124] flex items-center justify-center font-bold hover:scale-105 transition-transform"
                  aria-label="Toggle Simulator"
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                </button>
                <div>
                  <div className="text-xs font-mono text-white font-bold">
                    {isPlaying ? 'Simulation Running...' : 'Test Cut Simulation'}
                  </div>
                  <div className="text-[11px] font-mono text-[#9E88BD]">Interactive Retention Engine</div>
                </div>
              </div>
              
              <button 
                onClick={() => onOpenModal({ service: 'free-sample', prefillNotes: 'Raw footage ready. Requesting 1 Free 15s Retention Hook cut.' })}
                className="btn-outline-lime text-xs"
              >
                <Upload className="w-3.5 h-3.5" /> Submit Raw Footage For 1 Free Cut
              </button>
            </div>
          </div>

          {/* Capabilities Breakdown (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="pulaa-card p-5">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#260542] text-[#B8F500] border border-[#5E189B]">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-white mb-1">Viral Short-Form Architecture</h4>
                  <p className="text-xs text-[#D4C3EC] leading-relaxed">
                    Engineered for Instagram Reels, YouTube Shorts, and TikTok. Jump cuts, custom motion tracking, dynamic aspect ratio framing, and high-CTR visual hooks.
                  </p>
                </div>
              </div>
            </div>

            <div className="pulaa-card p-5">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#260542] text-[#B8F500] border border-[#5E189B]">
                  <Tv className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-white mb-1">Long-Form & Podcast Mastery</h4>
                  <p className="text-xs text-[#D4C3EC] leading-relaxed">
                    Multi-camera angle switching, sound cleaning (-14 LUFS loudness mastering), chapter titling, documentary-style B-roll grading, and click-worthy YouTube thumbnails.
                  </p>
                </div>
              </div>
            </div>

            <div className="pulaa-card p-5">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#260542] text-[#B8F500] border border-[#5E189B]">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-white mb-1">Bespoke Sound Design (Zero Slop)</h4>
                  <p className="text-xs text-[#D4C3EC] leading-relaxed">
                    No cheesy generic TikTok sounds that get muted for copyright. We create textured foley, tactile whooshes, subtle risers, and licensed royalty-free high-energy tracks.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#200338] border border-[#5E189B] flex items-center justify-between">
              <div className="text-xs font-mono">
                <span className="text-[#B8F500] font-bold">READY TO TEST OUR CUTS?</span>
                <div className="text-[#D4C3EC]">Send 1 raw video. We edit the first 15s free.</div>
              </div>
              <button 
                onClick={() => onOpenModal({ service: 'free-sample' })}
                className="btn-primary text-xs py-2 px-4 font-bold"
              >
                Try Free Cut
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
