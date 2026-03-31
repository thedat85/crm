import React from 'react';
import { salesMetrics } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';


const SalesAIDashboard = ({ onSelectThread, onViewChange }) => {
  const { t } = useLanguage();

  const handleLeadClick = (id) => {
    // If id starts with 't', map it to one of the main threads for demo
    const threadId = id === 't1' ? '1' : (id === 't2' ? '2' : '3');
    onSelectThread(threadId);
    onViewChange('omnichannel');
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-dim scroll-smooth">
      <div className="max-w-[1440px] mx-auto space-y-10">
        {/* Header Metrics Section */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl bg-surface-container-low shard-glow flex flex-col justify-between min-h-[140px] border border-white/5 shadow-2xl">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">{t('ai_neural_revenue')}</span>
            <div className="mt-4">
              <h2 className="text-4xl font-black text-primary tracking-tighter">{salesMetrics.totalRevenue}</h2>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-secondary text-xs font-black bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">+12.4%</span>
                <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden shadow-inner">
                  <div className="h-full bg-secondary w-[65%] rounded-full shadow-[0_0_8px_rgba(78,222,163,0.3)]"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-surface-container-low shard-glow flex flex-col justify-between border border-white/5 shadow-2xl">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">{t('efficiency_rate')}</span>
            <div className="mt-4">
              <h2 className="text-4xl font-black text-white tracking-tighter">{salesMetrics.conversionRate}</h2>
              <p className="text-[10px] text-on-surface-variant mt-3 font-bold uppercase tracking-widest">{t('target')}: 10.0% • <span className="text-secondary animate-pulse">{t('optimal_harmony')}</span></p>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-surface-container-low shard-glow flex flex-col justify-between border border-white/5 shadow-2xl">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">{t('active_cognition_nodes')}</span>
            <div className="mt-4">
              <h2 className="text-4xl font-black text-white tracking-tighter">24</h2>
              <div className="flex -space-x-2 mt-4">
                {[1, 2, 3].map(i => (
                  <img 
                    key={i}
                    src={`https://lh3.googleusercontent.com/a/${500+i}`} 
                    className="w-7 h-7 rounded-lg border-2 border-surface shadow-xl hover:z-20 hover:scale-110 transition-transform cursor-crosshair" 
                    alt="node" 
                  />
                ))}
                <div className="w-7 h-7 rounded-lg bg-surface-container-high border-2 border-surface text-[9px] flex items-center justify-center font-black text-outline shadow-xl">+21</div>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-surface-container-high shadow-2xl flex flex-col justify-between border-l-4 border-tertiary border-y border-r border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-tertiary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-tertiary/80 relative z-10">{t('sales_phase_protocol')}</span>
            <div className="mt-4 relative z-10">
              <p className="text-sm font-bold text-white italic leading-snug tracking-tighter">"Neural engine detected 4 drop-offs in 'Closing' sector. Automated sequence restart suggested."</p>
              <button className="mt-4 text-[10px] font-black text-tertiary hover:text-white transition-all uppercase tracking-widest flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">construction</span>
                {t('repair_neural_flow')}
              </button>
            </div>
          </div>
        </section>

        {/* Core Data View: Asymmetric Grid */}
        <div className="grid grid-cols-12 gap-8">
          {/* Center: Sales Funnel & Sparklines (8 Columns) */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            {/* AI Revenue Sparklines */}
            <div className="grid grid-cols-2 gap-6">
              <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group border border-white/5 shadow-2xl">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-xl font-black text-white tracking-tighter">{t('revenue_velocity')}</h3>
                    <p className="text-[11px] text-on-surface-variant font-bold uppercase tracking-widest">{t('real_time_prediction_model')}</p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary">trending_up</span>
                  </div>
                </div>
                <div className="h-24 flex items-end gap-1.5 px-2">
                  {[30, 45, 35, 60, 80, 95, 70].map((h, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 ${i === 5 ? 'bg-primary/60 shadow-[0_0_15px_rgba(173,198,255,0.4)] animate-pulse' : 'bg-primary/20 hover:bg-primary/40'} rounded-t-lg transition-all duration-500 cursor-help`} 
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group border border-white/5 shadow-2xl">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-xl font-black text-white tracking-tighter">{t('bot_cognitive_load')}</h3>
                    <p className="text-[11px] text-on-surface-variant font-bold uppercase tracking-widest">{t('ai_interaction_saturation')}</p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-lg shadow-secondary/10 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-secondary">auto_awesome</span>
                  </div>
                </div>
                <div className="h-24 flex items-end gap-1.5 px-2">
                  {[60, 55, 75, 40, 90, 85, 95].map((h, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 ${i === 6 ? 'bg-secondary/60 shadow-[0_0_15px_rgba(78,222,163,0.4)] animate-pulse' : 'bg-secondary/20 hover:bg-secondary/40'} rounded-t-lg transition-all duration-500 cursor-help`} 
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sales_Phase Funnel Visualization */}
            <div className="p-10 rounded-[2.5rem] bg-surface-container-low border border-white/5 shadow-2xl relative overflow-hidden group/funnel">
              <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 opacity-0 group-hover/funnel:opacity-100 transition-opacity duration-1000"></div>
              <div className="flex justify-between items-center mb-12 relative z-10">
                <div>
                  <h3 className="text-3xl font-black tracking-tighter text-white">{t('neural_sales_lifecycle')}</h3>
                  <p className="text-[10px] text-outline font-black uppercase tracking-[0.2em] mt-1">{t('cross_platform_conversion_vector')}</p>
                </div>
                <div className="flex gap-2 p-1.5 bg-surface-container-highest rounded-2xl border border-white/5">
                  <span className="px-4 py-2 bg-primary text-on-primary rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl">{t('last_30_days')}</span>
                  <span className="px-4 py-2 text-outline hover:text-white transition-colors rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer">{t('archive')}</span>
                </div>
              </div>
              
              <div className="space-y-6 max-w-2xl mx-auto relative z-10 pb-10">
                {salesMetrics.funnel.map((step, idx) => (
                  <div key={idx} className="relative group/step">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-black uppercase tracking-widest text-outline group-hover/step:text-white transition-colors">{step.label}</span>
                      <span className="text-xl font-black text-primary tabular-nums tracking-tighter">{step.value.toLocaleString()}</span>
                    </div>
                    <div className="h-16 bg-surface-container-highest rounded-2xl flex items-center px-6 group-hover/step:translate-x-2 transition-all duration-300 overflow-hidden relative shadow-inner border border-white/5">
                      <div 
                        className="h-full bg-gradient-to-r from-primary via-primary-container to-transparent opacity-40 group-hover/step:opacity-70 transition-all duration-[1.5s] ease-out-expo absolute left-0 top-0" 
                        style={{ width: `${100 - (idx * 25)}%` }}
                      ></div>
                    </div>
                    {idx > 0 && (
                      <div className="absolute -right-24 top-1/2 translate-y-[-10%] flex flex-col items-center animate-in slide-in-from-right duration-700">
                        <span className="text-[11px] text-secondary font-black bg-secondary/10 px-3 py-1.5 rounded-xl border border-secondary/20 shadow-lg shadow-secondary/5">
                          {Math.round((step.value / salesMetrics.funnel[idx-1].value) * 100)}% Vector
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12 grid grid-cols-3 gap-10 pt-10 border-t border-white/5 relative z-10">
                <div className="text-center group/stat">
                  <p className="text-[10px] uppercase text-on-surface-variant font-black mb-2 tracking-[0.2em] group-hover/stat:text-white transition-colors">{t('avg_cycle')}</p>
                  <p className="text-3xl font-black text-white tracking-tighter">14.2<span className="text-sm font-medium ml-1 text-on-surface-variant">{t('day')}s</span></p>
                </div>
                <div className="text-center group/stat">
                  <p className="text-[10px] uppercase text-on-surface-variant font-black mb-2 tracking-[0.2em] group-hover/stat:text-white transition-colors">{t('churn_risk')}</p>
                  <p className="text-3xl font-black text-error tracking-tighter">Low <span className="text-[10px] font-black text-error/60 bg-error/10 px-2 py-0.5 rounded ml-1 tracking-widest">(2.4%)</span></p>
                </div>
                <div className="text-center group/stat">
                  <p className="text-[10px] uppercase text-on-surface-variant font-black mb-2 tracking-[0.2em] group-hover/stat:text-white transition-colors">{t('ai_attribution')}</p>
                  <p className="text-3xl font-black text-secondary tracking-tighter">88.5%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: High-Intent Leads (4 Columns) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
            <div className="glass-panel rounded-3xl flex flex-col h-full border border-white/10 shadow-2xl overflow-hidden group/leads">
              <div className="p-8 flex justify-between items-center border-b border-white/5">
                <div>
                  <h3 className="text-xl font-black text-white tracking-tighter">{t('high_intent_leads')}</h3>
                  <p className="text-[10px] text-outline font-black uppercase tracking-widest mt-1">{t('intent_score_detected')}</p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white cursor-pointer transition-all">
                  <span className="material-symbols-outlined text-xl">filter_list</span>
                </div>
              </div>
              <div className="flex-1 px-4 py-2 space-y-2 overflow-y-auto max-h-[640px] custom-scrollbar">
                {salesMetrics.topLeads.map(lead => (
                  <div 
                    key={lead.id} 
                    onClick={() => handleLeadClick(lead.id)}
                    className="p-4 rounded-2xl hover:bg-white/5 transition-all group/item cursor-pointer flex items-center gap-4 border border-transparent hover:border-white/5 active:scale-[0.98]"
                  >
                    <div className="relative group/avatar">
                      <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary font-black text-lg border border-white/10 group-hover/item:border-primary/50 transition-all duration-300 shadow-xl group-hover/avatar:rotate-6">
                        {lead.name[0]}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-secondary border-2 border-surface flex items-center justify-center shadow-lg animate-bounce">
                        <span className="material-symbols-outlined text-[10px] text-on-secondary font-black" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-black text-white group-hover/item:text-primary transition-colors truncate tracking-tight">{lead.name}</h4>
                      <p className="text-[10px] text-on-surface-variant truncate font-black uppercase tracking-widest mt-1">{lead.interest} • <span className="text-primary/70">{lead.channel}</span></p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-secondary tracking-tighter tabular-nums">{lead.score}</div>
                      <div className="text-[8px] text-on-surface-variant font-black uppercase tracking-widest">INTENT</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-8 border-t border-white/5 bg-surface-container/30">
                <button className="w-full py-4 bg-primary text-on-primary hover:bg-primary-container hover:brightness-110 text-xs font-black transition-all rounded-2xl flex items-center justify-center gap-3 uppercase tracking-[0.2em] shadow-xl shadow-primary/20 group/btn">
                  {t('neural_pipeline_insight')}
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* AI Prediction Card */}
            <div className="p-10 rounded-[2.5rem] bg-gradient-to-br from-surface-container-high via-[#0b1326] to-[#00311f] border border-secondary/20 relative overflow-hidden shadow-2xl group/predict">
              <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover/predict:opacity-100 transition-opacity duration-1000"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-8 w-8 rounded-lg bg-secondary/10 flex items-center justify-center border border-secondary/20">
                    <span className="material-symbols-outlined text-secondary text-base">smart_toy</span>
                  </div>
                  <span className="text-[11px] font-black text-secondary uppercase tracking-[0.3em]">{t('ai_neural_forecaster')}</span>
                </div>
                <h4 className="text-2xl font-black text-white mb-3 tracking-tighter leading-none">{t('quarterly_vector_outlook')}</h4>
                <p className="text-sm text-on-surface-variant/90 leading-relaxed font-medium mb-8 tracking-tight italic">{t('pipeline_trajectory_forecast')}</p>
                <div className="flex items-center gap-5">
                  <div className="flex-1 h-3 bg-white/5 rounded-full shadow-inner overflow-hidden">
                    <div className="h-full bg-secondary w-3/4 rounded-full shadow-[0_0_12px_rgba(78,222,163,0.4)] animate-in slide-in-from-left duration-1000"></div>
                  </div>
                  <span className="text-lg font-black text-white tabular-nums tracking-tighter">75%</span>
                </div>
              </div>
              <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-secondary/5 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesAIDashboard;
