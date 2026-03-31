import React from 'react';
import { supportMetrics } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';


const SupportAIDashboard = ({ onSelectThread, onViewChange }) => {
  const { t } = useLanguage();
  const [gaugeOffset, setGaugeOffset] = React.useState(364.4);


  React.useEffect(() => {
    // Animate gauge on mount
    const targetOffset = 439.8 * (1 - 0.92); // 92% of 439.8
    const timer = setTimeout(() => {
      setGaugeOffset(targetOffset);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleQueueClick = (id) => {
    // Map queue items to demo threads
    const threadId = id === 'q1' ? '1' : (id === 'q2' ? '2' : '3');
    onSelectThread(threadId);
    onViewChange('omnichannel');
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-dim scroll-smooth">
      <div className="max-w-[1440px] mx-auto grid grid-cols-12 gap-8">
        {/* Center Column: CSAT & AI Performance */}
        <section className="col-span-12 lg:col-span-8 space-y-8">
          <header className="flex items-end justify-between">
            <div>
              <h2 className="text-4xl font-black tracking-tighter text-white mb-2">{t('neural_support_engine')}</h2>
              <div className="flex gap-4">
                <span className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-secondary/10 text-secondary text-[10px] font-black border border-secondary/20 shadow-lg shadow-secondary/5">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#4edea3]"></span>
                  {t('ai_cognition_active')}
                </span>
                <span className="text-on-surface-variant text-[10px] font-black self-center tracking-[0.2em] uppercase">{t('fleet_status_synced')}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-outline font-black uppercase tracking-[0.3em] mb-1">{t('global_csat_benchmark')}</p>
              <p className="text-5xl font-black text-white tracking-tighter">{supportMetrics.csat}<span className="text-xl text-secondary ml-1">/5</span></p>
            </div>
          </header>

          {/* Metrics Bento Grid */}
          <div className="grid grid-cols-3 gap-8">
            {/* CSAT Gauges */}
            <div className="col-span-1 bg-surface-container-low p-8 rounded-[2rem] relative overflow-hidden group border border-white/5 shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-[80px] -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-6">{t('neural_resolution')}</p>
              <div className="relative flex items-center justify-center py-6">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle className="text-surface-container-highest" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="12"></circle>
                  <circle 
                    className="text-secondary transition-all duration-[2s] ease-out-expo" 
                    cx="80" 
                    cy="80" 
                    fill="transparent" 
                    r="70" 
                    stroke="currentColor" 
                    strokeWidth="12"
                    strokeDasharray="439.8"
                    strokeDashoffset={gaugeOffset}
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(78,222,163,0.4))' }}
                  ></circle>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-black text-white tracking-tighter leading-none">92</span>
                  <span className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest mt-1">{t('percent')}</span>
                </div>
              </div>
              <p className="text-center text-[11px] text-on-surface-variant mt-4 font-bold tracking-tight">{t('active_resonance')}: <span className="text-secondary">+2.4% {t('optimal')}</span></p>
            </div>

            {/* Resolution Metrics */}
            <div className="col-span-2 bg-surface-container-low p-8 rounded-[2rem] flex flex-col justify-between border border-white/5 shadow-2xl relative overflow-hidden group/metrics">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">{t('ecosystem_resolution')}</p>
                  <h4 className="text-xl font-black text-white tracking-tighter mt-1">{t('cross_platform_efficiency')}</h4>
                </div>
                <div className="h-10 w-10 rounded-xl bg-surface-container-high border border-white/10 flex items-center justify-center text-secondary shadow-lg">
                  <span className="material-symbols-outlined text-xl">auto_awesome</span>
                </div>
              </div>
              <div className="space-y-8 mt-8 relative z-10">
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-widest text-secondary">{t('neural_autonomous_resolution')}</span>
                    <span className="text-xl font-black text-white tracking-tighter">{supportMetrics.resolutionRate}</span>
                  </div>
                  <div className="h-2.5 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner border border-white/5">
                    <div className="h-full bg-secondary w-[94%] rounded-full shadow-[0_0_15px_rgba(78,222,163,0.3)] animate-in slide-in-from-left duration-[1.5s]"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">{t('human_intelligence_escalation')}</span>
                    <span className="text-xl font-black text-white tracking-tighter">6%</span>
                  </div>
                  <div className="h-2.5 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner border border-white/5">
                    <div className="h-full bg-primary w-[6%] rounded-full shadow-[0_0_15px_rgba(173,198,255,0.3)] animate-in slide-in-from-left duration-[1.5s]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: t('avg_latency'), value: supportMetrics.avgResponseTime, color: 'text-white' },
              { label: t('active_streams'), value: '1,429', color: 'text-white' },
              { label: t('neural_deflection'), value: '72.8%', color: 'text-secondary' },
              { label: t('handover_rate'), value: '42/hr', color: 'text-primary' }
            ].map((stat, i) => (
              <div key={i} className="bg-surface-container-low p-6 rounded-2xl border border-white/5 shadow-xl hover:bg-surface-container transition-all group cursor-help">
                <p className="text-[9px] font-black text-outline uppercase mb-2 tracking-[0.2em] group-hover:text-white transition-colors">{stat.label}</p>
                <p className={`text-3xl font-black tracking-tighter ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Detailed Visual: Neural Processing Feed */}
          <div className="bg-surface-container-low rounded-[2rem] p-10 h-[420px] relative overflow-hidden shadow-2xl border border-white/5 group/flow">
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent z-10 opacity-80"></div>
            <div className="flex justify-between items-center mb-10 relative z-20">
              <div>
                <h3 className="text-2xl font-black text-white tracking-tighter">{t('cognitive_signal_analysis')}</h3>
                <p className="text-[10px] text-outline font-black uppercase tracking-widest mt-1">{t('intent_vector_clustering')}</p>
              </div>
              <div className="flex gap-2 p-1 bg-surface-container-highest rounded-xl border border-white/5">
                <button className="px-4 py-2 rounded-lg bg-primary text-on-primary text-[9px] font-black uppercase tracking-widest shadow-xl">{t('real_time')}</button>
                <button className="px-4 py-2 rounded-lg text-outline hover:text-white transition-colors text-[9px] font-black uppercase tracking-widest">{t('history')}</button>
              </div>
            </div>
            <div className="relative w-full h-full flex items-center justify-center pb-20">
              <div className="absolute inset-0 flex flex-col justify-around p-4 z-20">
                <div className="glass-panel p-6 rounded-2xl border border-white/10 w-72 translate-x-12 translate-y-4 shadow-2xl animate-in fade-in slide-in-from-left duration-700">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_8px_#4edea3]"></span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary">{t('intent_cluster_identified')}</span>
                  </div>
                  <p className="text-[11px] text-on-surface leading-relaxed tracking-tight italic font-medium">"Neural engine mapping dimensional user intent for recursive MFA recovery protocol..."</p>
                </div>
                <div className="glass-panel p-6 rounded-2xl border border-white/10 w-72 self-end -translate-x-12 -translate-y-8 shadow-2xl animate-in fade-in slide-in-from-right duration-700 delay-300">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_#adc6ff]"></span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{t('automated_response_vector')}</span>
                  </div>
                  <p className="text-[11px] text-on-surface leading-relaxed tracking-tight italic font-medium">"System triggered priority validation handshake for Ticket <span className="text-primary font-black">#99281-Z</span>."</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full scale-150 group-hover:scale-110 transition-transform duration-[3s]"></div>
              <div className="w-64 h-64 border-2 border-dashed border-white/5 rounded-full animate-spin-slow"></div>
            </div>
          </div>
        </section>

        {/* Right Column: Live Support Queue */}
        <section className="col-span-12 lg:col-span-4 flex flex-col h-full bg-surface-container-low/50 rounded-[2.5rem] p-8 border border-white/5 shadow-2xl relative group/queue">
          <div className="absolute inset-0 bg-error/5 opacity-0 group-hover/queue:opacity-100 transition-opacity duration-1000 pointer-events-none rounded-[2.5rem]"></div>
          <header className="mb-8 relative z-10">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-black text-white tracking-tighter">{t('live_support_queue')}</h3>
              <span className="bg-error/10 text-error text-[10px] font-black px-3 py-1 rounded-lg border border-error/20 tracking-tighter animate-pulse uppercase">14 {t('critical')}</span>
            </div>
            <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">{t('network_latency')}: <span className="text-white">2m 14s</span></p>
          </header>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar relative z-10 max-h-[700px]">
            {supportMetrics.queue.map(item => (
              <div 
                key={item.id} 
                onClick={() => handleQueueClick(item.id)}
                className={`group/item p-5 rounded-2xl bg-surface-container border border-white/5 border-l-4 ${item.id === 'q1' ? 'border-l-error' : 'border-l-tertiary'} hover:bg-surface-container-high hover:border-white/10 transition-all cursor-pointer active:scale-[0.98] shadow-lg`}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${item.id === 'q1' ? 'text-error' : 'text-tertiary'}`}>{item.issue}</span>
                  <span className="text-[9px] text-outline font-black uppercase tracking-widest px-2 py-0.5 bg-white/5 rounded">{t('wait')}: {item.wait}</span>
                </div>
                <p className="text-sm font-black text-white mb-2 truncate tracking-tight group-hover/item:text-primary transition-colors">{item.name}</p>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex -space-x-2">
                    <div className="h-8 w-8 rounded-lg bg-surface-container-high border-2 border-surface-container flex items-center justify-center text-[10px] font-black text-white shadow-xl">
                      {item.name[0]}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">{t('triage_complete')}</span>
                    <span className="material-symbols-outlined text-base text-secondary animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <footer className="mt-8 pt-8 border-t border-white/10 relative z-10">
            <button className="w-full py-4 rounded-2xl bg-surface-container-high text-[10px] font-black text-on-surface hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-3 uppercase tracking-[0.2em] shadow-xl shadow-black/20 border border-white/5 group/btn">
              <span className="material-symbols-outlined text-lg group-hover/btn:rotate-180 transition-transform">view_list</span>
              {t('access_full_neural_archive')}
            </button>
          </footer>
        </section>
      </div>
    </div>
  );
};

export default SupportAIDashboard;
