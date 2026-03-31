import React from 'react';
import { staffList } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';


const TeamView = ({ onSelectThread, onViewChange, globalSearch }) => {
  const { t } = useLanguage();
  const [isRebalancing, setIsRebalancing] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState('');
  
  // Logic: Filter staff based on global search
  const filteredStaff = React.useMemo(() => {
    if (!globalSearch) return staffList;
    const term = globalSearch.toLowerCase();
    return staffList.filter(staff => 
      staff.name.toLowerCase().includes(term) || 
      staff.role.toLowerCase().includes(term)
    );
  }, [globalSearch]);

  const [teamStatus, setTeamStatus] = React.useState(
    staffList.reduce((acc, staff) => ({ ...acc, [staff.id]: staff.status }), {})
  );

  // Maintain individual load states to simulate dynamic CRM
  const [teamLoads, setTeamLoads] = React.useState(
    staffList.reduce((acc, staff) => ({ ...acc, [staff.id]: staff.id === 'usr_002' ? 12 : 6 }), {})
  );

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleRebalance = () => {
    setIsRebalancing(true);
    // Simulate complex AI calculation network delay
    setTimeout(() => {
      // Redistribute mock loads evenly to online staff
      const onlineStaff = staffList.filter(s => teamStatus[s.id] === 'online');
      if (onlineStaff.length > 0) {
        setTeamLoads(prev => {
           let newLoads = { ...prev };
           onlineStaff.forEach(s => newLoads[s.id] = Math.floor(Math.random() * 4) + 6); // Load between 6-9
           return newLoads;
        });
      }
      setIsRebalancing(false);
      showToast('Ecosystem Rebalanced: Loads redistributed to active nodes.');
    }, 2500);
  };

  const toggleStatus = (id) => {
    setTeamStatus(prev => ({
      ...prev,
      [id]: prev[id] === 'online' ? 'offline' : 'online'
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto p-10 bg-surface-dim scroll-smooth relative">
      <div className="max-w-[1440px] mx-auto w-full">
        {/* Editorial Header */}
        <section className="mb-16">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-secondary text-[11px] font-black tracking-[0.4em] uppercase mb-4 block">{t('neural_resource_allocation')}</span>
              <h2 className="text-6xl font-black text-on-surface tracking-tighter mb-6">{t('fleet_management')}</h2>
              <p className="text-on-surface-variant max-w-2xl text-xl leading-relaxed font-medium tracking-tight opacity-80">
                {t('fleet_description')}
              </p>
            </div>
            <div className="flex gap-6">
              <div className="bg-surface-container-high px-8 py-6 rounded-[1.5rem] text-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] min-w-[160px] border border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="block text-outline text-[10px] uppercase tracking-[0.2em] mb-2 font-black relative z-10">{t('active_agents')}</span>
                <span className="text-4xl font-black text-primary tracking-tighter relative z-10">{staffList.length}<span className="text-lg text-outline-variant ml-1">/ 50</span></span>
              </div>
              <div className="bg-surface-container-high px-8 py-6 rounded-[1.5rem] text-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] min-w-[160px] border border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="block text-outline text-[10px] uppercase tracking-[0.2em] mb-2 font-black relative z-10">{t('neural_sync')}</span>
                <span className="text-4xl font-black text-secondary tracking-tighter relative z-10">98.4%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Auto-Balance Section (Premium Highlight) */}
        <section className="mb-14">
          <div className="relative p-10 rounded-[2.5rem] overflow-hidden glass-panel group border border-white/5 shadow-2xl">
            <div className={`absolute inset-0 bg-gradient-to-r from-secondary/10 to-transparent transition-opacity duration-1000 ${isRebalancing ? 'opacity-100' : 'opacity-40'}`}></div>
            {isRebalancing && (
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-secondary animate-rebalance-line shadow-[0_0_15px_#4edea3]"></div>
              </div>
            )}
            <div className="relative z-10 flex flex-col lg:row items-center justify-between gap-10">
              <div className="flex items-center gap-8">
                <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center border border-secondary/20 shadow-[0_0_30px_rgba(78,222,163,0.1)] transition-all duration-500 ${isRebalancing ? 'bg-secondary text-on-secondary rotate-180 scale-110' : 'bg-secondary/10 text-secondary'}`}>
                  <span className={`material-symbols-outlined text-4xl ${isRebalancing ? 'animate-spin' : ''}`}>{isRebalancing ? 'sync' : 'auto_awesome'}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-2 tracking-tighter">{t('auto_balance_intel')}</h3>
                  <p className="text-on-surface-variant text-base max-w-xl tracking-tight leading-relaxed font-medium">{t('auto_balance_description')}</p>
                </div>
              </div>
              <button 
                onClick={handleRebalance}
                disabled={isRebalancing}
                className={`whitespace-nowrap px-10 py-5 rounded-2xl font-black text-xs transition-all flex items-center gap-4 active:scale-95 uppercase tracking-[0.2em] shadow-2xl ${isRebalancing ? 'bg-surface-container-highest text-outline cursor-not-allowed' : 'bg-secondary text-on-secondary hover:brightness-110 hover:shadow-[0_0_32px_rgba(78,222,163,0.3)]'}`}
              >
                <span className="material-symbols-outlined">{isRebalancing ? 'hourglass_empty' : 'insights'}</span>
                {isRebalancing ? t('rebalancing_pathways') : t('rebalance_ecosystem')}
              </button>
            </div>
          </div>
        </section>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredStaff.map((member, idx) => (
            <div 
              key={member.id} 
              className={`glass-panel rounded-[2rem] p-8 transition-all hover:translate-y-[-8px] group border border-white/5 relative overflow-hidden shadow-xl hover:shadow-2xl hover:bg-surface-container-high/40 ${teamStatus[member.id] === 'offline' ? 'opacity-60' : ''}`}
            >
              {isRebalancing && (
                <div className="absolute top-0 left-0 w-full h-full bg-secondary/5 animate-pulse pointer-events-none"></div>
              )}
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="flex gap-5">
                  <div className="relative group/avatar cursor-pointer" onClick={() => toggleStatus(member.id)}>
                    <img className={`w-16 h-16 rounded-2xl object-cover transition-all duration-700 bg-surface-container-high border-2 border-white/5 group-hover/avatar:border-primary/50 ${teamStatus[member.id] === 'online' ? 'grayscale-0' : 'grayscale'}`} src={member.avatar} alt={member.name} />
                    <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-[#0b1326] shadow-lg transition-colors duration-500 ${teamStatus[member.id] === 'online' ? 'bg-secondary' : 'bg-outline-variant'}`}></span>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center rounded-2xl transition-opacity">
                      <span className="material-symbols-outlined text-white text-xl">power_settings_new</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xl tracking-tight group-hover:text-primary transition-colors">{member.name}</h4>
                    <span className={`text-[9px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded-lg mt-2 inline-block border ${member.role === 'Team Lead' ? 'text-tertiary bg-tertiary/10 border-tertiary/20' : 'text-primary bg-primary/10 border-primary/20'}`}>
                      {member.role}
                    </span>
                  </div>
                </div>
                <div onClick={() => showToast(`Opening profile options for ${member.name}`)} className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-white/5 cursor-pointer text-outline hover:text-white transition-all">
                  <span className="material-symbols-outlined">more_vert</span>
                </div>
              </div>
              
              <div className="space-y-6 relative z-10">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-outline">
                    <span>{t('cognitive_load')}</span>
                    <span className="text-white tabular-nums">{teamStatus[member.id] === 'online' ? teamLoads[member.id] : 0} <span className="text-outline-variant font-medium">/ 15</span></span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden shadow-inner border border-white/5">
                    <div className={`h-full rounded-full transition-all duration-[2s] ease-out-expo ${isRebalancing ? 'bg-secondary animate-pulse' : 'bg-primary'}`} style={{ width: teamStatus[member.id] === 'online' ? `${(teamLoads[member.id] / 15) * 100}%` : '0%' }}></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-container-high/50 p-4 rounded-2xl border border-white/5 group/shift">
                    <span className="text-[10px] text-outline uppercase block mb-1 font-black tracking-widest group-hover/shift:text-white transition-colors">{t('shift_vector')}</span>
                    <span className="text-sm font-bold text-white tracking-tight tabular-nums">08:00 AM</span>
                  </div>
                  <div className="bg-surface-container-high/50 p-4 rounded-2xl border border-white/5 group/avail">
                    <span className="text-[10px] text-outline uppercase block mb-1 font-black tracking-widest group-hover/avail:text-white transition-colors">{t('resonance')}</span>
                    <span className={`text-sm font-bold tracking-tight ${teamStatus[member.id] === 'online' ? 'text-secondary' : 'text-outline-variant'}`}>
                      {teamStatus[member.id] === 'online' ? 'HIGH' : 'OFFLINE'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Provision New Agent Slot */}
          <div onClick={() => showToast('Opening provisioning wizard')} className="glass-panel rounded-[2rem] p-8 transition-all hover:bg-primary/5 group flex flex-col items-center justify-center border-2 border-dashed border-white/10 hover:border-primary/50 cursor-pointer shadow-xl hover:shadow-primary/5">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all shadow-lg group-hover:scale-110">
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-3xl">person_add</span>
            </div>
            <h4 className="text-white font-black text-xl mb-2 group-hover:text-primary transition-colors">{t('provision_agent')}</h4>
            <p className="text-outline text-xs uppercase tracking-widest font-bold group-hover:text-primary/70">{t('neural_capacity')} +15</p>
          </div>
        </div>

        {/* Bottom Visualization Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-panel rounded-[2.5rem] p-10 relative overflow-hidden group border border-white/5 shadow-2xl bg-surface-container-low/40">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="flex justify-between items-start relative z-10">
              <div>
                <h4 className="text-3xl font-black text-white tracking-tighter">Ecosystem Resonance</h4>
                <p className="text-on-surface-variant text-base font-medium tracking-tight mt-1">Real-time throughput comparison across temporal clusters.</p>
              </div>
              <div className="flex gap-2 p-1.5 bg-surface-container-highest rounded-2xl border border-white/10">
                <span className="px-5 py-2.5 bg-primary text-on-primary text-[10px] font-black rounded-xl uppercase tracking-widest shadow-xl">Live Sync</span>
                <span onClick={() => showToast('Historical data unavailable')} className="px-5 py-2.5 text-outline hover:text-white transition-all text-[10px] font-black rounded-xl uppercase tracking-widest cursor-pointer">Historical</span>
              </div>
            </div>
            <div className="mt-14 flex items-end gap-6 h-48 relative z-10">
              {[60, 85, 45, 70, 95, 65, 80].map((h, i) => (
                <div onClick={() => showToast(`Resonance level: ${h}%`)} key={i} className="flex-1 relative group/bar cursor-help" style={{ height: `${h}%` }}>
                  <div className={`absolute inset-0 rounded-t-xl opacity-10 blur-2xl transition-all duration-1000 ${i % 2 === 0 ? 'bg-primary group-hover/bar:opacity-40' : 'bg-secondary group-hover/bar:opacity-40'}`}></div>
                  <div className={`h-full w-full rounded-t-xl transition-all duration-700 relative overflow-hidden ${i % 2 === 0 ? 'bg-primary/20 group-hover/bar:bg-primary/40' : 'bg-secondary/20 group-hover/bar:bg-secondary/40'}`}>
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent"></div>
                  </div>
                  <div className={`absolute -top-10 left-1/2 -translate-x-1/2 font-black text-sm opacity-0 group-hover/bar:opacity-100 transition-all duration-300 transform group-hover/bar:translate-y-[-4px] ${i % 2 === 0 ? 'text-primary' : 'text-secondary'}`}>{h}%</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-between text-[11px] text-outline font-black tracking-[0.3em] uppercase px-2">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>

          <div className="glass-panel rounded-[2.5rem] p-10 flex flex-col justify-between border border-white/5 shadow-2xl relative overflow-hidden group/alert">
            <div className="absolute top-0 right-0 w-32 h-32 bg-error/10 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="relative z-10">
              <span className="text-error text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">{t('intelligence_alert')}</span>
              <h4 className="text-2xl font-black text-white tracking-tighter mb-4 leading-tight">{t('neural_load_warning')}</h4>
              <p className="text-on-surface-variant font-medium text-sm leading-relaxed mb-8 italic">"Cluster 7 is experiencing 94% concurrent interaction load. Suggesting immediate activation of 3 reserve human nodes."</p>
            </div>
            <button onClick={() => showToast('Reserve nodes deployed to Cluster 7')} className="w-full py-4 bg-error text-white font-black text-xs rounded-2xl hover:brightness-110 shadow-xl shadow-error/20 transition-all active:scale-95 uppercase tracking-[0.2em] relative z-10">
              {t('authorize_reserve_nodes')}
            </button>
          </div>
        </div>
      </div>
      
      {/* Contextual Floating Action Button */}
      <div className="fixed bottom-10 right-10 z-50">
        <button 
          onClick={handleRebalance}
          disabled={isRebalancing}
          className={`w-16 h-16 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group border border-white/10 relative overflow-hidden ${isRebalancing ? 'bg-surface-container-highest cursor-not-allowed' : 'bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-primary/30'}`}
        >
          {isRebalancing ? (
            <span className="material-symbols-outlined animate-spin text-outline">sync</span>
          ) : (
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          )}
          <span className="absolute right-full mr-6 bg-surface-container-high text-white text-[10px] py-3 px-5 rounded-2xl opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none border border-white/10 shadow-2xl uppercase tracking-[0.2em] font-black">Instant Neural Sync</span>
        </button>
      </div>
      
      {/* Local Toast UI */}
      {toastMessage && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#0b1326] border border-primary/30 shadow-[0_0_32px_rgba(173,198,255,0.2)] px-6 py-3 rounded-2xl animate-in slide-in-from-bottom-4 fade-in duration-300 z-50 flex items-center gap-3 whitespace-nowrap hidden lg:flex">
          <span className="material-symbols-outlined text-primary text-sm animate-pulse">check_circle</span>
          <span className="text-[10px] font-black uppercase tracking-widest text-primary">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default TeamView;
