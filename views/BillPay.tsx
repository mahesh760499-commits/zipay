
import React, { useState } from 'react';
import { BillType, Transaction } from '../types';

interface BillPayProps {
  type: BillType;
  onBack: () => void;
  onSuccess: (txn: Transaction) => void;
}

const BillPay: React.FC<BillPayProps> = ({ type, onBack, onSuccess }) => {
  const [step, setStep] = useState<'details' | 'confirm' | 'processing' | 'done'>('details');
  const [id, setId] = useState('');
  const [amount, setAmount] = useState('');

  const config = {
    electricity: { title: 'Electricity Bill', placeholder: 'Consumer Number', provider: 'MSEB Mahavitaran' },
    water: { title: 'Water Bill', placeholder: 'Connection ID', provider: 'Water Authority' },
    recharge: { title: 'Mobile Recharge', placeholder: 'Mobile Number', provider: 'Choose Operator' },
    gas: { title: 'LPG Gas Booking', placeholder: 'LPG ID / Mobile', provider: 'Gas Agency' },
    insurance: { title: 'Insurance Premium', placeholder: 'Policy Number', provider: 'LIC / ICICI / HDFC' },
    tv: { title: 'TV Recharge', placeholder: 'Subscriber ID / VC Number', provider: 'Tata Play / Dish TV' },
    train: { title: 'Train Booking', placeholder: 'IRCTC User ID', provider: 'IRCTC Rail' },
    bus: { title: 'Bus Booking', placeholder: 'Passenger Mobile', provider: 'Zipay Travel' }
  }[type];

  const handlePay = () => {
    setStep('processing');
    setTimeout(() => {
      const txn: Transaction = {
        id: `BIL${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        type: 'bill',
        senderName: 'You',
        receiverName: config.provider,
        amount: Number(amount),
        timestamp: new Date().toLocaleString(),
        status: 'success',
        riskScore: 0,
        category: type
      };
      onSuccess(txn);
      setStep('done');
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col pt-4 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-primary-dynamic">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-extrabold" style={{ color: 'var(--text-main)' }}>{config.title}</h2>
      </header>

      {step === 'details' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">{config.placeholder}</label>
            <input 
              type="text" 
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="e.g. 91029310"
              className="w-full bg-stone-900 border border-stone-800 p-4 rounded-2xl outline-none focus:border-primary-dynamic font-bold"
              style={{ color: 'var(--text-main)' }}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Amount (₹)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-stone-900 border border-stone-800 p-4 rounded-2xl outline-none focus:border-primary-dynamic font-black text-2xl"
              style={{ color: 'var(--text-main)' }}
            />
          </div>
          <button 
            disabled={!id || !amount}
            onClick={() => setStep('confirm')}
            className="w-full premium-gradient py-4 rounded-2xl font-black uppercase tracking-widest text-white disabled:opacity-50 shadow-xl"
          >
            Process Info
          </button>
        </div>
      )}

      {step === 'confirm' && (
        <div className="space-y-6 animate-in fade-in">
            <div className="glass-panel p-6 rounded-3xl space-y-4">
                <div className="flex justify-between border-b border-stone-800 pb-3">
                    <span className="text-stone-500 text-xs font-bold uppercase">Provider</span>
                    <span className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>{config.provider}</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-3">
                    <span className="text-stone-500 text-xs font-bold uppercase">Account</span>
                    <span className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>{id}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-stone-500 text-xs font-bold uppercase">Payable</span>
                    <span className="text-xl font-black aura-glow" style={{ color: 'var(--primary)' }}>₹{amount}</span>
                </div>
            </div>
            <button 
                onClick={handlePay}
                className="w-full premium-gradient py-4 rounded-2xl font-black uppercase tracking-widest text-white shadow-xl"
            >
                Confirm Payment
            </button>
        </div>
      )}

      {step === 'processing' && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-6">
          <div className="w-16 h-16 border-4 border-primary-dynamic border-t-transparent rounded-full animate-spin"></div>
          <div className="text-center">
            <h3 className="text-xl font-black" style={{ color: 'var(--text-main)' }}>Secure Gate Opening</h3>
            <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest">Zipay Enclave Processing...</p>
          </div>
        </div>
      )}

      {step === 'done' && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-in zoom-in-95">
          <div className="w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center shadow-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-10 h-10 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black" style={{ color: 'var(--text-main)' }}>Success!</h2>
            <p className="text-stone-500 mt-2 font-mono uppercase tracking-widest">Ref: {id}</p>
          </div>
          <button onClick={onBack} className="w-full bg-stone-900 border border-stone-800 py-4 rounded-2xl font-black uppercase tracking-widest" style={{ color: 'var(--text-main)' }}>Return to Hub</button>
        </div>
      )}
    </div>
  );
};

export default BillPay;
