import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, ArrowRight, Eye, RotateCcw, Copy, Check } from 'lucide-react';
import { askAICoachAPI } from '../services/api';

const INITIAL_PROMPTS = [
  'Naya creator hoon, kahan se start karun?',
  'Mera niche Tech hai, reel ideas do',
  'Mujhe Reel edit karwani hai',
  'Free Social Media Manager hire karna hai'
];

const MAX_SESSION_MESSAGES = 25;

export default function AICreatorCoach({ 
  isOpen, 
  onToggle, 
  creator, 
  onSelectService, 
  onViewDetail 
}) {
  const buildWelcomeMessage = () => ({
    id: 'welcome-1',
    sender: 'ai',
    text: `Namaste${creator?.name ? ' ' + creator.name.split(' ')[0] : ''}! 👋 Main **Pulaaoo AI Mode** hoon.\n\nAap mujhse bilkul ChatGPT ki tarah baat kar sakte ho — bas meri expertise **Pulaaoo & Creator Growth** (Video Editing, Social Media Management, Scripts, SEO, Marketing, Shoots) tak limited hai. Bataiye aaj kya plan hai?`,
    quickPrompts: INITIAL_PROMPTS,
    suggestedService: null
  });

  const [messages, setMessages] = useState([buildWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingId, setStreamingId] = useState(null);
  const [streamedText, setStreamedText] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const messagesEndRef = useRef(null);

  const userMessageCount = messages.filter(m => m.sender === 'user').length;
  const limitReached = userMessageCount >= MAX_SESSION_MESSAGES;

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages.length, isTyping, streamedText]);

  const handleResetChat = () => {
    setStreamingId(null);
    setStreamedText('');
    setIsTyping(false);
    setMessages([buildWelcomeMessage()]);
  };

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const animateStreamingReply = (msgObj) => {
    const words = msgObj.text.split(' ');
    let idx = 0;
    setStreamingId(msgObj.id);
    setStreamedText('');

    const interval = setInterval(() => {
      idx += 2;
      if (idx >= words.length) {
        setStreamedText(msgObj.text);
        setStreamingId(null);
        clearInterval(interval);
      } else {
        setStreamedText(words.slice(0, idx).join(' '));
      }
    }, 28);
  };

  const sendMessage = async (textToSend) => {
    const cleanText = (textToSend || input).trim();
    if (!cleanText || isTyping || streamingId || limitReached) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: cleanText
    };

    const historySnapshot = messages.slice(-10).map(m => ({ sender: m.sender, text: m.text }));
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    try {
      const res = await askAICoachAPI(cleanText, creator, historySnapshot);
      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: res?.reply || 'Main aapki baat samajh gaya! Kripya Pulaaoo services ya creator growth se juda apna sawal poochein.',
        suggestedService: res?.suggestedService || null,
        quickPrompts: res?.quickPrompts || []
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
      animateStreamingReply(aiMsg);
    } catch (err) {
      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: 'Network issue aa gaya, kripya dobara try karein!'
        }
      ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const formatText = (text) => {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={i} className="block min-h-[1em]">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="text-white font-bold">{part.slice(2, -2)}</strong>;
            }
            return <span key={j}>{part}</span>;
          })}
        </span>
      );
    });
  };

  return (
    <>
      {/* Floating AI Mode Trigger Pill */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed bottom-4 left-3 sm:bottom-6 sm:left-6 z-40 flex items-center gap-2 sm:gap-2.5 bg-gradient-to-r from-[#260542] to-[#450F73] hover:from-[#340859] hover:to-[#5E189B] border-2 border-[#B8F500] text-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full font-bold text-[11px] sm:text-xs shadow-2xl shadow-[#B8F500]/20 transition-all transform hover:scale-105 group"
          title="Open AI Mode Creator Coach"
        >
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#B8F500] animate-pulse" />
          <Sparkles className="w-4 h-4 text-[#B8F500] group-hover:rotate-12 transition-transform" />
          <span className="font-mono tracking-wide sm:hidden">AI COACH</span>
          <span className="font-mono tracking-wide hidden sm:inline">AI MODE • ASK COACH</span>
        </button>
      )}

      {/* AI Mode Chatbox Drawer */}
      {isOpen && (
        <div className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 z-50 sm:w-[420px] h-[78dvh] sm:h-[560px] max-h-[85dvh] bg-[#1D0233] border-2 border-[#B8F500] rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/80 flex flex-col overflow-hidden animate-fadeIn">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#140124] to-[#260542] border-b border-[#450F73] px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#B8F500] text-[#140124] flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-sm text-white">PULAAOO AI MODE</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#B8F500]/20 text-[#B8F500] font-mono text-[9px] font-bold">
                    {userMessageCount}/{MAX_SESSION_MESSAGES}
                  </span>
                </div>
                <span className="text-[10px] text-[#D4C3EC] block">
                  Website & Normal Life • AI Companion
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleResetChat}
                className="w-8 h-8 rounded-full bg-[#140124] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center transition-colors"
                title="New Chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onToggle}
                className="w-8 h-8 rounded-full bg-[#140124] border border-[#450F73] text-[#D4C3EC] hover:text-[#B8F500] flex items-center justify-center transition-colors"
                title="Close AI Mode"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#140124]/90 custom-scrollbar">
            {messages.map((msg) => {
              const isCurrentlyStreaming = msg.id === streamingId;
              const displayedText = isCurrentlyStreaming ? streamedText : msg.text;

              return (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`relative group max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#B8F500] text-[#140124] font-semibold rounded-tr-none'
                        : 'bg-[#260542] text-[#D4C3EC] border border-[#450F73] rounded-tl-none'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      displayedText
                    ) : (
                      <>
                        {formatText(displayedText)}
                        {isCurrentlyStreaming && (
                          <span className="inline-block w-1.5 h-3.5 bg-[#B8F500] ml-1 animate-pulse align-middle" />
                        )}
                        {!isCurrentlyStreaming && (
                          <button
                            onClick={() => handleCopy(msg.id, msg.text)}
                            className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono text-[#9E88BD] hover:text-[#B8F500] transition-colors"
                            title="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-[#B8F500]" />
                                <span className="text-[#B8F500]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Suggested Service Card inside AI Reply */}
                  {!isCurrentlyStreaming && msg.suggestedService && (
                    <div className="mt-2 max-w-[90%] w-full p-3 rounded-2xl bg-[#1D0233] border border-[#B8F500]/60 space-y-2 shadow-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-[#B8F500] font-bold uppercase">
                          Recommended For You
                        </span>
                        <span className="font-mono font-extrabold text-sm text-[#B8F500]">
                          {creator ? `₹${msg.suggestedService.price}` : 'Login for Rate'}
                        </span>
                      </div>
                      <div className="font-display font-bold text-sm text-white">
                        {msg.suggestedService.title}
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => onViewDetail(msg.suggestedService)}
                          className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#260542] hover:bg-[#340859] border border-[#5E189B] text-[11px] font-semibold text-[#D4C3EC] flex items-center justify-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Scope</span>
                        </button>
                        <button
                          onClick={() => onSelectService(msg.suggestedService)}
                          className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#B8F500] hover:bg-[#c9ff1a] text-[#140124] text-[11px] font-bold flex items-center justify-center gap-1"
                        >
                          <span>Book Now</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Quick Prompt Chips */}
                  {!isCurrentlyStreaming && msg.sender === 'ai' && msg.quickPrompts && msg.quickPrompts.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[94%]">
                      {msg.quickPrompts.map((prompt, idx) => (
                        <button
                          key={idx}
                          onClick={() => sendMessage(prompt)}
                          className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#260542] hover:bg-[#5E189B] border border-[#5E189B] text-[#B8F500] transition-colors text-left"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-start">
                <div className="bg-[#260542] border border-[#450F73] rounded-2xl rounded-tl-none px-3.5 py-2 text-xs text-[#B8F500] font-mono animate-pulse">
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          {limitReached ? (
            <div className="p-3 bg-[#1D0233] border-t border-[#450F73] flex items-center justify-between gap-2 text-xs">
              <span className="text-[#D4C3EC]">Session limit ({MAX_SESSION_MESSAGES} msgs) reached.</span>
              <button
                onClick={handleResetChat}
                className="px-3 py-1.5 rounded-xl bg-[#B8F500] text-[#140124] font-bold text-xs"
              >
                New Chat
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-3 bg-[#1D0233] border-t border-[#450F73] flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ChatGPT ki tarah kuch bhi poochein (Website ya Normal Life)..."
                className="flex-1 bg-[#140124] border border-[#450F73] focus:border-[#B8F500] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#9E88BD] outline-none"
              />
              <button
                type="submit"
                disabled={isTyping || Boolean(streamingId) || !input.trim()}
                className="p-2.5 rounded-xl bg-[#B8F500] hover:bg-[#c9ff1a] disabled:opacity-50 text-[#140124] font-bold transition-all"
                title="Send"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}

        </div>
      )}
    </>
  );
}
