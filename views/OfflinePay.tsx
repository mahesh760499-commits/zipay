import React, { useState } from 'react';
import { UserProfile, Transaction } from '../types';
import { Icons } from '../constants';

interface OfflinePayProps {
  user: UserProfile;
  onBack: () => void;
  onSuccess: (txn: Transaction) => void;
}

const OfflinePay: React.FC<OfflinePayProps> = ({ user, onBack, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState<'input' | 'generating' | 'qr'>('input');
  const [token, setToken] = useState('');

  const generateToken = () => {
    if (user.offlineTokensRemaining <= 0) return alert("Emergency tokens exhausted. Please sync online.");
    if (Number(amount) > 2000) return alert("Emergency limit is ₹2000 per token.");
    
    setStep('generating');
    setTimeout(() => {
      // Mock cryptographic token generation
      const mockToken = `ZPAY-OFF-${Math.random().toString(36).substr(2, 10).toUpperCase()}`;
      setToken(mockToken);
      setStep('qr');
      
      const newTxn: Transaction = {
        id: mockToken,
        type: 'offline',
        senderName: 'Offline Enclave',
        receiverName: 'Local Merchant',
        amount: Number(amount),
        timestamp: new Date().toLocaleString() + ' (Offline)',
        status: 'pending',
        riskScore: 0
      };
      onSuccess(newTxn);
    }, 2000);
  };

  return (
    <div className="space-y-6 pt-4 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-extrabold text-emerald-500">Emergency Offline Mode</h2>
      </header>

      {step === 'input' && (
        <div className="space-y-6">
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-[2rem] space-y-3">
             <div className="flex items-center gap-3 text-emerald-500">
                <Icons.WifiOff />
                <span className="font-black text-xs uppercase tracking-widest">Nano-Ledger Protocol</span>
             </div>
             <p className="text-xs text-stone-400 leading-relaxed">
                You can generate a secure offline payment token that works even without cellular data. 
                Tokens are valid for 24 hours and limited to 3 uses per sync cycle.
             </p>
             <div className="pt-2 flex gap-2">
                {[1,2,3].map(t => (
                    <div key={t} className={`h-1 flex-1 rounded-full ${t <= user.offlineTokensRemaining ? 'bg-emerald-500' : 'bg-stone-800'}`}></div>
                ))}
             </div>
             <p className="text-[10px] font-bold text-stone-500 text-right">{user.offlineTokensRemaining}/3 EMERGENCY TOKENS LEFT</p>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em] px-1">Payment Amount (Max ₹2000)</label>
            <div className="relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-stone-600">₹</span>
                <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="000"
                    className="w-full bg-stone-900 border border-stone-800 p-6 rounded-3xl outline-none focus:border-emerald-500 text-3xl font-black pl-12"
                />
            </div>
          </div>

          <button 
            onClick={generateToken}
            disabled={!amount || user.offlineTokensRemaining <= 0}
            className="w-full bg-emerald-600 hover:bg-emerald-500 py-5 rounded-3xl font-black text-lg shadow-xl shadow-emerald-600/20 active:scale-95 transition-all disabled:opacity-50 text-white"
          >
            Authorize Offline Token
          </button>
        </div>
      )}

      {step === 'generating' && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
           <div className="w-20 h-20 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
           <div className="text-center">
             <h3 className="text-xl font-bold">Signing Ledger</h3>
             <p className="text-xs text-stone-500 mt-2 uppercase tracking-widest">Encrypting Secure Enclave...</p>
           </div>
        </div>
      )}

      {step === 'qr' && (
        <div className="flex flex-col items-center space-y-8 animate-in zoom-in-95 duration-500">
           <div className="text-center">
              <h3 className="text-2xl font-black text-emerald-500">Token Generated</h3>
              <p className="text-xs text-stone-400 mt-1 uppercase tracking-widest">Show this to the merchant</p>
           </div>

           <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] animate-pulse-ring"></div>
              <div className="bg-white p-6 rounded-[3rem] shadow-2xl relative">
                 <img 
                   src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=offline_pay_${token}_amt_${amount}`} 
                   alt="Offline QR" 
                   className="w-64 h-64 grayscale"
                 />
              </div>
           </div>

           <div className="w-full glass-panel p-6 rounded-3xl border-emerald-500/20 border text-center space-y-2">
                <span className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Transaction Signature</span>
                <p className="font-mono text-sm font-bold text-emerald-500 tracking-tighter">{token}</p>
                <p className="text-[10px] text-stone-400 font-medium">Valid until tomorrow {new Date(Date.now() + 86400000).toLocaleTimeString()}</p>
           </div>

           <button onClick={onBack} className="w-full py-4 bg-stone-900 rounded-2xl font-black text-stone-400 hover:text-white transition-colors">
              I have paid
           </button>
        </div>
      )}
    </div>
  );
};

export default OfflinePay;