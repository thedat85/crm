import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const CRMProfile = ({ thread, onUpdateThread }) => {
  const { t } = useLanguage();
  const [customerPhone, setCustomerPhone] = useState(thread.phone || '');
  const [notes, setNotes] = useState(thread.notes || '');
  const [toastMessage, setToastMessage] = useState('');
  
  // Sync local state when the active thread changes
  useEffect(() => {
    setCustomerPhone(thread.phone || '');
    setNotes(thread.notes || '');
  }, [thread.id, thread.phone, thread.notes]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handlePhaseChange = (phase) => {
    onUpdateThread({ phase });
    showToast(`Neural phase shifted to ${phase}`);
  };

  const handleTagToggle = (tag) => {
    let newTags;
    let updates = {};
    
    if (thread.tags.includes(tag)) {
      newTags = thread.tags.filter(t => t !== tag);
    } else {
      newTags = [...thread.tags, tag];
      
      if (tag === 'tag_bought') {
        updates.status = 'Completed';
        updates.phase = 'CS_Phase';
        showToast('Purchase detected. Escalating to CS Phase.');
      }
    }
    onUpdateThread({ ...updates, tags: newTags });
  };

  const handlePhoneAccept = () => {
    onUpdateThread({ phone: customerPhone });
    showToast('Telemetry identity synced');
  };

  const handleNotesBlur = () => {
    if (notes !== thread.notes) {
      onUpdateThread({ notes });
      showToast('Neural notes committed');
    }
  };

  const handleExport = () => {
    showToast('Harvesting Segment Data... CSV Download Initialized.');
  };

  const handleEditProfile = () => {
    const newName = prompt(`Enter new profile name for Identity_${thread.id}:`, thread.name);
    if (newName) {
      onUpdateThread({ name: newName });
      showToast('Profile identity amended');
    }
  };

  return (
    <section className="w-96 border-l border-[#c2c6d6]/15 flex flex-col bg-surface-container-low overflow-hidden">
      {/* Profile Header */}
      <div className="p-8 flex flex-col items-center text-center shrink-0">
        <div className="relative mb-4 group">
          <div className="w-24 h-24 rounded-full p-1 border-2 border-primary/30 shadow-lg shadow-primary/5 group-hover:border-primary transition-all duration-500 overflow-hidden">
            <img 
              alt={thread.name} 
              className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              src={thread.avatar}
            />
          </div>
          <button 
            onClick={handleEditProfile}
            className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-surface-bright border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-all shadow-md active:scale-90 z-20"
          >
            <span className="material-symbols-outlined text-sm">edit</span>
          </button>
        </div>
        <h2 className="text-xl font-black tracking-tight mb-1 text-on-surface uppercase">{thread.name}</h2>
        <div className="flex items-center gap-1.5 text-on-surface-variant font-medium justify-center">
          <span className="material-symbols-outlined text-sm text-primary">location_on</span>
          <p className="text-[10px] uppercase tracking-widest">{thread.location}</p>
        </div>
        
        <div className="flex gap-3 mt-6">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-black rounded-xl uppercase tracking-tighter shadow-sm">
             <span className="material-symbols-outlined text-xs">payments</span>
             LTV: {thread.ltv}
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary text-[10px] font-black rounded-xl uppercase tracking-tighter shadow-sm">
             <span className="material-symbols-outlined text-xs">star_half</span>
             SCORE: {thread.sentiment}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {/* Telemetry Identity */}
        <div className="px-6 mb-8">
          <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-primary/40"></span>
            {t('telemetry_identity')}
          </p>
          <div className="relative flex items-center bg-surface-container rounded-xl border border-outline-variant/10 p-1 group focus-within:border-primary/30 transition-all">
            <span className="material-symbols-outlined text-outline text-sm ml-3 group-focus-within:text-primary transition-colors">call</span>
            <input 
              type="text"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full bg-transparent border-none text-xs font-bold py-2.5 px-3 focus:ring-0 placeholder:text-outline/30"
              placeholder="No profile detected..."
            />
            {customerPhone !== (thread.phone || '') && customerPhone.length >= 10 && (
              <button 
                onClick={handlePhoneAccept}
                className="bg-secondary text-on-secondary px-4 py-2 rounded-lg text-[9px] font-bold uppercase hover:brightness-110 transition-all mr-1 shadow-lg shadow-secondary/20"
              >
                {t('sync')}
              </button>
            )}
          </div>
        </div>

        {/* AI Strategy Selector */}
        <div className="px-6 mb-8">
          <div className="flex justify-between items-center mb-4">
             <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] flex items-center gap-2">
               <span className="w-1 h-1 rounded-full bg-primary/40"></span>
               {t('neural_strategy')}
             </p>
             <span className={`text-[9px] font-black px-2.5 py-0.5 rounded-full border ${thread.phase === 'Sales_Phase' ? 'bg-tertiary/10 text-tertiary border-tertiary/20' : 'bg-secondary/10 text-secondary border-secondary/20'}`}>
                {thread.phase === 'Sales_Phase' ? 'Neural Sales' : 'Support Core'}
             </span>
          </div>
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-surface-container rounded-2xl border border-outline-variant/10 shadow-inner">
            <button 
              onClick={() => handlePhaseChange('Sales_Phase')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${thread.phase === 'Sales_Phase' ? 'bg-tertiary text-on-tertiary-container shadow-xl shadow-tertiary/20' : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'}`}
            >
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span> {t('sales')}
            </button>
            <button 
              onClick={() => handlePhaseChange('CS_Phase')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${thread.phase === 'CS_Phase' ? 'bg-secondary text-on-secondary-container shadow-xl shadow-secondary/20' : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'}`}
            >
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span> {t('support')}
            </button>
          </div>
        </div>

        {/* Dimensional Tags */}
        <div className="px-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-primary/40"></span>
              {t('dimensional_tags')}
            </p>
            <span className="material-symbols-outlined text-sm text-outline">sell</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {['tag_new', 'tag_consulting', 'tag_bought', 'tag_followup', 'tag_scam'].map(tag => (
              <button 
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-3.5 py-2 rounded-xl border text-[10px] font-black uppercase tracking-tight transition-all duration-300 ${
                  thread.tags.includes(tag) 
                  ? (tag === 'tag_bought' ? 'bg-secondary border-secondary text-on-secondary shadow-lg shadow-secondary/20 scale-105 active:scale-95' : 'bg-primary border-primary text-on-primary shadow-lg shadow-primary/20 scale-105 active:scale-95')
                  : 'bg-surface-container border-outline-variant/10 text-on-surface-variant hover:border-primary/50'
                }`}
              >
                {t(tag)}
              </button>
            ))}
          </div>
        </div>

        {/* AI Follow-up Scheduler */}
        <div className="px-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-primary/40"></span>
              {t('follow_up_queue')}
            </p>
            <span className="material-symbols-outlined text-sm text-primary animate-pulse">schedule</span>
          </div>
          <div className="bg-surface-container p-4 rounded-2xl border border-outline-variant/10 shadow-inner group hover:bg-surface-container-high transition-all">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{t('next_automated_poke')}</span>
              <span className="text-[10px] text-primary font-black uppercase tracking-tighter">{thread.nextFollowUp || 'Not Scheduled'}</span>
            </div>
            <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden mb-4">
              <div className={`h-full bg-primary transition-all duration-1000 ${thread.nextFollowUp ? 'w-[65%]' : 'w-0'}`}></div>
            </div>
            <button 
              onClick={() => {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                const nextString = tomorrow.toLocaleString([], { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' });
                onUpdateThread({ nextFollowUp: nextString });
                showToast(`Follow-up scheduled for ${nextString}`);
              }}
              className="w-full py-2.5 rounded-xl border border-primary/20 text-[9px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-on-primary transition-all active:scale-95"
            >
              {thread.nextFollowUp ? t('adjust_schedule') : t('initialize_followup')}
            </button>
          </div>
        </div>

        {/* Cognitive Insights */}
        <div className="px-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-primary/40"></span>
              {t('cognitive_insights')}
            </p>
            <span className="material-symbols-outlined text-sm text-tertiary animate-pulse">psychology</span>
          </div>
          <div className="bg-surface-container-highest/30 backdrop-blur-md p-5 rounded-2xl border-l-[3px] border-tertiary space-y-4 group transition-all hover:bg-surface-container-highest/50 shadow-inner">
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleNotesBlur}
              className="w-full bg-transparent border-none p-0 text-xs text-on-surface leading-relaxed italic font-medium focus:ring-0 placeholder:text-outline/40 h-24 resize-none"
              placeholder="Input neural prompts for the model cluster... (e.g. 'Priority customer, reduce friction')"
            ></textarea>
            {notes && (
              <div className="pt-3 border-t border-outline-variant/10 flex items-center justify-between">
                 <p className="text-[9px] text-tertiary uppercase font-black tracking-widest flex items-center gap-1.5 opacity-80">
                   <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-ping"></span>
                   Prompt Sync Active
                 </p>
                 <span className="text-[8px] text-outline font-black">{notes !== thread.notes ? 'UNSAVED_EDITS' : 'SAVED_IN_LAYER'}</span>
              </div>
            )}
          </div>
          <p className="text-[9px] text-outline mt-4 italic text-center leading-relaxed">Neural notes are encapsulated in &lt;CognitiveLayer&gt; and processed via recursive LLM feedback loops.</p>
        </div>

        {/* Primary Actions */}
        <div className="p-6 pt-0 border-t border-outline-variant/5">
           <button 
             onClick={handleExport}
             className="w-full py-4 bg-surface-container-high rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] hover:bg-primary hover:text-on-primary transition-all duration-500 flex items-center justify-center gap-3 active:scale-95 shadow-xl border border-white/5 group"
           >
             <span className="material-symbols-outlined text-lg group-hover:rotate-12 transition-transform">database_upload</span>
             {t('harvest_segment_data')}
           </button>
        </div>
      </div>

      {/* Local Toast UI */}
      {toastMessage && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#0b1326] border border-primary/30 shadow-[0_0_32px_rgba(173,198,255,0.2)] px-6 py-3 rounded-2xl animate-in slide-in-from-bottom-4 fade-in duration-300 z-50 flex items-center gap-3 whitespace-nowrap hidden lg:flex">
          <span className="material-symbols-outlined text-primary text-sm animate-pulse">check_circle</span>
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">{toastMessage}</span>
        </div>
      )}
    </section>
  );
};

export default CRMProfile;
