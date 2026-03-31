import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';

const StreamingText = ({ text, speed = 25, onComplete }) => {

  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, onComplete]);

  return <p className="text-sm leading-relaxed">{displayedText}</p>;
};

const ChatArea = ({ thread, messages, isTyping, onSendMessage, onUpdateThread, onGenerateSuggestion }) => {
  const { t } = useLanguage();
  const [replyText, setReplyText] = useState('');

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (replyText.trim()) {
      onSendMessage(replyText);
      setReplyText('');
    }
  };

  const handleFocus = () => {
    // Logic: If human starts typing, auto-disable bot
    if (thread.botActive) {
      onUpdateThread({ botActive: false, status: 'Human Handover' });
    }
  };

  const handleAISuggest = () => {
    const suggestion = onGenerateSuggestion();
    setReplyText(suggestion);
  };

  return (
    <section className="flex-1 flex flex-col bg-surface relative overflow-hidden">
      {/* Chat Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-[#c2c6d6]/15 glass-panel z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden ring-2 ring-primary/20">
            <img 
              alt={thread.name} 
              src={thread.avatar}
            />
          </div>
          <div>
            <h2 className="text-sm font-black flex items-center gap-2 tracking-tight">
              {thread.name}
              {thread.needsHuman && <span className="w-2.5 h-2.5 bg-error rounded-full pulse-red shadow-[0_0_8px_rgba(255,180,171,0.4)]"></span>}
            </h2>
            <div className="flex items-center gap-3">
              <p className="text-[10px] text-secondary font-black flex items-center gap-1 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce shadow-[0_0_5px_rgba(78,222,163,0.5)]"></span> 
                {t('online')}
              </p>
              <div className="h-3 w-[1px] bg-outline-variant/30"></div>
              <div className="flex items-center gap-1.5 bg-surface-container-high px-2 py-0.5 rounded-full border border-white/5">
                <span className={`w-1.5 h-1.5 rounded-full ${
                  thread.sentiment === 'Positive' ? 'bg-secondary' : 
                  thread.sentiment === 'Negative' ? 'bg-error' : 'bg-outline'
                }`}></span>
                <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">{t(thread.sentiment?.toLowerCase()) || t('analyzing')}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-full border border-secondary/20 shadow-sm shadow-secondary/5">
            <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
              {thread.botActive ? t('bot_active') : t('bot_active')}
            </span>
            <button 
              onClick={() => onUpdateThread({ botActive: !thread.botActive })}
              className={`w-8 h-4 rounded-full relative transition-all duration-300 ${thread.botActive ? 'bg-secondary/40' : 'bg-surface-variant'}`}
            >
              <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all duration-300 shadow-md ${thread.botActive ? 'right-0.5 bg-secondary' : 'left-0.5 bg-on-surface-variant shadow-none'}`}></div>
            </button>
          </div>
          <button className="p-2 text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined">more_vert</span></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        <div className="flex justify-center my-4">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest bg-surface-container/50 px-4 py-1.5 rounded-full border border-outline-variant/10">Today, Oct 24</span>
        </div>

        {messages.map((msg, idx) => (
          <div 
            key={msg.id || idx} 
            className={`flex flex-col gap-2 max-w-[80%] ${msg.sender === 'customer' ? 'self-start' : msg.sender === 'system' ? 'self-center w-full items-center my-2' : 'self-end items-end'}`}
          >
            {msg.sender !== 'system' && (
              <div className="flex items-center gap-2">
                {msg.sender !== 'customer' && <span className="text-[9px] text-outline">{msg.time}</span>}
                <span className={`text-[10px] font-bold uppercase flex items-center gap-1 ${
                  msg.sender === 'customer' ? 'text-on-surface-variant' : 
                  msg.sender === 'sales_ai' ? 'text-tertiary' : 
                  msg.sender === 'cs_ai' ? 'text-secondary' : 
                  'text-primary'
                }`}>
                  {msg.sender === 'customer' ? 'Customer' : 
                   msg.sender === 'sales_ai' ? 'Sales AI 🤖' : 
                   msg.sender === 'cs_ai' ? 'Support AI 🤖' : 
                   'Agent'}
                </span>
                {msg.sender === 'customer' && <span className="text-[9px] text-outline">{msg.time}</span>}
              </div>
            )}

            <div className={`p-4 rounded-2xl border shadow-sm transition-all duration-500 ${
              msg.sender === 'customer' ? 'bg-surface-container-high rounded-tl-none border-outline-variant/10 text-on-surface' : 
              msg.sender === 'sales_ai' ? 'bg-amber-500/10 rounded-tr-none border-amber-500/20 text-amber-200 font-medium shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 
              msg.sender === 'cs_ai' ? 'bg-emerald-500/10 rounded-tr-none border-emerald-500/20 text-emerald-200 font-medium shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 
              msg.sender === 'system' ? 'bg-transparent border-none text-on-surface-variant italic text-[11px]' :
              'bg-blue-500/10 rounded-tr-none border-blue-500/20 text-blue-200 font-medium shadow-[0_0_15px_rgba(59,130,246,0.1)]'
            }`}>
              {msg.sender.includes('ai') && idx === messages.length - 1 ? (
                <StreamingText text={msg.text} />
              ) : (
                <p className="text-sm leading-relaxed">{msg.text}</p>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="self-start flex flex-col gap-2 max-w-[80%] animate-in fade-in duration-500">
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-black uppercase flex items-center gap-1 ${thread.phase === 'Sales_Phase' ? 'text-tertiary' : 'text-secondary'}`}>
                {thread.phase === 'Sales_Phase' ? t('sales_thinking') : t('support_analyzing')}
              </span>
            </div>
            <div className="p-4 rounded-2xl border border-outline-variant/10 bg-surface-container-high rounded-tl-none shadow-sm flex items-center gap-2 w-20">
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* System Alert Table: Take Over */}
      {thread.needsHuman && thread.botActive && (
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-[90%] z-20 animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-error-container/80 border border-error/30 p-4 rounded-2xl flex items-center justify-between gap-4 backdrop-blur-md shadow-2xl shadow-error/10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-error/20 flex items-center justify-center border border-error/20">
                <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-on-error-container">Inventory Inquiry Detected</p>
                <p className="text-[10px] text-error font-medium">Sales AI requesting human confirmation for stock levels.</p>
              </div>
            </div>
            <button 
              onClick={() => onUpdateThread({ botActive: false, needsHuman: false, status: 'Human Handover' })}
              className="bg-error text-on-error px-6 py-2 rounded-xl text-xs font-bold uppercase hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-error/20"
            >
              {t('take_over')}
            </button>
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="p-6 bg-surface-container-low/50 border-t border-[#c2c6d6]/15 backdrop-blur-sm shrink-0">
        <div className="flex items-center gap-3 bg-surface-container rounded-3xl p-2 pr-4 shadow-inner ring-1 ring-outline-variant/10">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors"><span className="material-symbols-outlined">add_circle</span></button>
          <textarea 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-1 resize-none max-h-32 placeholder:text-outline/50" 
            placeholder={t('type_message')} 
            rows="1"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onFocus={handleFocus}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          ></textarea>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleAISuggest}
              className="w-10 h-10 flex items-center justify-center rounded-2xl bg-surface-variant text-primary hover:bg-surface-container-highest transition-all group relative active:scale-95 shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]">auto_fix_high</span>
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-surface-bright px-3 py-1.5 rounded-xl border border-outline-variant/20 shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                <p className="text-[10px] font-bold text-primary flex items-center gap-1">
                   <span className="material-symbols-outlined text-[12px]">bolt</span> {t('typing_suggestion')}
                </p>
              </div>
            </button>
            <button 
              onClick={handleSend}
              className="w-10 h-10 flex items-center justify-center rounded-2xl primary-gradient text-on-primary-container shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </div>
        </div>
        <div className="mt-2 flex justify-between px-2">
           <span className="text-[9px] text-on-surface-variant font-black uppercase tracking-widest">{replyText.length}/2000 {t('characters')}</span>
           <span className="text-[9px] text-outline italic font-medium">{t('enter_to_send')}</span>
        </div>
      </div>
    </section>
  );
};

export default ChatArea;
