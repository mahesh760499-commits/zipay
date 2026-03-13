
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { getMarketIntelligence, getFinancialInsights } from '../services/geminiService';
import { Icons } from '../constants';
import { UserProfile, Transaction } from '../types';

interface MarketAnalyticsProps {
  onBack: () => void;
  user: UserProfile;
  transactions: Transaction[];
}

const MOCK_STOCK_DATA = [
  { time: '10:00', value: 24650 },
  { time: '11:00', value: 24780 },
  { time: '12:00', value: 24710 },
  { time: '01:00', value: 24890 },
  { time: '02:00', value: 24850 },
  { time: '03:00', value: 24920 },
];

const MarketAnalytics: React.FC<MarketAnalyticsProps> = ({ onBack, user, transactions }) => {
  const [intel, setIntel] = useState<any>(null);
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [marketData, financialData] = await Promise.all([
        getMarketIntelligence(),
        getFinancialInsights(transactions, user.balance)
      ]);
      setIntel(marketData);
      setInsights(financialData);
      setLoading(false);
    }
    load();
  }, [transactions, user.balance]);

  const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-4">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors border border-stone-700">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black text-emerald-50 tracking-tight">Market Analytics</h2>
          <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Global Asset Monitor</p>
        </div>
      </header>

      {/* Gold Rate Pulse */}
      <div className="glass-panel p-6 rounded-[2.5rem] bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/20">
         <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                  <Icons.Gift />
               </div>
               <div>
                  <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Gold Rate (24K / 10g)</p>
                  <h3 className="text-3xl font-black text-amber-100 mt-1">{loading ? '---' : intel.goldRate}</h3>
               </div>
            </div>
            <div className="bg-amber-500/20 px-2 py-1 rounded-lg text-[10px] font-black text-amber-500 uppercase">Live</div>
         </div>
      </div>

      {/* Stock Indices Chart */}
      <div className="glass-panel p-6 rounded-[2.5rem] space-y-4">
         <div className="flex justify-between items-end">
            <div>
               <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Nifty 50 Index</p>
               <h3 className="text-2xl font-black text-emerald-400 mt-1">{loading ? '---' : intel.nifty}</h3>
            </div>
            <div className="text-right">
               <span className="text-xs font-black text-emerald-500">+1.24%</span>
               <p className="text-[8px] font-black text-stone-600 uppercase tracking-widest mt-1">Today's Range</p>
            </div>
         </div>
         
         <div className="h-40 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={MOCK_STOCK_DATA}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0c0c0c', border: '1px solid #333', borderRadius: '12px' }}
                    labelStyle={{ color: '#aaa', fontSize: '10px', fontWeight: 'bold' }}
                  />
               </AreaChart>
            </ResponsiveContainer>
         </div>

         <div className="flex justify-between pt-2 border-t border-stone-800">
            <div className="flex flex-col">
               <span className="text-[9px] font-black text-stone-500 uppercase tracking-tighter">Sensex</span>
               <span className="text-sm font-black text-emerald-50">{loading ? '---' : intel.sensex}</span>
            </div>
            <div className="flex flex-col text-right">
               <span className="text-[9px] font-black text-stone-500 uppercase tracking-tighter">Market Sentiment</span>
               <span className="text-sm font-black text-blue-500">BULLISH</span>
            </div>
         </div>
      </div>

      {/* AI Market Sentinel Insight */}
      <div className="p-6 bg-emerald-950/20 border border-emerald-500/10 rounded-[2.5rem] space-y-4">
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
               <Icons.Shield />
            </div>
            <h4 className="text-sm font-black text-emerald-50 uppercase tracking-widest">Security Analyst Insight</h4>
         </div>
         <p className="text-xs text-stone-400 font-black leading-relaxed italic">
            {loading ? 'Analyzing global macro indicators...' : `"${intel.insight}"`}
         </p>
      </div>

      {/* Personal Financial Insights */}
      <div className="space-y-6 pt-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-black dark:text-white px-1">Personal Wealth Insights</h3>
        
        <div className="glass-panel p-6 rounded-[2.5rem] space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Icons.Chart />
            </div>
            <div>
              <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Spending Breakdown</p>
              <h4 className="text-lg font-black text-black dark:text-white">AI Categorization</h4>
            </div>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={loading ? [] : insights.spendingByCategory}>
                <XAxis dataKey="category" hide />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #eee', borderRadius: '12px' }}
                />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {loading ? null : insights.spendingByCategory.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-slate-50 dark:bg-stone-800/50 rounded-2xl border border-black/5">
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">AI Summary</p>
              <p className="text-xs font-black text-black dark:text-white leading-relaxed">
                {loading ? 'Analyzing your ledger...' : insights.summary}
              </p>
            </div>

            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-500/10">
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Expert Advice</p>
              <p className="text-xs font-black text-emerald-900 dark:text-emerald-100 leading-relaxed">
                {loading ? 'Calculating optimal strategy...' : insights.advice}
              </p>
            </div>

            <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-500/10">
              <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">Neural Forecast</p>
              <p className="text-xs font-black text-amber-900 dark:text-amber-100 leading-relaxed">
                {loading ? 'Projecting future balance...' : insights.forecast}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sources Grounding */}
      {!loading && intel.sources.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-[10px] font-black text-stone-500 uppercase tracking-widest px-1">Verifiable Sources</h3>
          <div className="grid grid-cols-1 gap-2">
            {intel.sources.map((source: any, i: number) => (
              <a 
                key={i} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 glass-panel rounded-2xl hover:bg-emerald-500/5 transition-colors border-black/5"
              >
                <span className="text-[10px] font-black text-stone-300 uppercase truncate pr-4">{source.title}</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 text-emerald-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      )}
      
      <p className="text-center text-[8px] font-black text-stone-600 uppercase tracking-[0.5em] mt-8">
        Real-time Data Grounded by Gemini AI
      </p>
    </div>
  );
};

export default MarketAnalytics;
