
import React, { useState } from 'react';
import { UserProfile, Transaction, AppState } from '../types';
import { Icons } from '../constants';

interface BuyGoldProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onBack: () => void;
  onSuccess: (txn: Transaction) => void;
}

const BuyGold: React.FC<BuyGoldProps> = ({ user, setUser, onBack, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const goldPricePerGram = 6250; // Mock price

  const handlePurchase = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;
    if (numAmount > user.balance) {
      alert("Insufficient balance in Master Enclave");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const grams = numAmount / goldPricePerGram;
      const newBalance = user.balance - numAmount;
      const newGoldBalance = user.goldBalance + grams;

      setUser({
        ...user,
        balance: newBalance,
        goldBalance: newGoldBalance
      });

      const txn: Transaction = {
        id: `GOLD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        type: 'send',
        senderName: user.name,
        receiverName: 'Digital Gold Vault',
        amount: numAmount,
        timestamp: new Date().toLocaleTimeString(),
        status: 'success',
        riskScore: 0.01,
        cashbackEarned: Math.floor(numAmount * 0.01)
      };

      onSuccess(txn);
      setIsProcessing(false);
      onBack();
    }, 2000);
  };

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in slide-in-from-bottom-8 duration-700">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-slate-100/10 dark:bg-stone-900 rounded-xl hover:bg-slate-200/20 dark:hover:bg-stone-800 transition-colors border border-black/5">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-amber-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>Digital Gold</h2>
          <p className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Secure Asset Accumulation</p>
        </div>
      </header>

      <div className="glass-panel p-8 rounded-[3rem] border-amber-500/20 bg-amber-500/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
        <div className="flex flex-col items-center gap-4 text-center relative z-10">
          <div className="w-20 h-20 bg-amber-500 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-amber-500/20 rotate-3">
            <Icons.Currency />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-600 mb-1">Current Gold Balance</p>
            <h3 className="text-4xl font-black text-black">{user.goldBalance.toFixed(4)} <span className="text-lg opacity-40">gm</span></h3>
            <p className="text-[10px] font-bold text-stone-500 mt-2">≈ ₹{(user.goldBalance * goldPricePerGram).toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-stone-500">Purchase Protocol</h3>
          <span className="text-[10px] font-black text-amber-600 uppercase">₹{goldPricePerGram}/gm</span>
        </div>
        
        <div className="glass-panel p-6 rounded-[2.5rem] space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 ml-2">Amount in INR</label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-stone-300">₹</span>
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-6 pl-12 pr-6 text-3xl font-black outline-none focus:ring-4 focus:ring-amber-500/10 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center text-amber-600">
                <Icons.Chart />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-700">Estimated Gold</span>
            </div>
            <span className="text-lg font-black text-amber-600">
              {amount ? (parseFloat(amount) / goldPricePerGram).toFixed(4) : '0.0000'} gm
            </span>
          </div>

          <button 
            onClick={handlePurchase}
            disabled={isProcessing || !amount}
            className="w-full premium-gradient py-6 rounded-[2rem] font-black text-white text-xl uppercase tracking-widest shadow-xl shadow-amber-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            {isProcessing ? 'Processing Neural Link...' : 'Authorize Purchase'}
          </button>
        </div>
      </div>

      <div className="p-6 bg-slate-900 rounded-[2.5rem] flex items-start gap-4">
        <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500 shrink-0">
          <Icons.Shield />
        </div>
        <div>
          <h4 className="text-sm font-black text-white uppercase tracking-tight">Insured by Enclave</h4>
          <p className="text-[10px] text-stone-500 font-medium leading-relaxed mt-1">Your digital gold is backed by 24K physical gold stored in secure vaults and insured against all risks.</p>
        </div>
      </div>
    </div>
  );
};

export default BuyGold;
