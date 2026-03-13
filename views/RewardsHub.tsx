import React, { useState } from 'react';
import { UserProfile, AppState } from '../types';
import { Icons } from '../constants';

interface RewardsHubProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onBack: () => void;
}

const RewardsHub: React.FC<RewardsHubProps> = ({ user, setUser, onBack }) => {
  const [activeTab, setActiveTab] = useState<'offers' | 'history' | 'quests'>('offers');

  const claimCashback = () => {
    if (user.cashbackBalance <= 0) return;
    setUser({
      ...user,
      balance: user.balance + user.cashbackBalance,
      cashbackBalance: 0
    });
    alert(`₹${user.cashbackBalance} added to your main account!`);
  };

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-4">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors border border-stone-700">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black text-emerald-50 tracking-tight">Rewards Hub</h2>
          <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Earnings & Benefits</p>
        </div>
      </header>

      {/* Hero Cashback Card */}
      <div className="glass-panel p-6 rounded-[2.5rem] relative overflow-hidden border-emerald-500/20 bg-emerald-500/5">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 blur-3xl rounded-full"></div>
        <div className="flex justify-between items-center relative z-10">
            <div>
                <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Claimable Cashback</p>
                <h3 className="text-3xl font-black text-emerald-50 mt-1">₹{user.cashbackBalance.toFixed(2)}</h3>
                <p className="text-[9px] font-bold text-emerald-400 mt-2">Saved from last 5 payments</p>
            </div>
            <button 
                onClick={claimCashback}
                disabled={user.cashbackBalance <= 0}
                className="px-6 py-3 premium-gradient rounded-2xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50 border border-white/10"
            >
                Redeem
            </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel p-4 rounded-3xl border-emerald-500/5 flex flex-col items-center gap-1 text-center border border-black/5">
            <span className="text-[10px] font-black text-stone-500 uppercase">Zipay Points</span>
            <span className="text-xl font-black text-emerald-400 aura-glow">{user.rewardPoints}</span>
            <span className="text-[8px] font-bold text-stone-600 uppercase">Tier: Gold Master</span>
        </div>
        <div className="glass-panel p-4 rounded-3xl border-emerald-500/5 flex flex-col items-center gap-1 text-center border border-black/5">
            <span className="text-[10px] font-black text-stone-500 uppercase">Coupons Active</span>
            <span className="text-xl font-black text-emerald-100">{user.activeCoupons.length}</span>
            <span className="text-[8px] font-bold text-stone-600 uppercase tracking-widest">Ready to use</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-stone-900/50 p-1.5 rounded-2xl border border-stone-800/50">
        {(['offers', 'quests', 'history'] as const).map((tab) => (
            <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-stone-800 text-emerald-400 shadow-sm border border-stone-700' : 'text-stone-500'}`}
            >
                {tab}
            </button>
        ))}
      </div>

      {activeTab === 'offers' && (
        <div className="space-y-4 animate-in fade-in duration-300">
            <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1">Active Coupons</h3>
            {user.activeCoupons.map((coupon) => (
                <div key={coupon.id} className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-[2rem] blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
                    <div className="relative glass-panel p-5 rounded-[2rem] flex items-center justify-between border-emerald-500/10">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                                {coupon.type === 'discount' ? <Icons.Lightning /> : <Icons.Gift />}
                            </div>
                            <div>
                                <h4 className="text-sm font-black text-stone-100">{coupon.code}</h4>
                                <p className="text-[10px] text-stone-500 font-bold leading-tight">{coupon.description}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-xs font-black text-emerald-400">
                                {coupon.type === 'discount' ? `${coupon.value}% OFF` : `₹${coupon.value}`}
                            </span>
                            <p className="text-[8px] text-stone-600 font-bold uppercase mt-1">Exp: {coupon.expiry}</p>
                        </div>
                    </div>
                </div>
            ))}

            <div className="pt-4">
                <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1 mb-4">Partner Offers</h3>
                <div className="space-y-3">
                    <div className="glass-panel p-4 rounded-3xl border-emerald-500/5 flex items-center justify-between border border-black/5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                                <Icons.Currency />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-stone-100">Forex Mastery</h4>
                                <p className="text-[9px] text-stone-500 font-bold">1% extra on USD trades</p>
                            </div>
                        </div>
                        <button className="text-[9px] font-black text-emerald-500 border border-emerald-500/20 px-3 py-1.5 rounded-full uppercase">Activate</button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {activeTab === 'quests' && (
        <div className="space-y-4 animate-in fade-in duration-300">
            <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1">Security Quests</h3>
            <div className="glass-panel p-6 rounded-[2.5rem] border-emerald-500/5 space-y-6">
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-stone-200">Enclave Shield</span>
                        <span className="text-[10px] font-black text-emerald-400 tracking-widest">2/3 DONE</span>
                    </div>
                    <div className="h-1.5 bg-stone-900 rounded-full overflow-hidden border border-white/5">
                        <div className="h-full bg-emerald-500 w-[66%] shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    </div>
                    <p className="text-[10px] text-stone-500 font-medium leading-relaxed">
                        Complete 3 security checkups to earn 500 Zipay points and a premium card skin.
                    </p>
                </div>

                <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                            <Icons.Shield />
                        </div>
                        <span className="text-[10px] font-black text-stone-300 uppercase">Check Security Status</span>
                    </div>
                    <button className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Start</button>
                </div>
            </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4 animate-in fade-in duration-300">
            <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1">Earnings Feed</h3>
            <div className="space-y-3">
                <div className="glass-panel p-4 rounded-3xl flex items-center justify-between border-emerald-500/5 border border-black/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                            <Icons.Receive />
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-stone-100">Bill Pay Cashback</h4>
                            <p className="text-[9px] text-stone-500 font-bold uppercase tracking-widest">Yesterday, 14:02</p>
                        </div>
                    </div>
                    <span className="text-sm font-black text-emerald-400">+₹12.00</span>
                </div>
            </div>
        </div>
      )}

      <div className="p-6 bg-emerald-950/20 border border-emerald-500/10 rounded-[2.5rem] flex items-center gap-4">
        <div className="text-emerald-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
            </svg>
        </div>
        <p className="text-[10px] text-emerald-500/80 font-bold uppercase tracking-widest leading-relaxed">
            Invite friends to the Zipay Enclave and earn ₹250 flat cashback once they verify their KYC.
        </p>
      </div>
    </div>
  );
};

export default RewardsHub;