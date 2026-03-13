
import React, { useState } from 'react';
import { UserProfile, Transaction, FraudAnalysis } from '../types';
import { Icons } from '../constants';
import { analyzeTransactionRisk } from '../services/geminiService';

interface SendMoneyProps {
  user: UserProfile;
  onSuccess: (txn: Transaction) => void;
  onBack: () => void;
}

const SendMoney: React.FC<SendMoneyProps> = ({ user, onSuccess, onBack }) => {
  const [step, setStep] = useState<'details' | 'security_check' | 'pin' | 'processing' | 'success' | 'risk_alert'>('details');
  const [amount, setAmount] = useState('');
  const [receiver, setReceiver] = useState('');
  const [pin, setPin] = useState(['', '', '', '']);
  const [riskResult, setRiskResult] = useState<FraudAnalysis | null>(null);
  const [securityProgress, setSecurityProgress] = useState(0);

  const handleNext = async () => {
    if (!amount || !receiver) return;
    if (Number(amount) > user.balance) {
      alert("Insufficient balance in Enclave.");
      return;
    }
    
    setStep('security_check');
    
    // Simulate deep security scan
    let progress = 0;
    const interval = setInterval(async () => {
      progress += 10;
      setSecurityProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        
        const analysis = await analyzeTransactionRisk(
          Number(amount),
          "Mumbai, IN",
          "iPhone 15 Pro",
          false,
          0
        );

        setRiskResult(analysis);
        
        if (analysis.score > 60) {
          setStep('risk_alert');
        } else {
          setStep('pin');
        }
      }
    }, 200);
  };

  const handlePinSubmit = () => {
    if (pin.every(v => v)) {
      setStep('processing');
      setTimeout(() => {
        const newTxn: Transaction = {
          id: `TXN${Math.floor(Math.random() * 900000 + 100000)}`,
          type: 'send',
          senderName: 'You',
          receiverName: receiver,
          amount: Number(amount),
          timestamp: new Date().toLocaleString(),
          status: 'success',
          riskScore: riskResult?.score || 0
        };
        onSuccess(newTxn);
        setStep('success');
      }, 2000);
    }
  };

  return (
    <div className="h-full flex flex-col pt-4 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-extrabold text-emerald-50">Send Assets</h2>
      </header>

      {step === 'details' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-stone-500 uppercase tracking-widest ml-1">Recipient Protocol</label>
            <input 
              type="text" 
              placeholder="Name or UPI ID"
              value={receiver}
              onChange={(e) => setReceiver(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 p-5 rounded-[1.5rem] outline-none focus:border-emerald-500 font-bold transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-stone-500 uppercase tracking-widest ml-1">Transfer Magnitude</label>
            <input 
              type="number" 
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-transparent text-center text-5xl font-black p-4 rounded-2xl outline-none text-emerald-50 aura-glow"
            />
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-[1.5rem] flex items-center justify-between">
            <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Available Balance</p>
            <p className="text-sm font-black text-emerald-50">₹{user.balance.toLocaleString()}</p>
          </div>
          <button 
            onClick={handleNext}
            className="w-full premium-gradient py-5 rounded-[1.5rem] font-black text-lg shadow-xl shadow-emerald-500/20 active:scale-95 transition-all text-white uppercase tracking-widest"
          >
            Authorize Flow
          </button>
        </div>
      )}

      {step === 'security_check' && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-10 animate-in fade-in zoom-in-95 duration-500">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="relative w-32 h-32 border-4 border-slate-100 rounded-full flex items-center justify-center bg-white shadow-2xl">
              <div className="text-blue-600 animate-bounce">
                <Icons.Shield size={48} />
              </div>
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle 
                  cx="64" cy="64" r="60" 
                  stroke="#3b82f6" strokeWidth="4" fill="transparent" 
                  strokeDasharray="377" 
                  strokeDashoffset={377 - (377 * securityProgress / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-200 ease-linear"
                />
              </svg>
            </div>
          </div>
          <div className="text-center space-y-3">
            <h3 className="text-xl font-black text-black">Neural Security Scan</h3>
            <div className="flex flex-col gap-1">
              <p className="text-[10px] font-[900] text-blue-600 uppercase tracking-[0.2em]">
                {securityProgress < 30 ? 'Verifying Device Integrity...' : 
                 securityProgress < 60 ? 'Analyzing Network Protocol...' : 
                 securityProgress < 90 ? 'Checking Recipient Safety...' : 'Finalizing Risk Assessment...'}
              </p>
              <div className="w-48 h-1 bg-slate-100 rounded-full mx-auto overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-200"
                  style={{ width: `${securityProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full px-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="text-emerald-500"><Icons.Lock size={16} /></div>
              <span className="text-[9px] font-black uppercase text-black/40">Encrypted</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <div className="text-blue-500"><Icons.Key size={16} /></div>
              <span className="text-[9px] font-black uppercase text-black/40">Verified</span>
            </div>
          </div>
        </div>
      )}

      {step === 'risk_alert' && (
        <div className="text-center space-y-6 animate-in zoom-in-95">
          <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-full mx-auto flex items-center justify-center">
            <Icons.Shield />
          </div>
          <div>
            <h2 className="text-2xl font-black text-red-500">Security Intervention</h2>
            <p className="text-stone-400 mt-2 text-sm">{riskResult?.reason}</p>
          </div>
          <div className="glass-panel p-5 rounded-[2rem] text-left border-red-500/20">
            <p className="text-xs text-stone-300 font-medium leading-relaxed">Zipay Sentinel has flagged this transaction. Proceeding requires secondary neural biometric validation.</p>
          </div>
          <button className="w-full bg-red-600 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-white" onClick={() => setStep('pin')}>Verify Identity</button>
          <button className="text-stone-500 font-black uppercase tracking-widest text-[10px]" onClick={onBack}>Abort Transaction</button>
        </div>
      )}

      {step === 'pin' && (
        <div className="text-center space-y-8">
          <div>
            <h2 className="text-2xl font-black text-emerald-50">Enter Secure PIN</h2>
            <p className="text-stone-500 font-bold uppercase text-[10px] mt-2 tracking-widest">Transferring ₹{amount} to {receiver}</p>
          </div>
          <div className="flex justify-center gap-4">
            {pin.map((digit, idx) => (
              <input 
                key={idx}
                id={`pin-${idx}`}
                type="password"
                maxLength={1}
                value={digit}
                onChange={(e) => {
                  const newPin = [...pin];
                  newPin[idx] = e.target.value;
                  setPin(newPin);
                  if (e.target.value && idx < 3) document.getElementById(`pin-${idx+1}`)?.focus();
                }}
                className="w-14 h-16 bg-stone-900 border-2 border-stone-800 rounded-2xl text-center text-3xl font-black focus:border-emerald-500 outline-none transition-all text-emerald-50"
              />
            ))}
          </div>
          <button onClick={handlePinSubmit} className="w-full premium-gradient py-5 rounded-[1.5rem] font-black text-lg uppercase tracking-widest text-white shadow-xl shadow-emerald-500/20">Finalize Transfer</button>
        </div>
      )}

      {step === 'processing' && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-6">
          <div className="w-20 h-20 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(16,185,129,0.2)]"></div>
          <div className="text-center">
            <h3 className="text-xl font-black text-emerald-50">Securing Assets</h3>
            <p className="text-[10px] text-stone-500 uppercase font-black tracking-widest mt-2">Connecting to Secure Enclave Node...</p>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-8 text-center animate-in zoom-in-95">
          <div className="relative">
              <div className="absolute inset-0 bg-emerald-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative w-28 h-28 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-14 h-14 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-black text-emerald-400 tracking-tight">Flow Authorized</h2>
            <p className="text-5xl font-black mt-4 text-emerald-50 aura-glow">₹{amount}</p>
            <p className="text-stone-500 font-bold uppercase text-[10px] mt-2 tracking-widest">Sent to {receiver}</p>
          </div>

          <div className="w-full space-y-4">
            <div className="glass-panel p-6 rounded-[2.5rem] bg-emerald-500/5 border-emerald-500/20 shadow-lg flex flex-col items-center gap-3">
               <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                  <Icons.Shield />
               </div>
               <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Security Verified</h4>
               <p className="text-xs text-stone-300 font-bold">Transaction secured with AES-256 encryption.</p>
            </div>
            
            <div className="w-full glass-panel p-6 rounded-[2.5rem] bg-emerald-500/5 border-emerald-500/20 shadow-lg flex flex-col items-center gap-3">
               <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                  <Icons.Gift />
               </div>
               <h4 className="text-sm font-black text-emerald-400">Cashback Unlocked!</h4>
               <p className="text-xs text-stone-300 font-bold">You earned ₹12.50 for this payment.</p>
            </div>
          </div>

          <div className="w-full space-y-3">
             <button onClick={onBack} className="w-full py-5 rounded-[1.5rem] font-black text-stone-300 bg-stone-900 border border-stone-800 hover:text-emerald-400 transition-all uppercase tracking-widest">Done</button>
             <p className="text-[8px] text-stone-600 font-black uppercase tracking-[0.4em]">Ref: ZPAY-TX-98401</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SendMoney;
