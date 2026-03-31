import React, { useState, useMemo } from 'react';
import { analyticsData } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';


const AnalyticsView = ({ globalSearch, onSelectThread, onViewChange }) => {
  const { t } = useLanguage();
  const [timeframe, setTimeframe] = useState('D');


  // Logic: Filter top threads and insights based on global search
  const filteredInsights = useMemo(() => {
    if (!globalSearch) return analyticsData.insights || [];
    return (analyticsData.insights || []).filter(insight => 
      insight.type.toLowerCase().includes(globalSearch.toLowerCase()) ||
      insight.message.toLowerCase().includes(globalSearch.toLowerCase())
    );
  }, [globalSearch]);

  const filteredTopThreads = useMemo(() => {
    if (!globalSearch) return analyticsData.topThreads || [];
    return (analyticsData.topThreads || []).filter(thread => 
      thread.name.toLowerCase().includes(globalSearch.toLowerCase())
    );
  }, [globalSearch]);

  const handleThreadClick = (name) => {
    // Map name back to thread ID (simple demo logic)
    const threadMap = {
      'Julianne V.': '1',
      'Dương Nhật Quang': '2',
      'Michael Chen': '3'
    };
    const id = threadMap[name] || '1';
    onSelectThread(id);
    onViewChange('omnichannel');
  };

  // Logic: Scale chart heights based on timeframe to simulate data transitions
  const scaleChart = (baseHeights) => {
    const scaleFactor = timeframe === 'D' ? 0.7 : timeframe === 'W' ? 1 : 1.3;
    return baseHeights.map(h => Math.min(100, Math.max(10, h * scaleFactor)));
  };

  const mainChartHeights = useMemo(() => 
    scaleChart([45, 38, 52, 48, 65, 82, 74, 95, 88, 92, 78, 85]), 
  [timeframe]);

  const getScaledValue = (base, isPercent = false) => {
    const scaleFactor = timeframe === 'D' ? 0.4 : timeframe === 'W' ? 1 : 3.8;
    const value = isPercent 
      ? Math.min(99, Math.max(1, base * (timeframe === 'D' ? 1.05 : timeframe === 'W' ? 1 : 0.92)))
      : Math.floor(base * scaleFactor);
    return isPercent ? value.toFixed(1) : value.toLocaleString();
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-dim scroll-smooth">
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-primary text-on-primary px-6 py-3 rounded-xl shadow-2xl animate-fade-in-up text-xs font-black uppercase tracking-widest">
          {toastMessage}
        </div>
      )}
      <div className="max-w-[1440px] mx-auto space-y-8">
        {/* Page Heading & AI Pulse */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-5xl font-extrabold tracking-tighter text-white mb-2">{t('business_analytics')}</h1>
            <p className="text-on-surface-variant flex items-center gap-2 font-black uppercase tracking-widest text-[10px]">
              <span className="material-symbols-outlined text-secondary text-base">auto_awesome</span>
              {t('real_time_intelligence')}
            </p>
          </div>
          <div className="glass-panel p-5 rounded-2xl border border-white/5 flex items-center gap-4 shadow-2xl">
            <div className="relative">
              <div className="h-3 w-3 rounded-full bg-secondary animate-pulse"></div>
              <div className="absolute inset-0 h-3 w-3 rounded-full bg-secondary blur-sm animate-ping"></div>
            </div>
            <div>
              <div className="text-xs font-black text-white uppercase tracking-[0.2em] leading-none">{t('neural_precision')}</div>
              <div className="text-[10px] text-secondary mt-1 font-bold">{t('intent_accuracy')}</div>
            </div>
          </div>
        </div>

        {/* Bento Grid - Macro Metrics */}
        <div className="grid grid-cols-12 gap-6">
          {/* Main Metric: Total Conversations */}
          <div className="col-span-12 lg:col-span-8 bg-surface-container rounded-3xl p-10 relative overflow-hidden group border border-white/5 shadow-2xl">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-on-surface-variant">{t('conversation_volume')}</span>
                  <div className="text-8xl font-black text-white mt-4 tabular-nums tracking-tighter transition-all duration-500">
                    {getScaledValue(14290)}
                  </div>
                  <div className="flex items-center gap-3 mt-6">
                    <span className="flex items-center gap-1 text-secondary font-black text-sm bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                      <span className="material-symbols-outlined text-sm">trending_up</span>
                      +{getScaledValue(14.2, true)}%
                    </span>
                    <span className="text-outline text-xs font-bold uppercase tracking-widest">{t('vs_prev')} {timeframe === 'D' ? t('day') : timeframe === 'W' ? t('week') : t('month')}</span>
                  </div>
                </div>
                <div className="flex gap-1.5 bg-surface-container-highest p-1.5 rounded-2xl border border-white/5">
                  {['D', 'W', 'M'].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTimeframe(t)}
                      className={`px-5 py-2 text-xs font-black rounded-xl transition-all active:scale-95 ${timeframe === t ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'text-outline hover:text-white hover:bg-white/5'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              {/* Large Line Chart Mockup */}
              <div className="h-[280px] w-full flex items-end gap-2 px-2">
                {mainChartHeights.map((h, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-gradient-to-t from-primary/40 to-primary/5 rounded-t-lg transition-all duration-700 hover:from-primary/60 group/bar relative" 
                    style={{ height: `${h}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 p-2 bg-surface-container-high rounded text-[10px] font-black text-white opacity-0 group-hover/bar:opacity-100 transition-opacity border border-white/5 shadow-2xl pointer-events-none uppercase tracking-tighter whitespace-nowrap">
                      {Math.floor(h * 50 * (timeframe === 'D' ? 0.3 : timeframe === 'W' ? 1 : 2.5))} Threads
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] -mr-32 -mt-32"></div>
          </div>

          {/* Secondary Metric: Sentiment */}
          <div className="col-span-12 lg:col-span-4 bg-surface-container rounded-3xl p-8 flex flex-col border border-white/5 shadow-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-secondary/5 blur-[100px] -bottom-48 -right-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative z-10 flex-1 flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-10">{t('sentiment_heatmap')}</span>
              <div className="flex-1 flex flex-col justify-between">
                {[
                  { label: t('positive'), val: timeframe === 'D' ? 78 : timeframe === 'W' ? 82 : 86, color: 'bg-secondary', text: 'text-secondary' },
                  { label: t('neutral'), val: timeframe === 'D' ? 18 : timeframe === 'W' ? 14 : 10, color: 'bg-tertiary', text: 'text-tertiary' },
                  { label: t('negative'), val: timeframe === 'D' ? 4 : timeframe === 'W' ? 4 : 4, color: 'bg-error', text: 'text-error' }
                ].map((s, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                      <span className="text-white opacity-60">{s.label}</span>
                      <span className={`${s.text} bg-white/5 px-2 py-0.5 rounded transition-all duration-500`}>{s.val}%</span>
                    </div>
                    <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full ${s.color} transition-all duration-[1.5s] ease-out-expo`} 
                        style={{ width: `${s.val}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
                <div className="mt-auto pt-8 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 shrink-0 bg-secondary/10 rounded-xl flex items-center justify-center border border-secondary/20">
                      <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>recommend</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed tracking-tight font-medium italic">Harmony score has uplifted by <span className="text-secondary font-black">6%</span> within the recent dimensional cycle.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Distribution & AI Insights */}
          <div className="col-span-12 lg:col-span-4 bg-surface-container rounded-3xl p-8 border border-white/5 shadow-2xl relative group overflow-hidden">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-10 block">{t('vector_distribution')}</span>
            <div className="flex justify-center mb-10 relative">
              <div className="relative h-56 w-56 flex items-center justify-center group/donut">
                <svg className="h-full w-full -rotate-90 group-hover/donut:scale-110 transition-transform duration-700" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#2d3449" strokeWidth="4"></circle>
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#adc6ff" strokeWidth="4" strokeDasharray="45 100" strokeDashoffset="0"></circle>
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#4edea3" strokeWidth="4" strokeDasharray="25 100" strokeDashoffset="-45"></circle>
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#ffb95f" strokeWidth="4" strokeDasharray="20 100" strokeDashoffset="-70"></circle>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-black text-white tracking-tighter">12</span>
                  <span className="text-[9px] uppercase text-outline font-black tracking-[0.2em]">{t('active_nodes')}</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Slack Protocol', value: '45%', color: 'bg-primary' },
                { label: 'Zalo / WhatsApp', value: '25%', color: 'bg-secondary' },
                { label: 'Direct / Neural', value: '20%', color: 'bg-tertiary' }
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-3 bg-surface-container-highest/40 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`h-2.5 w-2.5 rounded-full ${item.color} shadow-lg shadow-current`}></div>
                    <span className="text-[10px] uppercase font-black text-on-surface-variant tracking-widest">{item.label}</span>
                  </div>
                  <span className="font-black text-white tabular-nums text-xs">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 bg-surface-container-high rounded-3xl p-10 overflow-hidden relative border border-white/5 shadow-2xl group">
            <div className="absolute inset-0 bg-primary/5 blur-[100px] translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-center mb-10">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary flex items-center gap-3">
                  <div className="h-6 w-6 rounded-lg bg-secondary/10 flex items-center justify-center border border-secondary/20">
                    <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  </div>
                  {t('cognitive_pulse_cluster')}
                </span>
                <span className="text-[9px] text-outline font-black px-3 py-1 bg-white/5 rounded-full border border-white/10 uppercase tracking-widest">{t('last_synced')}: 2m ago</span>
              </div>
              <div className="grid md:grid-cols-2 gap-10 flex-1">
                <div className="space-y-6">
                  {filteredInsights.map((insight, idx) => (
                    <div onClick={() => showToast(`Analyzing ${insight.type} vectors`)} key={idx} className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-secondary/40 transition-all cursor-pointer group/card hover:translate-x-1">
                      <div className="flex gap-5">
                        <div className={`h-12 w-12 shrink-0 rounded-2xl ${idx === 0 ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'} flex items-center justify-center border border-current/20 shadow-lg shadow-current/5`}>
                          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{idx === 0 ? 'bolt' : 'query_stats'}</span>
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-white mb-2 uppercase tracking-wide group-hover/card:text-secondary transition-colors">{t(insight.type.toLowerCase().replace(/ /g, '_'))}</h4>
                          <p className="text-[11px] text-on-surface-variant leading-relaxed tracking-tight group-hover/card:text-on-surface transition-colors font-medium">{insight.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="relative rounded-3xl overflow-hidden min-h-[160px] bg-surface-dim border border-white/5 shadow-2xl group/map">
                  <div className="absolute inset-0 bg-primary/10 blur-3xl group-hover/map:scale-150 transition-transform duration-[2s]"></div>
                  <div className="absolute bottom-6 left-6 right-6 z-10">
                    <div className="flex items-center gap-2 mb-2">
                       <div className="h-1.5 w-1.5 rounded-full bg-primary animate-ping"></div>
                       <div className="text-[9px] text-primary font-black uppercase tracking-[0.3em]">{t('synapse_mapping')}</div>
                    </div>
                    <div className="text-xs text-white opacity-80 italic tracking-tight font-light">Global trend correlation analysis in real-time trajectory...</div>
                  </div>
                  {/* Decorative Neural Grid */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#adc6ff_1px,transparent_1px)] [background-size:20px_20px]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent High-Value Threads Section */}
        <div className="space-y-8 pb-16">
          <div className="flex justify-between items-center px-2">
            <div>
               <h3 className="text-2xl font-black text-white tracking-tighter">{t('high_dimensional_streams')}</h3>
               <p className="text-[10px] text-outline font-black uppercase tracking-widest mt-1">{t('active_nodes')}</p>
            </div>
            <button onClick={() => showToast('Initializing full dimensional monitoring')} className="text-[10px] font-black text-primary hover:text-white transition-all uppercase tracking-[0.2em] bg-primary/10 px-4 py-2 rounded-xl border border-primary/20 hover:bg-primary hover:text-on-primary">{t('monitor_all_vectors')}</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTopThreads.map((thread, idx) => (
              <div 
                key={idx} 
                onClick={() => handleThreadClick(thread.name)}
                className="bg-surface-container-low p-8 rounded-[2rem] hover:bg-surface-container transition-all group cursor-pointer border border-white/5 shadow-2xl hover:-translate-y-2 relative overflow-hidden active:scale-[0.98]"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-primary-container/20 flex items-center justify-center text-primary-container border border-primary/20 shadow-inner group-hover:rotate-6 transition-transform">
                        <span className="material-symbols-outlined text-2xl">forum</span>
                      </div>
                      <div>
                        <span className="text-sm font-black text-white tracking-tight">{thread.name}</span>
                        <p className="text-[10px] text-outline font-black uppercase tracking-widest mt-0.5">{t('stream_active')}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[9px] font-black uppercase tracking-widest border border-secondary/20 shadow-lg shadow-secondary/5">{t('verified')}</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant mb-8 line-clamp-2 italic tracking-tight leading-relaxed font-medium group-hover:text-on-surface transition-colors">
                    "Analyzing dimensional intent signals from active interaction cluster sector..."
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-8 w-8 rounded-xl border-4 border-surface-container-low bg-surface-container-high flex items-center justify-center text-[10px] font-black text-white hover:z-20 hover:scale-110 transition-all cursor-crosshair">
                          V{i}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-primary">
                      <span className="material-symbols-outlined text-base">bar_chart</span>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{thread.volume}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
