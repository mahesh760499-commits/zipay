
import React, { useState } from 'react';
import { UserProfile, AppState, Transaction } from '../types';

interface SystemControlProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onBack: () => void;
  onNavigate?: (state: AppState) => void;
  simulateReceive?: (txn: Transaction) => void;
}

const SystemControl: React.FC<SystemControlProps> = ({ user, setUser, onBack, onNavigate, simulateReceive }) => {
  const [tempBalance, setTempBalance] = useState(user.balance.toString());
  const [tempUpi, setTempUpi] = useState(user.upiId);
  const [tempName, setTempName] = useState(user.name);

  const applyChanges = () => {
    setUser({
      ...user,
      name: tempName || user.name,
      balance: parseFloat(tempBalance) || 0,
      upiId: tempUpi.startsWith('@') ? tempUpi : `@${tempUpi}`
    });
    alert("Identity Protocols Synchronized");
  };

  const handleSimulatePayment = () => {
    if (!simulateReceive) return;
    const amount = Math.floor(Math.random() * 5000) + 100;
    const names = ["Siddharth Malhotra", "Kaira Advani", "Rishabh Pant", "Deepika P.", "Virat Kohli"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    const txn: Transaction = {
      id: `SIM-${Math.floor(Math.random() * 90000) + 10000}`,
      type: 'receive',
      senderName: randomName,
      receiverName: 'You',
      amount: amount,
      timestamp: new Date().toLocaleTimeString(),
      status: 'success',
      riskScore: 0
    };
    simulateReceive(txn);
  };

  const protocols = [
    { state: AppState.DASHBOARD, label: 'Main Enclave', icon: '🏠' },
    { state: AppState.MARKET_ANALYTICS, label: 'Market Node', icon: '📈' },
    { state: AppState.TRANSACTION_HISTORY, label: 'Statement Ledger', icon: '📝' },
    { state: AppState.SECURITY_CENTER, label: 'Security Shield', icon: '🛡️' },
    { state: AppState.ADMIN_MONITOR, label: 'Admin Monitor', icon: '📊' },
    { state: AppState.REWARDS, label: 'Rewards Hub', icon: '🎁' },
    { state: AppState.UTILITIES, label: 'Utility Node', icon: '⚡' },
    { state: AppState.OFFLINE_PAY, label: 'Offline Vault', icon: '📡' },
    { state: AppState.CURRENCY_CONVERTER, label: 'Forex Engine', icon: '💱' },
    { state: AppState.SUPPORT, label: 'AI Sentinel', icon: '🤖' },
    { state: AppState.ENCLAVE_VISUALIZER, label: 'Narrative Sync', icon: '🖼️' },
  ];

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors border border-stone-700">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>Master Control</h2>
          <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em]">Identity Overrides Active</p>
        </div>
      </header>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1">Testing Protocols</h3>
        <button 
          onClick={handleSimulatePayment}
          className="w-full bg-emerald-600/10 border border-emerald-500/20 p-5 rounded-[1.8rem] flex items-center justify-between group active:scale-95 transition-all"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white border border-white/20 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-black text-emerald-50">Simulate Inbound Payment</h4>
              <p className="text-[9px] text-emerald-500 uppercase font-black tracking-widest mt-1">Triggers Receive Notification</p>
            </div>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5 text-emerald-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      <div className="space-y-4 pt-2">
        <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1">Protocol Direct Access</h3>
        <div className="grid grid-cols-2 gap-3">
          {protocols.map((p) => (
            <button
              key={p.state}
              onClick={() => onNavigate?.(p.state)}
              className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-emerald-500/5 hover:border-emerald-500/30 transition-all text-left group"
            >
              <span className="text-xl group-hover:scale-125 transition-transform">{p.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-wider text-stone-400 group-hover:text-emerald-500">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1">Enclave Parameters</h3>
        <div className="glass-panel p-6 rounded-[2.5rem] space-y-5 border-emerald-500/10">
          <div className="space-y-2">
            <label className="text-[9px] font-black text-stone-400 uppercase tracking-[0.2em] ml-1">Account Display Name</label>
            <input 
              type="text" 
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="e.g. Aryan Singh"
              className="w-full bg-stone-900 border border-stone-800 rounded-2xl py-4 px-5 text-lg font-black text-white focus:border-emerald-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-stone-400 uppercase tracking-[0.2em] ml-1">Custom Zipay ID</label>
            <input 
              type="text" 
              value={tempUpi}
              onChange={(e) => setTempUpi(e.target.value)}
              placeholder="@username"
              className="w-full bg-stone-900 border border-stone-800 rounded-2xl py-4 px-5 text-sm font-bold text-stone-300 focus:border-emerald-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black text-stone-400 uppercase tracking-[0.2em] ml-1">Override Balance (INR)</label>
            <input 
              type="number" 
              value={tempBalance}
              onChange={(e) => setTempBalance(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded-2xl py-4 px-5 text-lg font-black text-emerald-400 focus:border-emerald-500 outline-none transition-all"
            />
          </div>

          <button 
            onClick={applyChanges}
            className="w-full premium-gradient py-4 rounded-2xl font-black text-sm uppercase tracking-[0.15em] text-white shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
          >
            Apply Logic Sync
          </button>
        </div>
      </div>

      <div className="p-6 bg-stone-900 border border-amber-500/10 rounded-[2.5rem] flex items-start gap-4">
         <div className="text-amber-500 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
         </div>
         <p className="text-[9px] text-stone-500 font-[900] uppercase tracking-wider leading-relaxed">
            Note: Zipay ID must be unique. Changing your ID will require all contacts to update their protocol links.
         </p>
      </div>
    </div>
  );
};

export default SystemControl;
