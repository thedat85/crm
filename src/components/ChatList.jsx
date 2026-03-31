import React, { useState, useMemo } from 'react';
import useDebounce from '../hooks/useDebounce';
import { useLanguage } from '../context/LanguageContext';


const ChatList = ({ threads, activeThreadId, onSelectThread, globalSearch }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const [channelFilter, setChannelFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const filteredThreads = useMemo(() => {
    return threads.filter(thread => {
      const gsearch = (globalSearch || '').toLowerCase();
      const localSearch = debouncedSearch.toLowerCase();
      
      const matchesSearch = thread.name.toLowerCase().includes(localSearch) || thread.phone.includes(localSearch);
      const matchesGlobal = thread.name.toLowerCase().includes(gsearch) || thread.phone.includes(gsearch);
      
      const matchesChannel = channelFilter === 'All' || thread.channel === channelFilter;
      const matchesStatus = statusFilter === 'All' || thread.status === statusFilter;
      
      return matchesSearch && matchesGlobal && matchesChannel && matchesStatus;
    });
  }, [threads, debouncedSearch, channelFilter, statusFilter, globalSearch]);

  return (
    <section className="w-80 border-r border-[#c2c6d6]/15 flex flex-col bg-surface-container-low/30 overflow-hidden relative">
      <div className="p-4 border-b border-outline-variant/10 shrink-0">
        <div className="flex items-center gap-2 mb-4">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
            <input 
              className="w-full bg-surface-container border-none rounded-lg pl-9 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary" 
              placeholder={t('search_threads')} 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => showToast('Starting new context')}
            className="w-10 h-10 shrink-0 flex items-center justify-center bg-primary/10 text-primary hover:bg-primary hover:text-on-primary transition-all rounded-lg border border-primary/20"
            title={t('new_context') || 'Start a new context'}
          >
            <span className="material-symbols-outlined text-lg">edit_square</span>
          </button>
        </div>
        <div className="flex flex-col gap-3">
           <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {[
                { id: 'All', label: t('neural_feed') },
                { id: 'Sales AI', label: t('sales') },
                { id: 'CS AI', label: t('support') },
                { id: 'Urgent', label: t('urgent') }
              ].map(chip => (
                <button 
                  key={chip.id}
                  onClick={() => setStatusFilter(chip.id === 'Urgent' ? 'All' : chip.id)}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${
                    (statusFilter === chip.id) || (chip.id === 'Urgent' && statusFilter === 'All' && threads.some(t => t.needsHuman))
                    ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20' 
                    : 'bg-surface-container-high border-outline-variant/10 text-on-surface-variant hover:border-primary/50'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
           </div>
           
           <div className="flex gap-2">
              <select 
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value)}
                className="flex-1 bg-surface-container-high border border-outline-variant/5 rounded-xl px-3 py-2 text-[10px] font-black uppercase text-on-surface-variant cursor-pointer hover:bg-surface-container-highest transition-colors"
              >
                <option value="All">{t('all_channels')}</option>
                <option value="Messenger">{t('messenger')}</option>
                <option value="TikTok Shop">{t('tiktok_shop')}</option>
              </select>
           </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {filteredThreads.map(thread => (
          <div 
            key={thread.id}
            onClick={() => onSelectThread(thread.id)}
            className={`p-4 border-b border-outline-variant/5 cursor-pointer transition-all relative ${activeThreadId === thread.id ? 'bg-primary/5 border-l-4 border-primary' : 'hover:bg-surface-container'}`}
          >
            <div className="flex justify-between items-start mb-1">
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-lg ${thread.channel === 'Messenger' ? 'text-blue-400' : 'text-pink-400'}`}>
                  {thread.channel === 'Messenger' ? 'chat' : 'shopping_bag'}
                </span>
                <span className={`font-bold text-sm ${activeThreadId === thread.id ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                  {thread.name}
                </span>
              </div>
              <span className="text-[10px] text-on-surface-variant">{thread.timestamp}</span>
            </div>
            <p className="text-xs text-on-surface-variant truncate pr-4">{thread.lastMessage}</p>
            <div className="flex gap-2 mt-3">
              {thread.tags.map(tag => (
                <span key={tag} className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase ${tag === 'VIP' ? 'bg-error-container/30 text-error' : 'bg-secondary-container/20 text-secondary'}`}>
                  {tag}
                </span>
              ))}
            </div>
            {/* AI Status & Follow-up Badges */}
            <div className="flex items-center gap-3 mt-4">
              {thread.botActive && (
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary/5 border border-secondary/20 shadow-[0_0_8px_rgba(78,222,163,0.1)] animate-pulse shadow-secondary/5">
                   <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_5px_#4edea3]"></span>
                   <span className="text-[8px] font-black uppercase text-secondary tracking-widest">{thread.phase === 'Sales_Phase' ? 'Sales AI' : 'Support AI'}</span>
                </div>
              )}
              {thread.nextFollowUp && (
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/5 border border-primary/20 shadow-[0_0_8px_rgba(173,198,255,0.1)] group-hover:bg-primary/10 transition-colors">
                   <span className="material-symbols-outlined text-[10px] text-primary">schedule</span>
                   <span className="text-[8px] font-black uppercase text-primary tracking-widest">{thread.nextFollowUp}</span>
                </div>
              )}
              
              {/* Pulsing Indicator for Human Takeover */}
              {thread.needsHuman && (
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 bg-error rounded-full pulse-red shadow-[0_0_10px_#ffb4ab]"></div>
                  <span className="text-[9px] font-black text-error uppercase tracking-tighter">{t('human_req')}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Local Toast UI */}
      {toastMessage && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-[#0b1326] border border-primary/30 shadow-[0_0_32px_rgba(173,198,255,0.2)] px-4 py-2 rounded-xl animate-in fade-in duration-300 z-50 flex items-center gap-2 whitespace-nowrap">
          <span className="material-symbols-outlined text-primary text-[10px] animate-pulse">check_circle</span>
          <span className="text-[8px] font-black uppercase tracking-widest text-primary">{toastMessage}</span>
        </div>
      )}
    </section>
  );
};

export default ChatList;
