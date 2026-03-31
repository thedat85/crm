import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const LoginScreen = () => {
  const { login, loginError, staffList } = useAuth();
  const { locale, toggleLanguage, t } = useLanguage();
  const [selectedStaff, setSelectedStaff] = useState(staffList[0]?.id || '');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const currentStaff = staffList.find(s => s.id === selectedStaff);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 1200));
    login(selectedStaff, password);
    setIsLoading(false);
  };

  return (
    <div className="h-screen w-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] animate-pulse [animation-delay:1s]"></div>
        <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-tertiary/5 rounded-full blur-[100px] animate-pulse [animation-delay:2s]"></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(173,198,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(173,198,255,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        ></div>
      </div>

      {/* Language Toggle */}
      <div className="absolute top-8 right-8 z-10 flex items-center gap-2 bg-surface-container-high/30 p-1.5 rounded-xl border border-white/5">
        <button
          onClick={() => locale !== 'en' && toggleLanguage()}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${locale === 'en' ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'text-on-surface-variant hover:text-white'}`}
        >EN</button>
        <button
          onClick={() => locale !== 'vi' && toggleLanguage()}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${locale === 'vi' ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'text-on-surface-variant hover:text-white'}`}
        >VI</button>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="glass-panel border border-white/10 rounded-[2.5rem] p-10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          {/* Logo / Brand */}
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/10">
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase">Cognitive Prism</h1>
            <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-[0.3em] mt-2">{t('omnichannel_ai')} • CRM</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Agent Selector */}
            <div>
              <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-3 block flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary/40"></span>
                {t('identity')}
              </label>
              <div className="flex items-center gap-4 p-4 bg-surface-container rounded-2xl border border-outline-variant/10 group hover:border-primary/30 transition-all">
                {currentStaff && (
                  <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white/10 shrink-0 shadow-lg">
                    <img src={currentStaff.avatar} alt={currentStaff.name} className="w-full h-full object-cover" />
                  </div>
                )}
                <select
                  value={selectedStaff}
                  onChange={(e) => setSelectedStaff(e.target.value)}
                  className="flex-1 bg-transparent border-none text-sm font-black text-white focus:ring-0 cursor-pointer"
                >
                  {staffList.map(staff => (
                    <option key={staff.id} value={staff.id} className="bg-surface-container-high text-white">
                      {staff.name} — {staff.role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-3 block flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary/40"></span>
                {t('calibration')}
              </label>
              <div className="relative flex items-center bg-surface-container rounded-2xl border border-outline-variant/10 group focus-within:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-outline text-base ml-4 group-focus-within:text-primary transition-colors">lock</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 bg-transparent border-none text-sm font-bold py-4 px-3 focus:ring-0 placeholder:text-outline/30 text-white"
                  placeholder="Enter access key..."
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-outline hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            {/* Error Message */}
            {loginError && (
              <div className="flex items-center gap-3 p-3 bg-error/10 border border-error/20 rounded-xl animate-in fade-in duration-300">
                <span className="material-symbols-outlined text-error text-base" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
                <p className="text-[11px] font-bold text-error">{loginError}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || !password}
              className={`w-full py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl active:scale-[0.98] ${
                isLoading || !password
                  ? 'bg-surface-container-highest text-outline cursor-not-allowed'
                  : 'bg-primary text-on-primary hover:brightness-110 shadow-primary/20 hover:shadow-primary/40'
              }`}
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                  {t('neural_sync')}...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg">login</span>
                  {t('deploy_sync')}
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-[9px] text-outline text-center mt-8 italic leading-relaxed">
            Neural Identity Protocol v3.2 • Encrypted via CognitiveLayer™
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
