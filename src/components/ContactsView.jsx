import React, { useState, useMemo } from 'react';
import { initialThreads } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';


const ContactsView = ({ onSelectThread, onViewChange, globalSearch }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const [filterPhase, setFilterPhase] = useState('all');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Logic: Filter and search the contacts list
  const filteredContacts = useMemo(() => {
    return initialThreads.filter(contact => {
      const activeSearch = (searchTerm || globalSearch || '').toLowerCase();
      const matchesSearch = (contact.name || '').toLowerCase().includes(activeSearch) ||
                          (contact.phone || '').includes(activeSearch);
      const matchesPhase = filterPhase === 'all' || contact.phase === filterPhase;
      const matchesPlatform = filterPlatform === 'all' || contact.channel === filterPlatform;
      
      return matchesSearch && matchesPhase && matchesPlatform;
    });
  }, [searchTerm, filterPhase, filterPlatform, globalSearch]);

  const handleRowClick = (id) => {
    onSelectThread(id);
    onViewChange('omnichannel');
  };

  const handleExportCSV = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('CSV Exported: Download starting...');
    }, 1500);
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-dim scroll-smooth relative">
      <div className="max-w-[1440px] mx-auto space-y-8">
        {/* Page Header & Filters */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tighter text-on-surface mb-2">{t('crm_directory')}</h2>
              <p className="text-on-surface-variant text-sm flex items-center gap-2 font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#4edea3]"></span>
                {filteredContacts.length} {t('identified_profiles')}
              </p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black transition-all uppercase tracking-tight border active:scale-95 ${showAdvanced ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20' : 'bg-surface-container-high text-on-surface-variant hover:text-white border-white/5'}`}
              >
                <span className="material-symbols-outlined text-lg">filter_list</span>
                {t('advanced')}
              </button>
              <button 
                onClick={handleExportCSV}
                disabled={isExporting}
                className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-high rounded-xl text-sm font-black text-on-surface-variant hover:text-white transition-all uppercase tracking-tight border border-white/5 active:scale-95 disabled:opacity-50"
              >
                <span className={`material-symbols-outlined text-lg ${isExporting ? 'animate-bounce text-secondary' : ''}`}>download</span>
                {isExporting ? 'Exporting...' : t('export_csv')}
              </button>
            </div>
          </div>

          {/* Multi-select Filter Bar */}
          <div className="flex flex-wrap items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-white/5 shadow-inner">
            <div className={`relative group transition-all ${showAdvanced ? 'w-64 lg:w-80' : 'w-full max-w-lg'}`}>
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg group-focus-within:text-primary transition-colors">search</span>
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-surface-container-highest border-none rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary transition-all" 
                placeholder={t('search_profiles')} 
                type="text"
              />
            </div>
            
            {showAdvanced && (
              <>
                <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-4 duration-300">
                  <select 
                    value={filterPhase}
                    onChange={(e) => setFilterPhase(e.target.value)}
                    className="bg-surface-container-highest border-none rounded-xl px-4 py-2 text-xs font-black text-white hover:bg-white/5 transition-all focus:ring-1 focus:ring-primary uppercase tracking-tighter"
                  >
                    <option value="all">{t('any_phase')}</option>
                    <option value="Sales_Phase">{t('sales_phase')}</option>
                    <option value="CS_Phase">{t('cs_phase')}</option>
                  </select>

                  <select 
                    value={filterPlatform}
                    onChange={(e) => setFilterPlatform(e.target.value)}
                    className="bg-surface-container-highest border-none rounded-xl px-4 py-2 text-xs font-black text-white hover:bg-white/5 transition-all focus:ring-1 focus:ring-primary uppercase tracking-tighter"
                  >
                    <option value="all">{t('any_platform')}</option>
                    <option value="Messenger">{t('messenger')}</option>
                    <option value="TikTok Shop">{t('tiktok_shop')}</option>
                    <option value="Zalo">{t('zalo')}</option>
                    <option value="Slack">{t('slack')}</option>
                  </select>
                </div>

                <div className="flex gap-2 animate-in fade-in duration-500">
                  {filterPhase !== 'all' && (
                    <span className="px-3 py-1.5 bg-primary/20 text-primary text-[10px] font-black rounded-full border border-primary/20 flex items-center gap-2 uppercase tracking-widest animate-in fade-in zoom-in">
                      Phase: {filterPhase.replace('_', ' ')}
                      <span className="material-symbols-outlined text-xs cursor-pointer" onClick={() => setFilterPhase('all')}>close</span>
                    </span>
                  )}
                  {filterPlatform !== 'all' && (
                    <span className="px-3 py-1.5 bg-secondary/20 text-secondary text-[10px] font-black rounded-full border border-secondary/20 flex items-center gap-2 uppercase tracking-widest animate-in fade-in zoom-in">
                      Source: {filterPlatform}
                      <span className="material-symbols-outlined text-xs cursor-pointer" onClick={() => setFilterPlatform('all')}>close</span>
                    </span>
                  )}
                  {(filterPhase !== 'all' || filterPlatform !== 'all' || searchTerm) && (
                    <button 
                      onClick={() => {setSearchTerm(''); setFilterPhase('all'); setFilterPlatform('all');}}
                      className="px-3 py-1.5 text-on-surface-variant hover:text-white text-[10px] font-black transition-colors uppercase tracking-widest"
                    >
                      {t('reset_ecosystem')}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Data Table Section */}
        <div className="flex flex-col space-y-2">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-outline">
            <div className="col-span-3">{t('identity_profiling')}</div>
            <div className="col-span-2">{t('telemetry')}</div>
            <div className="col-span-2">{t('vector_source')}</div>
            <div className="col-span-2 text-center">{t('neural_phase')}</div>
            <div className="col-span-2">{t('cognitive_tags')}</div>
            <div className="col-span-1 text-right">{t('ltv')}</div>
          </div>

          {/* Table Rows */}
          <div className="space-y-3">
            {filteredContacts.length > 0 ? filteredContacts.map(contact => (
              <div 
                key={contact.id} 
                onClick={() => handleRowClick(contact.id)}
                className="grid grid-cols-12 gap-4 items-center px-6 py-5 glass-panel rounded-2xl border border-white/5 hover:border-primary/30 transition-all cursor-pointer group hover:bg-surface-container-high/40"
              >
                <div className="col-span-3 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-surface-container-high overflow-hidden border border-white/10 group-hover:border-primary/50 transition-all duration-300">
                    <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" src={contact.avatar} alt={contact.name} />
                  </div>
                  <div>
                    <p className="font-bold text-white group-hover:text-primary transition-colors tracking-tight">{contact.name}</p>
                    <p className="text-[10px] text-on-surface-variant truncate w-40 tracking-widest uppercase font-bold mt-0.5">Vector_{contact.id}</p>
                  </div>
                </div>
                <div className="col-span-2 font-mono text-xs text-on-surface-variant tracking-tighter">{contact.phone}</div>
                <div className="col-span-2 flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black ${(contact.channel || '').includes('Messenger') ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-secondary/20 text-secondary border border-secondary/20'}`}>
                    {(contact.channel || '??').substring(0, 2).toUpperCase()}
                  </div>
                  <span className="text-xs font-bold text-white">{contact.channel}</span>
                </div>
                <div className="col-span-2 flex justify-center">
                  <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-lg border shadow-sm ${contact.phase === 'Sales_Phase' ? 'bg-tertiary/10 text-tertiary border-tertiary/20' : 'bg-secondary/10 text-secondary border-secondary/20'}`}>
                    {contact.phase.replace('_', ' ')}
                  </span>
                </div>
                <div className="col-span-2 flex flex-wrap gap-1.5">
                  {contact.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="px-2 py-1 bg-surface-container-highest border border-white/5 text-on-surface-variant text-[9px] font-black rounded uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                  {contact.tags.length > 2 && <span className="text-[9px] text-outline font-black bg-white/5 px-1.5 py-1 rounded">+{contact.tags.length - 2}</span>}
                </div>
                <div className="col-span-1 text-right font-black text-secondary tracking-tighter animate-pulse">$1,240</div>
              </div>
            )) : (
              <div className="py-20 text-center glass-panel rounded-3xl border border-dashed border-white/10">
                <span className="material-symbols-outlined text-outline text-5xl mb-4">search_off</span>
                <p className="text-outline font-black uppercase tracking-widest">{t('no_profiles_found')}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Summary / Bento Bottom */}
        <div className="grid grid-cols-3 gap-6 pt-8 pb-12">
          <div className="col-span-1 p-8 bg-surface-container-low rounded-3xl border border-white/5 flex flex-col justify-between group overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 bg-secondary/5 blur-3xl rounded-full translate-y-12 -translate-x-12 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">{t('fleet_insight_efficiency')}</span>
              <div className="mt-6 flex items-end gap-3">
                <h3 className="text-6xl font-black tracking-tighter text-secondary">84.2%</h3>
                <span className="mb-2 flex items-center text-sm text-secondary font-black bg-secondary/10 px-2 py-0.5 rounded-lg border border-secondary/20">
                  <span className="material-symbols-outlined text-xs">trending_up</span> 12%
                </span>
              </div>
              <p className="mt-6 text-xs text-on-surface-variant leading-relaxed tracking-tight italic">AI neural engine observed a distinct uplift in dimensional touchpoint quality within the active ecosystem this cycle.</p>
            </div>
          </div>
          <div className="col-span-2 p-10 bg-gradient-to-br from-primary/10 via-surface-container-low to-transparent rounded-3xl border border-primary/20 relative overflow-hidden shadow-2xl group">
            <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-1000"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{t('intelligence_pulse_cluster')}</span>
                  <h4 className="text-3xl font-black mt-2 text-white tracking-tighter">{t('intent_high_density')}</h4>
                </div>
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-3xl text-primary animate-pulse">query_stats</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-10">
                <div className="p-5 bg-surface/40 backdrop-blur-md rounded-2xl border border-white/5 group-hover:border-primary/30 transition-all duration-500">
                  <p className="text-[10px] text-on-surface-variant font-black mb-1 uppercase tracking-widest text-primary/80">{t('lead_velocity')}</p>
                  <p className="text-3xl font-black text-white">+24<span className="text-sm font-medium ml-1 text-on-surface-variant">m/s</span></p>
                </div>
                <div className="p-5 bg-surface/40 backdrop-blur-md rounded-2xl border border-white/5 group-hover:border-primary/30 transition-all duration-500">
                  <p className="text-[10px] text-on-surface-variant font-black mb-1 uppercase tracking-widest text-primary/80">{t('conv_prob')}</p>
                  <p className="text-3xl font-black text-white">72<span className="text-sm font-medium ml-1 text-on-surface-variant">%</span></p>
                </div>
                <div className="p-5 bg-surface/40 backdrop-blur-md rounded-2xl border border-white/5 group-hover:border-primary/30 transition-all duration-500">
                  <p className="text-[10px] text-on-surface-variant font-black mb-1 uppercase tracking-widest text-primary/80">{t('sent_harmony')}</p>
                  <p className="text-3xl font-black text-white">0.89</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsView;
