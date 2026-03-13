import React from 'react';
import { UserProfile, AppState } from '../types';
import { Icons } from '../constants';

interface SecurityCenterProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onNavigate: (state: AppState) => void;
  onBack: () => void;
}

const SecurityCenter: React.FC<SecurityCenterProps> = ({ user, setUser, onNavigate, onBack }) => {
  const toggleFreeze = () => {
    setUser({ ...user, isAccountFrozen: !user.isAccountFrozen });
  };

  const upgradeSecurity = () => {
    let nextLevel: 'standard' | 'enhanced' | 'maximum' = 'standard';
    if (user.securityLevel === 'standard') nextLevel = 'enhanced';
    else if (user.securityLevel === 'enhanced') nextLevel = 'maximum';
    else return;

    setUser({ ...user, securityLevel: nextLevel });
    alert(`Security Protocol Upgraded to ${nextLevel.toUpperCase()}`);
  };

  return (
    <div className="space-y-6 pt-4 animate-in slide-in-from-left-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors border border-stone-700">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-extrabold text-emerald-50">Security Shield</h2>
      </header>

      {/* Security Level Indicator */}
      <div className="glass-panel p-6 rounded-[2.5rem] bg-slate-900 border-emerald-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
        <div className="flex items-center justify-between relative z-10">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Current Protection</p>
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-2">
              {user.securityLevel} Level
              <div className={`w-2 h-2 rounded-full animate-pulse ${user.securityLevel === 'maximum' ? 'bg-emerald-500' : user.securityLevel === 'enhanced' ? 'bg-blue-500' : 'bg-amber-500'}`}></div>
            </h3>
          </div>
          {user.securityLevel !== 'maximum' && (
            <button 
              onClick={upgradeSecurity}
              className="px-4 py-2 bg-emerald-600 rounded-xl text-[9px] font-black uppercase text-white shadow-lg shadow-emerald-600/20 active:scale-95 transition-all"
            >
              Upgrade
            </button>
          )}
        </div>
        <div className="mt-4 flex gap-1">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                (user.securityLevel === 'standard' && i === 1) || 
                (user.securityLevel === 'enhanced' && i <= 2) || 
                (user.securityLevel === 'maximum') 
                ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-stone-800'
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Account Status Card */}
      <div className={`p-6 rounded-[2.5rem] border transition-all ${user.isAccountFrozen ? 'bg-red-500/10 border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]' : 'bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-white/20 ${user.isAccountFrozen ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'}`}>
              <Icons.Shield />
            </div>
            <div>
              <h4 className="font-black text-sm text-stone-100 tracking-tight">Identity Status</h4>
              <p className={`text-[10px] font-black uppercase tracking-widest mt-0.5 ${user.isAccountFrozen ? 'text-red-400' : 'text-emerald-400'}`}>
                {user.isAccountFrozen ? 'ENCLAVE LOCKED' : 'SECURE & ACTIVE'}
              </p>
            </div>
          </div>
          <button 
            onClick={toggleFreeze}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 border border-white/10 ${user.isAccountFrozen ? 'bg-emerald-600 text-white shadow-emerald-600/20' : 'bg-red-600 text-white shadow-red-600/20'}`}
          >
            {user.isAccountFrozen ? 'Unlock' : 'Freeze'}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-2">Advanced Protection</h3>
        <div className="glass-panel rounded-[2.5rem] overflow-hidden divide-y divide-stone-800/50 border border-emerald-500/5">
          {[
            { label: 'Neural Biometrics', desc: 'Secure Face ID required', active: true },
            { label: 'Nano-Ledger Sync', desc: 'Offline mode authorized', active: true },
            { label: 'Hardware Binding', desc: 'Authorized Device: iPhone 15 Pro', active: true },
            { label: 'Auto-Purge Session', desc: 'Idle logout after 300s', active: true },
          ].map((item, i) => (
            <div key={i} className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors">
              <div>
                <h4 className="font-bold text-sm text-stone-200">{item.label}</h4>
                <p className="text-[10px] text-stone-500 font-medium">{item.desc}</p>
              </div>
              <div className={`w-10 h-5 rounded-full relative shadow-inner border border-white/5 ${item.active ? 'bg-emerald-600' : 'bg-stone-800'}`}>
                <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all shadow-lg ${item.active ? 'right-1' : 'left-1'}`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-stone-900 border border-stone-800 rounded-[2.5rem] space-y-4">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                <Icons.Shield />
            </div>
            <div>
                <h4 className="text-sm font-black text-stone-200">Help & AI Support</h4>
                <p className="text-[10px] text-stone-500 font-bold uppercase">24/7 Security Concierge</p>
            </div>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed font-medium">
          Chat with our AI Sentinel for immediate assistance with transaction disputes or security reports.
        </p>
        <button 
          onClick={() => onNavigate(AppState.SUPPORT)}
          className="w-full py-4 premium-gradient rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 active:scale-95 transition-all text-white border border-white/10"
        >
          Open AI Support Care
        </button>
      </div>
    </div>
  );
};

export default SecurityCenter;