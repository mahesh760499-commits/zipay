import React, { useState, useMemo, useEffect } from 'react';
import { Transaction, AppState } from '../types';
import { Icons } from '../constants';
import { filterTransactionsAI } from '../services/geminiService';

interface TransactionHistoryProps {
  transactions: Transaction[];
  onBack: () => void;
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions, onBack }) => {
  const [filter, setFilter] = useState<'all' | 'send' | 'receive' | 'bill' | 'offline'>('all');
  const [search, setSearch] = useState('');
  const [aiSearch, setAiSearch] = useState('');
  const [aiFilteredIds, setAiFilteredIds] = useState<string[] | null>(null);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleAiSearch = async () => {
    if (!aiSearch.trim()) {
      setAiFilteredIds(null);
      return;
    }
    setIsAiSearching(true);
    try {
      const ids = await filterTransactionsAI(aiSearch, transactions);
      setAiFilteredIds(ids);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAiSearching(false);
    }
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter(txn => {
      const matchesFilter = filter === 'all' || txn.type === filter;
      const matchesSearch = 
        txn.receiverName.toLowerCase().includes(search.toLowerCase()) || 
        txn.senderName.toLowerCase().includes(search.toLowerCase()) ||
        txn.id.toLowerCase().includes(search.toLowerCase());
      
      const matchesAi = aiFilteredIds === null || aiFilteredIds.includes(txn.id);
      
      return matchesFilter && matchesSearch && matchesAi;
    });
  }, [transactions, filter, search, aiFilteredIds]);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert("Statement generated and secured in your local vault. (PDF Download Simulated)");
    }, 2500);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'receive': return <Icons.Receive />;
      case 'offline': return <Icons.WifiOff />;
      case 'bill': return <Icons.Lightning />;
      default: return <Icons.Send />;
    }
  };

  return (
    <div className="h-full flex flex-col pt-4 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors border border-stone-700">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </button>
          <div>
            <h2 className="text-xl font-black text-emerald-50 tracking-tight">Statement Ledger</h2>
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Enclave Transaction Logs</p>
          </div>
        </div>
        <button 
          onClick={handleDownload}
          disabled={isDownloading}
          className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 hover:bg-emerald-500/20 transition-all active:scale-95 disabled:opacity-50"
        >
          {isDownloading ? (
            <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M7.5 12l4.5 4.5m0 0 4.5-4.5M12 3v13.5" />
            </svg>
          )}
        </button>
      </header>

      {/* Filters & Search */}
      <div className="space-y-4 mb-6">
        <div className="flex flex-col gap-3">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Basic search..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 p-4 pl-12 rounded-2xl outline-none focus:border-emerald-500 font-bold transition-all text-sm text-stone-200"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-600">
              <Icons.Search size={18} />
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-red-500/20 rounded-2xl blur-sm opacity-50"></div>
            <div className="relative flex items-center bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden">
              <input 
                type="text" 
                placeholder="AI Neural Search (e.g. 'over 1000')" 
                value={aiSearch}
                onChange={(e) => setAiSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
                className="flex-1 bg-transparent p-4 pl-12 outline-none font-bold text-sm text-blue-400 placeholder:text-stone-600"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500">
                {isAiSearching ? (
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Icons.Mic size={18} />
                )}
              </div>
              <button 
                onClick={handleAiSearch}
                className="px-4 py-2 text-[10px] font-black uppercase text-blue-500 hover:text-blue-400 transition-colors"
              >
                Analyze
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {(['all', 'send', 'receive', 'bill', 'offline'] as const).map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${filter === type ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 border-emerald-400' : 'bg-stone-900 text-stone-500 border-stone-800'}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="flex-1 space-y-3 overflow-y-auto no-scrollbar pb-8">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((txn) => (
            <div key={txn.id} className="glass-panel p-5 rounded-[2.2rem] flex items-center justify-between border border-black/5 hover:border-emerald-500/20 transition-all group">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner border border-black/5 ${txn.type === 'receive' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-stone-900 text-stone-400'}`}>
                  {getIcon(txn.type)}
                </div>
                <div>
                  <h4 className="font-black text-sm text-stone-100 tracking-tight">{txn.type === 'receive' ? txn.senderName : txn.receiverName}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-[9px] font-black uppercase tracking-tighter text-stone-500">{txn.timestamp}</p>
                    <span className="text-[8px] font-mono text-stone-600">#{txn.id}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className={`font-black text-sm tracking-tight ${txn.type === 'receive' ? 'text-emerald-500' : 'text-stone-100'}`}>
                  {txn.type === 'receive' ? '+' : '-'}₹{txn.amount.toLocaleString('en-IN')}
                </span>
                <div className="flex items-center justify-end gap-1.5 mt-1.5">
                  <div className={`w-1 h-1 rounded-full ${txn.status === 'success' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                  <p className={`text-[8px] font-black uppercase tracking-widest ${txn.status === 'success' ? 'text-emerald-500/70' : 'text-amber-500/70'}`}>{txn.status}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-40 opacity-40">
            <Icons.History />
            <p className="text-[10px] font-black uppercase tracking-widest mt-4">No matching records found</p>
          </div>
        )}
      </div>

      {/* Bottom Summary (Static simulation) */}
      <div className="mt-auto p-6 bg-stone-950/50 border border-stone-800 rounded-[2.5rem] flex items-center justify-between shadow-2xl">
        <div className="flex flex-col">
          <span className="text-[8px] font-black text-stone-500 uppercase tracking-widest">Total Volume</span>
          <span className="text-lg font-black text-emerald-50">₹{transactions.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString('en-IN')}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
            <Icons.Shield />
          </div>
          <div className="text-right">
            <p className="text-[9px] font-black text-stone-400 uppercase tracking-tighter">Verified Ledger</p>
            <p className="text-[8px] font-black text-emerald-500/70 uppercase">Protocol 2.6 Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;