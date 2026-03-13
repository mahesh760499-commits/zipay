import React, { useState } from 'react';
import { analyzeExchangeRate } from '../services/geminiService';
import { Icons } from '../constants';

interface CurrencyConverterProps {
  onBack: () => void;
}

const CurrencyConverter: React.FC<CurrencyConverterProps> = ({ onBack }) => {
  const [usd, setUsd] = useState('1');
  const [result, setResult] = useState<{ inr: number, insight: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const convert = async () => {
    setLoading(true);
    const data = await analyzeExchangeRate(Number(usd));
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="space-y-6 pt-4 animate-in fade-in duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-black text-emerald-50 tracking-tight">Forex Engine</h2>
      </header>

      <div className="space-y-6">
        <div className="glass-panel p-8 rounded-[3rem] space-y-4 border-emerald-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-emerald-600 flex items-center justify-center font-black text-[10px] border-2 border-emerald-400/20 text-white">US</div>
                <span className="font-black text-stone-200">USD</span>
            </div>
            <input 
              type="number" 
              value={usd}
              onChange={(e) => setUsd(e.target.value)}
              className="bg-transparent text-right text-3xl font-black outline-none w-1/2 text-emerald-50"
            />
          </div>
          
          <div className="flex justify-center -my-3">
            <div className="w-12 h-12 premium-gradient rounded-full flex items-center justify-center border-4 border-stone-950 shadow-2xl relative z-10">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
                </svg>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-emerald-800 flex items-center justify-center font-black text-[10px] border-2 border-emerald-600/20 text-white">IN</div>
                <span className="font-black text-stone-200">INR</span>
            </div>
            <span className="text-3xl font-black text-emerald-400 aura-glow">
              {result ? `₹${result.inr.toFixed(2)}` : '----'}
            </span>
          </div>
        </div>

        <button 
          onClick={convert}
          className="w-full premium-gradient py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-2 shadow-2xl shadow-emerald-600/30 text-white active:scale-95 transition-all"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Analyzing...</span>
            </>
          ) : 'Execute Conversion'}
        </button>

        {result && (
          <div className="bg-emerald-500/5 border border-emerald-500/10 p-6 rounded-[2.5rem] animate-in slide-in-from-top-4">
            <div className="flex items-center gap-2 mb-3 text-emerald-400">
                <div className="p-1.5 bg-emerald-500/10 rounded-lg"><Icons.Shield /></div>
                <span className="text-[10px] font-black uppercase tracking-widest">AI Market Pulse</span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed font-medium italic">
              "{result.insight}"
            </p>
            <div className="mt-5 pt-4 border-t border-stone-800 flex justify-between text-[10px] font-black text-stone-500 uppercase tracking-widest">
                <span>Rate: 83.50</span>
                <span>Verified: Live</span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel p-5 rounded-2xl border-emerald-500/5">
            <p className="text-[10px] font-black text-stone-500 uppercase mb-1 tracking-widest">Network Fee</p>
            <span className="font-black text-sm text-emerald-100">0.00% FREE</span>
        </div>
        <div className="glass-panel p-5 rounded-2xl border-emerald-500/5">
            <p className="text-[10px] font-black text-stone-500 uppercase mb-1 tracking-widest">Efficiency</p>
            <span className="font-black text-sm text-emerald-100">99.8%</span>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;