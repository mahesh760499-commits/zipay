
import React from 'react';
import { UserProfile, Transaction, AppState } from '../types';
import { Icons } from '../constants';
import AICommandBar from '../components/AICommandBar';

interface DashboardProps {
  user: UserProfile;
  transactions: Transaction[];
  onNavigate: (state: AppState) => void;
  isOnline: boolean;
  onAIAction: (action: any) => void;
  t: (key: string) => string;
}

const Dashboard: React.FC<DashboardProps> = ({ user, transactions, onNavigate, isOnline, onAIAction, t }) => {
  return (
    <div className="space-y-6 pt-4 pb-12 animate-in fade-in duration-700">
      
      {/* Safety Status & Welcome */}
      <div className="flex items-center justify-between px-2">
        <div className="flex flex-col">
          <h2 className="text-2xl font-black text-black tracking-tight">{t('welcome')}, {user.name.split(' ')[0]}</h2>
          <div className="flex items-center gap-2 mt-1">
            <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${user.securityLevel === 'maximum' ? 'bg-emerald-500' : user.securityLevel === 'enhanced' ? 'bg-blue-500' : 'bg-amber-500'}`}></div>
            <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">{t('safety_status')}: <span className={user.securityLevel === 'maximum' ? 'text-emerald-600' : user.securityLevel === 'enhanced' ? 'text-blue-600' : 'text-amber-600'}>{user.securityLevel.toUpperCase()}</span></p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
          <Icons.Shield />
          <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">{t('verified')}</span>
        </div>
      </div>

      {/* AI Command Bar */}
      <AICommandBar user={user} onNavigate={onNavigate} onAction={onAIAction} />

      {/* Offline Status Tooltip */}
      {!isOnline && (
        <div className="p-4 bg-red-500/10 rounded-2xl flex items-center gap-3 border border-red-500/20">
          <div className="w-8 h-8 rounded-lg bg-red-500 flex items-center justify-center text-white border border-white/20">
            <Icons.WifiOff />
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-black text-red-700 uppercase tracking-widest leading-none">Enclave Isolated</p>
            <p className="text-[9px] font-black text-red-600/60 uppercase">Emergency Local Protocol</p>
          </div>
        </div>
      )}

      {/* Premium Balance Card */}
      <div className="glass-panel rounded-[3rem] relative overflow-hidden group shadow-2xl min-h-[220px]">
        {user.narrativeImageUrl ? (
            <div className="absolute inset-0 opacity-40">
                <img src={user.narrativeImageUrl} className="w-full h-full object-cover" alt="Background" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>
        ) : (
            <>
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-[60px]"></div>
            </>
        )}
        
        <div className="relative z-10 p-8 flex flex-col h-full gap-2">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
                <span className="opacity-60 text-[10px] font-black uppercase tracking-[0.2em] text-black">{t('liquid_assets')}</span>
                <span className="text-[10px] font-black uppercase text-blue-600 mt-1 tracking-widest leading-none">{user.enclaveId}</span>
            </div>
            <button 
                onClick={() => onNavigate(AppState.SYSTEM_CONTROL)}
                className="px-3 py-1.5 rounded-xl bg-black/10 backdrop-blur-md text-black text-[9px] font-black uppercase active:scale-95 transition-all border border-black/5"
            >
                {user.childMode ? 'Child Mode' : t('master_enclave')}
            </button>
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-5xl font-black tracking-tight-thick text-black">₹{user.balance.toLocaleString('en-IN')}</span>
            <span className="text-red-600 text-xs font-black">.00</span>
          </div>
          <div className="mt-auto pt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-auto px-2 h-6 rounded-lg bg-black/10 flex items-center justify-center text-[9px] font-black text-black border border-black/5 uppercase tracking-tighter">ZIPAY ID</div>
                <span className="text-[11px] font-mono font-black tracking-widest text-black opacity-90">{user.upiId}</span>
            </div>
            <div className="flex items-center gap-3">
                <button 
                  onClick={() => onNavigate(AppState.ENCLAVE_VISUALIZER)}
                  className="p-2 rounded-xl bg-white/50 backdrop-blur-md hover:bg-white/80 transition-all shadow-sm border border-black/5"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-black">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* Security Tip Card */}
      <div className="bg-blue-600 p-6 rounded-[2.5rem] relative overflow-hidden shadow-xl shadow-blue-500/20">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
        <div className="relative z-10 flex items-start gap-4">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white backdrop-blur-sm shrink-0">
            <Icons.Lock />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Sentinel Tip</p>
            <h4 className="text-sm font-black text-white leading-tight">Your Enclave is protected by AES-256 encryption. Transactions are monitored 24/7 by AI.</h4>
          </div>
        </div>
      </div>

      {/* Market Analytics Hub Shortcut */}
      <div 
        onClick={() => onNavigate(AppState.MARKET_ANALYTICS)}
        className="relative group overflow-hidden bg-slate-900 p-6 rounded-[2.5rem] shadow-xl cursor-pointer active:scale-95 transition-all border border-emerald-500/10"
      >
         <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-5">
               <div className="w-16 h-16 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                  <Icons.Currency />
               </div>
               <div>
                  <h4 className="text-xl font-black text-emerald-50 leading-tight">{t('market_intelligence')}</h4>
                  <p className="text-[10px] text-stone-500 font-black uppercase tracking-[0.2em] mt-1">Gold Rate • Nifty • Insights</p>
               </div>
            </div>
            <div className="text-emerald-500/30 group-hover:text-emerald-500 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
               </svg>
            </div>
         </div>
      </div>

      {/* Secure Vault Hub */}
      <div 
        onClick={() => onNavigate(AppState.SECURE_VAULT)}
        className="relative group overflow-hidden bg-black p-6 rounded-[2.5rem] shadow-xl cursor-pointer active:scale-95 transition-all"
      >
         <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-blue-700 opacity-90"></div>
         <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-5">
               <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center text-white backdrop-blur-sm shadow-xl border border-white/20">
                  <Icons.Card />
               </div>
               <div>
                  <h4 className="text-xl font-black text-white leading-tight">{t('vault_enclave')}</h4>
                  <p className="text-[10px] text-white/70 font-black uppercase tracking-[0.2em] mt-1">Virtual Identity Protection</p>
               </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/50 group-hover:text-white transition-colors border border-white/10">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
               </svg>
            </div>
         </div>
      </div>

      {/* Quick Action Hub */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Icons.Send, label: t('send'), state: AppState.SEND_MONEY, color: 'text-red-600' },
          { icon: Icons.Receive, label: t('receive'), state: AppState.RECEIVE_MONEY, color: 'text-blue-600' },
          { icon: Icons.Lightning, label: t('bills'), state: AppState.UTILITIES, color: 'text-red-600' },
          { icon: Icons.Currency, label: 'Gold', state: AppState.BUY_GOLD, color: 'text-amber-600' },
        ].map((action, i) => (
          <button 
            key={i} 
            onClick={() => onNavigate(action.state)}
            className="flex flex-col items-center gap-2 group transition-transform active:scale-90"
          >
            <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center ${action.color} shadow-sm group-hover:shadow-md transition-all border border-slate-100`}>
              <action.icon />
            </div>
            <span className="text-[11px] font-black uppercase tracking-widest text-black opacity-80">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Activity List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-black uppercase tracking-widest text-black">{t('security_feed')}</h3>
          <button 
            onClick={() => onNavigate(AppState.TRANSACTION_HISTORY)}
            className="text-[10px] font-black text-red-600 uppercase tracking-widest hover:underline"
          >
            {t('full_ledger')}
          </button>
        </div>

        <div className="space-y-3 pb-8">
          {transactions.slice(0, 4).map((txn) => (
            <div key={txn.id} className="glass-panel p-4 rounded-[2rem] flex items-center justify-between group hover:bg-slate-50 transition-all">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner border border-black/5 ${txn.type === 'receive' ? 'bg-blue-100 text-blue-600' : txn.type === 'offline' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-black'}`}>
                  {txn.type === 'receive' ? <Icons.Receive /> : txn.type === 'offline' ? <Icons.WifiOff /> : <Icons.Send />}
                </div>
                <div>
                  <h4 className="font-black text-sm tracking-tight text-black">{txn.type === 'receive' ? txn.senderName : txn.receiverName}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-[10px] font-black uppercase tracking-tighter text-slate-400">{txn.timestamp}</p>
                    {txn.cashbackEarned && txn.cashbackEarned > 0 && (
                        <span className="text-[9px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-black uppercase tracking-tighter border border-emerald-100">+₹{txn.cashbackEarned} back</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className={`font-black text-sm tracking-tight ${txn.type === 'receive' ? 'text-blue-600' : 'text-red-600'}`}>
                  {txn.type === 'receive' ? '+' : '-'}₹{txn.amount}
                </span>
                <div className="flex items-center justify-end gap-1 mt-1">
                    <div className={`w-1.5 h-1.5 rounded-full ${txn.status === 'success' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                    <p className="text-[9px] font-black uppercase text-slate-400">{txn.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
