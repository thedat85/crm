import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';


const SettingsModal = ({ settings, onClose, onSave }) => {
  const { t } = useLanguage();
  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [toastMessage, setToastMessage] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleChange = (key, value) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast('Audience Cohort exported (.CSV)');
    }, 1500);
  };


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="w-full max-w-4xl bg-[#0b1326] border border-[#c2c6d6]/20 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-[#c2c6d6]/10 flex justify-between items-center bg-surface-container-low">
          <div>
            <h2 className="text-xl font-bold text-[#adc6ff] tracking-tight">{t('automation_ai_rules')}</h2>
            <p className="text-xs text-on-surface-variant mt-1">Configure the "Cognitive Prism" AI response logic and safety thresholds.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#adc6ff]/10 rounded-full transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-10 bg-surface-container-lowest/50">
          
          {/* Section 1: AI Response Tuning */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">tune</span>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#c2c6d6]">{t('ai_response_tuning')}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-surface-container rounded-2xl border border-outline-variant/10 space-y-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold">{t('bot_response_language')}</label>
                  <span className="material-symbols-outlined text-primary text-sm">translate</span>
                </div>
                <select 
                  value={localSettings.botLanguage}
                  onChange={(e) => handleChange('botLanguage', e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl px-4 py-2 text-sm font-bold text-[#adc6ff] focus:ring-1 focus:ring-primary cursor-pointer"
                >
                  <option value="Traditional Chinese">{t('traditional_chinese')}</option>
                  <option value="English">{t('english')}</option>
                  <option value="Vietnamese">{t('vietnamese')}</option>
                  <option value="Korean">{t('korean')}</option>
                </select>
                <p className="text-[10px] text-on-surface-variant leading-relaxed">Sets the primary linguistic output for both Sales and CS AI models.</p>
              </div>
              <div className="p-6 bg-surface-container rounded-2xl border border-outline-variant/10 space-y-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold">{t('wait_debounce')}</label>
                  <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-lg">{localSettings.waitDebounce}s</span>
                </div>
                <input 
                  type="range" min="1" max="10" step="1"
                  value={localSettings.waitDebounce}
                  onChange={(e) => handleChange('waitDebounce', parseInt(e.target.value))}
                  className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <p className="text-[10px] text-on-surface-variant leading-relaxed">Groups multiple messages within this window into a single AI response to prevent fragmentation.</p>
              </div>
            </div>
          </section>

          {/* Section 2: Sales Follow-up */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-tertiary">history_toggle_off</span>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#c2c6d6]">{t('auto_followup_logic')}</h3>
            </div>
            <div className="p-6 bg-surface-container rounded-2xl border border-outline-variant/10 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">{t('enable_auto_followup')}</p>
                  <p className="text-[10px] text-on-surface-variant">AI will automatically re-engage dormant sales leads after a delay.</p>
                </div>
                <button 
                  onClick={() => handleChange('autoFollow', !localSettings.autoFollow)}
                  className={`w-12 h-6 rounded-full relative transition-colors ${localSettings.autoFollow ? 'bg-primary' : 'bg-surface-variant'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${localSettings.autoFollow ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">{t('trigger_delay_hours')}</label>
                  <input 
                    type="number" 
                    value={localSettings.delayHours}
                    onChange={(e) => handleChange('delayHours', parseInt(e.target.value))}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="md:col-span-3 space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant">{t('followup_system_prompt')}</label>
                  <textarea 
                    rows="4"
                    value={localSettings.followPrompt}
                    onChange={(e) => handleChange('followPrompt', e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-primary font-mono text-tertiary"
                  ></textarea>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Risk & Routing */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-error">g_shield</span>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#c2c6d6]">{t('smart_routing_safety')}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-surface-container rounded-2xl border border-outline-variant/10 space-y-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold">{t('sentiment_threshold')}</label>
                  <span className="px-3 py-1 bg-error/20 text-error text-xs font-bold rounded-lg">{localSettings.sentimentThreshold}% Range</span>
                </div>
                <input 
                  type="range" min="0" max="100" step="1"
                  value={localSettings.sentimentThreshold}
                  onChange={(e) => handleChange('sentimentThreshold', parseInt(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-secondary to-error rounded-lg appearance-none cursor-pointer accent-error"
                />
                <p className="text-[10px] text-on-surface-variant leading-relaxed">If anger/frustration score exceeds this, AI is instantly capped and human handover is triggered.</p>
              </div>
              <div className="p-6 bg-surface-container rounded-2xl border border-outline-variant/10 space-y-4 shadow-sm">
                <label className="text-sm font-bold">{t('forbidden_keywords')}</label>
                <div className="flex flex-wrap gap-2 min-h-[42px] p-2 bg-surface-container-low rounded-xl border border-outline-variant/20">
                  {localSettings.stopwords.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1 bg-surface-variant text-on-surface text-[10px] font-bold rounded-lg uppercase tracking-wider">
                      {tag} <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error" onClick={() => handleChange('stopwords', localSettings.stopwords.filter(s => s !== tag))}>close</span>
                    </span>
                  ))}
                  <input 
                    placeholder="+"
                    className="bg-transparent border-none focus:ring-0 text-xs w-12"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.target.value) {
                        handleChange('stopwords', [...localSettings.stopwords, e.target.value.toUpperCase()]);
                        e.target.value = '';
                      }
                    }}
                  />
                </div>
                <p className="text-[10px] text-on-surface-variant leading-relaxed">Patterns that force AI shutdown (e.g., 'lawsuit', 'human agent', 'scam').</p>
              </div>
            </div>
          </section>

          {/* Section 4: Data Management */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">database</span>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#c2c6d6]">{t('data_management')}</h3>
            </div>
            <div className="p-8 bg-gradient-to-br from-surface-container to-surface-container-low rounded-3xl border border-outline-variant/10 flex flex-col items-center text-center gap-6 shadow-xl">
               <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <span className="material-symbols-outlined text-primary text-3xl">download_for_offline</span>
               </div>
                <div>
                  <h4 className="text-lg font-bold">{t('export_remarketing_list')}</h4>
                  <p className="text-xs text-on-surface-variant mt-1">Download filtered sales leads as .CSV or .XLSX for high-intent Facebook/TikTok lookalike targeting.</p>
                </div>
               <div className="flex gap-4 w-full max-w-lg">
                  <select className="flex-1 bg-surface-container-highest/20 border-none rounded-xl px-4 py-2 text-xs font-bold text-on-surface-variant">
                    <option>Last 30 Days</option>
                  </select>
                  <select className="flex-1 bg-surface-container-highest/20 border-none rounded-xl px-4 py-2 text-xs font-bold text-on-surface-variant">
                    <option>All High-Intent Tags</option>
                  </select>
               </div>
                <button 
                  onClick={handleExport}
                  disabled={isExporting}
                  className="flex items-center gap-2 px-8 py-3 bg-secondary text-on-secondary rounded-2xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-secondary/20 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
                >
                  <span className={`material-symbols-outlined text-sm ${isExporting ? 'animate-bounce' : ''}`}>download</span>
                  {isExporting ? 'Extracting...' : t('generate_export_file')}
                </button>
            </div>
          </section>

        </div>

        {/* Modal Footer */}
        <div className="px-8 py-6 border-t border-[#c2c6d6]/10 flex justify-end gap-4 bg-surface-container-lowest">
           <button onClick={onClose} className="px-6 py-2.5 rounded-xl text-on-surface-variant font-bold hover:bg-[#adc6ff]/5 transition-all">{t('cancel')}</button>
           <button onClick={handleSave} className="px-8 py-2.5 rounded-xl bg-primary text-on-primary font-bold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all">{t('save_changes')}</button>
        </div>

        {/* Local Toast UI */}
        {toastMessage && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0b1326] border border-primary/30 shadow-[0_0_32px_rgba(173,198,255,0.2)] px-6 py-3 rounded-2xl animate-in fade-in duration-300 z-[200] flex items-center gap-3 whitespace-nowrap">
            <span className="material-symbols-outlined text-primary text-sm animate-pulse">check_circle</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-primary">{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsModal;
