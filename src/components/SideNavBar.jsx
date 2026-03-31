import React from 'react';
import { useLanguage } from '../context/LanguageContext';


const SideNavBar = ({ onOpenSettings, currentView, onViewChange }) => {
  const { t } = useLanguage();
  const [toastMessage, setToastMessage] = React.useState('');

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };
  
  const navItems = [
    { id: 'omnichannel', label: t('inbox'), icon: 'forum' },
    { id: 'sales_ai', label: t('sales_intel'), icon: 'rocket_launch' },
    { id: 'support_ai', label: t('support_engine'), icon: 'support_agent' },
    { id: 'contacts', label: t('contacts'), icon: 'contact_page' },
    { id: 'analytics', label: t('analytics'), icon: 'insert_chart' },
    { id: 'team', label: t('team_mgmt'), icon: 'group' },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-full w-64 border-r border-[#c2c6d6]/15 bg-[#0b1326] py-6 gap-4 shrink-0 relative z-20">
      <div className="px-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center border border-primary/20">
            <span className="material-symbols-outlined text-primary text-xl">hub</span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-on-surface leading-tight">{t('inbox')}</h3>
            <p className="text-[10px] uppercase tracking-widest text-secondary font-semibold">{t('ai_agent_active')}</p>
          </div>
        </div>
      </div>
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all cursor-pointer group ${
              currentView === item.id
                ? 'text-[#adc6ff] font-bold bg-[#adc6ff]/5 border-r-2 border-[#adc6ff]'
                : 'text-[#c2c6d6] hover:bg-[#adc6ff]/5 hover:translate-x-1'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === item.id ? "'FILL' 1" : "'FILL' 0" }}>
              {item.icon}
            </span>
            <span className="text-xs uppercase tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto px-3 flex flex-col gap-1 relative">
        <button 
          onClick={onOpenSettings}
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-[#c2c6d6] hover:bg-[#adc6ff]/10 hover:text-primary transition-all group"
        >
          <span className="material-symbols-outlined group-hover:rotate-90 transition-transform duration-500">settings</span>
          <span className="text-xs uppercase tracking-wide">{t('automation')}</span>
        </button>
        <button onClick={() => showToast('Connecting to Neural Docs')} className="flex items-center gap-4 px-4 py-3 rounded-xl text-[#c2c6d6] hover:bg-[#adc6ff]/5 transition-all">
          <span className="material-symbols-outlined">help_outline</span>
          <span className="text-xs uppercase tracking-wide">{t('support')}</span>
        </button>

        {/* Local Toast UI */}
        {toastMessage && (
          <div className="absolute -top-12 left-4 bg-[#0b1326] border border-primary/30 shadow-[0_0_32px_rgba(173,198,255,0.2)] px-4 py-2 rounded-xl animate-in slide-in-from-bottom-2 fade-in duration-300 z-50 flex items-center gap-2 whitespace-nowrap">
            <span className="material-symbols-outlined text-primary text-[10px] animate-pulse">check_circle</span>
            <span className="text-[8px] font-black uppercase tracking-widest text-primary">{toastMessage}</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default SideNavBar;
