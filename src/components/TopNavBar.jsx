import React, { useState, useEffect, useRef } from 'react';
import { staffList } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const TopNavBar = ({ currentView, onViewChange, globalSearch, setGlobalSearch }) => {
  const { locale, toggleLanguage, t } = useLanguage();
  const { currentUser, switchUser, logout } = useAuth();

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getHeaderTitle = () => {
    switch (currentView) {
      case 'sales_ai': return t('sales_intel');
      case 'support_ai': return t('support_engine');
      case 'contacts': return t('contacts');
      case 'analytics': return t('analytics');
      case 'team': return t('team_mgmt');
      default: return t('inbox');
    }
  };

  const getSearchPlaceholder = () => {
    switch (currentView) {
      case 'contacts': return t('search_directory');
      case 'analytics': return t('search_insights');
      case 'team': return t('search_fleet');
      default: return t('search_placeholder');
    }
  };

  const handleLogout = () => {
    setIsProfileOpen(false);
    logout();
  };

  return (
    <header className="flex justify-between items-center px-8 h-18 w-full sticky top-0 z-50 backdrop-blur-xl bg-[#0b1326]/80 border-b border-white/5 shrink-0 shadow-[0_4px_32px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-10 flex-1">
        <div className="flex flex-col relative group/logo cursor-pointer">
          <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary/20 rounded-full blur-md pulse-ai opacity-0 group-hover/logo:opacity-100 transition-opacity"></div>
          <span className="text-[11px] font-black text-on-surface-variant tracking-[0.3em] uppercase leading-none mb-1.5 opacity-60">{t('omnichannel_ai')}</span>
          <span className="text-lg font-black text-white tracking-tighter uppercase leading-none flex items-center gap-2">
            {getHeaderTitle()}
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-ai shadow-[0_0_10px_rgba(173,198,255,0.8)]"></span>
          </span>
        </div>
        
        <nav className="hidden xl:flex items-center gap-8 ml-4">
          {[
            { id: 'omnichannel', label: t('inbox') },
            { id: 'analytics', label: t('insights') },
            { id: 'team', label: t('fleet') }
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`text-[10px] font-black transition-all uppercase tracking-[0.2em] relative py-2 ${currentView === item.id ? 'text-primary' : 'text-on-surface-variant hover:text-white'}`}
            >
              {item.label}
              {currentView === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(173,198,255,0.6)] animate-in fade-in duration-500"></span>
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden lg:flex items-center gap-3 bg-surface-container-high/40 px-5 py-2 rounded-2xl border border-white/10 shadow-inner group">
           <span className="material-symbols-outlined text-outline text-base animate-pulse">sync_alt</span>
           <span className="text-[9px] uppercase font-black text-on-surface-variant tracking-widest leading-none">{t('global_shift')}:</span>
           <select 
             value={currentUser?.id || ''}
             onChange={(e) => switchUser(e.target.value)}
             className="bg-transparent border-none text-[10px] font-black text-primary focus:ring-0 cursor-pointer uppercase tracking-tighter p-0"
           >
              {staffList.map(staff => (
                <option className="bg-[#0b1326] text-white text-xs font-medium" key={staff.id} value={staff.id}>{staff.name.split(' ')[0]} ({staff.role.split(' ')[0]})</option>
              ))}
           </select>
        </div>

        <div className="relative hidden md:block w-64 group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-base group-focus-within:text-primary transition-all duration-300">search</span>
          <input 
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="w-full bg-surface-container-high/40 border border-white/5 rounded-2xl pl-11 pr-5 py-2.5 text-xs text-white placeholder:text-outline-variant font-medium focus:ring-1 focus:ring-primary focus:bg-surface-container-high/80 transition-all shadow-inner group-hover:border-white/10" 
            placeholder={getSearchPlaceholder()}
            type="text"
          />
        </div>

        <div className="flex items-center gap-5 text-on-surface-variant">
          {/* Notifications Section */}
          <div className="relative" ref={notificationsRef}>
            <button 
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen);
                setIsProfileOpen(false);
              }}
              className={`material-symbols-outlined hover:text-primary transition-all relative transform hover:scale-110 active:scale-95 ${isNotificationsOpen ? 'text-primary' : ''}`}
            >
              notifications
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-[#0b1326] animate-bounce shadow-[0_0_8px_rgba(255,180,171,0.5)]"></span>
            </button>
            
            {isNotificationsOpen && (
              <div className="absolute top-12 right-0 w-80 bg-surface-container-high/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-2xl z-50 p-6 animate-in slide-in-from-top-4 duration-300">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">{t('alerts')}</h3>
                  <span onClick={() => showToast('All notifications cleared')} className="text-[9px] font-black text-primary uppercase tracking-widest cursor-pointer hover:underline">{t('clear_all')}</span>
                </div>
                <div className="space-y-4">
                  {[
                    { icon: 'bolt', text: 'Critical Lead Drop-off in Sector 4', time: '2m ago', color: 'text-error' },
                    { icon: 'sync', text: 'System-wide Neural Sync Complete', time: '14m ago', color: 'text-secondary' },
                    { icon: 'psychology', text: 'New Interaction Analysis Ready', time: '1h ago', color: 'text-primary' }
                  ].map((note, i) => (
                    <div key={i} onClick={() => showToast(`Opening: ${note.text}`)} className="flex gap-4 group cursor-pointer hover:bg-white/5 p-2 rounded-xl transition-all">
                      <div className={`w-8 h-8 rounded-lg bg-surface-container border border-white/5 flex items-center justify-center ${note.color}`}>
                        <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>{note.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-[11px] font-bold text-on-surface leading-snug group-hover:text-white transition-colors">{note.text}</p>
                        <p className="text-[9px] text-outline font-black uppercase tracking-widest mt-1">{note.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => showToast('Navigating to full history log')} className="w-full mt-6 py-3 bg-surface-container border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant hover:text-white transition-all">
                  {t('history')}
                </button>
              </div>
            )}
          </div>

          {/* Profile Section */}
          <div className="relative" ref={profileRef}>
            <div 
              onClick={() => {
                setIsProfileOpen(!isProfileOpen);
                setIsNotificationsOpen(false);
              }}
              className="w-10 h-10 rounded-xl overflow-hidden border-2 border-white/5 group cursor-pointer hover:border-primary/40 transition-all shadow-xl hover:rotate-3"
            >
              <img 
                alt="Profile" 
                src={currentUser?.avatar}
                className={`w-full h-full object-cover transition-all duration-500 ${isProfileOpen ? 'grayscale-0 scale-110' : 'grayscale'}`}
              />
            </div>

            {isProfileOpen && (
              <div className="absolute top-12 right-0 w-72 bg-surface-container-high/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-2xl z-50 p-6 animate-in slide-in-from-top-4 duration-300">
                {/* Profile Header */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 rounded-2xl border-4 border-primary/20 mx-auto mb-4 overflow-hidden shadow-2xl">
                    <img src={currentUser?.avatar} className="w-full h-full object-cover" alt="Avatar" />
                  </div>
                  <h3 className="text-base font-black text-white tracking-tight">{currentUser?.name}</h3>
                  <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-1">{currentUser?.role}</p>
                  <div className="flex items-center justify-center gap-2 mt-3">
                    <span className={`w-2 h-2 rounded-full ${currentUser?.status === 'Active' ? 'bg-secondary shadow-[0_0_6px_#4edea3]' : 'bg-outline'}`}></span>
                    <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">{currentUser?.status}</span>
                  </div>
                </div>

                {/* Channel Badges */}
                {currentUser?.channels && (
                  <div className="flex justify-center gap-2 mb-6">
                    {currentUser.channels.map(ch => (
                      <span key={ch} className="px-3 py-1 bg-surface-container border border-white/5 rounded-lg text-[9px] font-black text-on-surface-variant uppercase tracking-widest">
                        {ch}
                      </span>
                    ))}
                  </div>
                )}
                
                {/* Profile Actions */}
                <div className="space-y-1 mb-6 border-t border-white/5 pt-4">
                  {[
                    { icon: 'person', label: t('identity'), action: () => showToast(`${t('identity')} verification initiated`) },
                    { icon: 'settings', label: t('config'), action: () => showToast('Configuration panel locked') },
                    { icon: 'verified_user', label: t('calibration'), action: () => showToast('Security calibration: MFA Active') }
                  ].map((item, i) => (
                    <button 
                      key={i} 
                      onClick={item.action}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all text-on-surface-variant hover:text-white group"
                    >
                      <span className="material-symbols-outlined text-lg opacity-50 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                      <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                      <span className="material-symbols-outlined text-sm ml-auto opacity-0 group-hover:opacity-50 transition-opacity">chevron_right</span>
                    </button>
                  ))}
                </div>

                {/* Logout */}
                <button 
                  onClick={handleLogout}
                  className="w-full py-3.5 bg-error/10 hover:bg-error/20 border border-error/20 text-error rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <span className="material-symbols-outlined text-base">logout</span>
                  {t('terminate')}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 bg-surface-container-high/30 p-1.5 rounded-xl border border-white/5">
          <button 
            onClick={() => locale !== 'en' && toggleLanguage()}
            className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${locale === 'en' ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'text-on-surface-variant hover:text-white'}`}
          >
            EN
          </button>
          <button 
            onClick={() => locale !== 'vi' && toggleLanguage()}
            className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${locale === 'vi' ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'text-on-surface-variant hover:text-white'}`}
          >
            VI
          </button>
        </div>

        <button onClick={() => showToast('Neural matrices synchronized')} className="flex items-center gap-3 bg-secondary px-6 py-2.5 rounded-xl text-[10px] font-black text-on-secondary shadow-lg shadow-secondary/20 hover:brightness-110 active:scale-95 transition-all uppercase tracking-[0.2em] group shrink-0">
          <span className="material-symbols-outlined text-sm group-hover:rotate-180 transition-transform">sync_saved_locally</span>
          {t('deploy_sync')}
        </button>
      </div>

      {/* Local Toast UI */}
      {toastMessage && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-[#0b1326] border border-primary/30 shadow-[0_0_32px_rgba(173,198,255,0.2)] px-6 py-3 rounded-2xl animate-in fade-in duration-300 z-50 flex items-center gap-3 whitespace-nowrap">
          <span className="material-symbols-outlined text-primary text-sm animate-pulse">check_circle</span>
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">{toastMessage}</span>
        </div>
      )}
    </header>
  );
};

export default TopNavBar;
