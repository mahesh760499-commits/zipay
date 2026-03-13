import React, { useState, useEffect } from 'react';
import { AppState, UserProfile, VaultItem, Transaction } from '../types';
import { Icons } from '../constants';

interface SecureVaultProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onBack: () => void;
  onSuccess: (txn: Transaction) => void;
}

const MOCK_VAULT_ITEMS: VaultItem[] = [
  { id: 'v1', type: 'card', title: 'Virtual Alpha Card', subtitle: 'HDFC Priority Link', content: '4590 8821 0032 1109', meta: { cvv: '492', exp: '09/28', brand: 'VISA' } },
  { id: 'v2', type: 'card', title: 'Stealth Burner', subtitle: 'Single-use Ledger', content: '5501 0092 1123 9940', meta: { cvv: '001', exp: '12/25', brand: 'MASTERCARD' } },
  { id: 'v3', type: 'document', title: 'Identity Ledger', subtitle: 'Aadhaar Verified', content: 'Encrypted Identity Blob (AES-256)' },
  { id: 'v4', type: 'ledger', title: 'Private Transactions', subtitle: 'Zero-Knowledge Log', content: '12 Secure Turns Registered' },
];

const SecureVault: React.FC<SecureVaultProps> = ({ user, setUser, onBack, onSuccess }) => {
  const [isAuthenticating, setIsAuthenticating] = useState(true);
  const [activeTab, setActiveTab] = useState<'cards' | 'docs' | 'savings' | 'keys'>('cards');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [transferAmount, setTransferAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAuthenticating(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleTransfer = (direction: 'deposit' | 'withdraw') => {
    const amount = parseFloat(transferAmount);
    if (isNaN(amount) || amount <= 0) return;

    if (direction === 'deposit' && amount > user.balance) {
      alert("Insufficient balance in Master Enclave");
      return;
    }
    if (direction === 'withdraw' && amount > user.vaultBalance) {
      alert("Insufficient balance in Secret Vault");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const newBalance = direction === 'deposit' ? user.balance - amount : user.balance + amount;
      const newVaultBalance = direction === 'deposit' ? user.vaultBalance + amount : user.vaultBalance - amount;

      setUser({
        ...user,
        balance: newBalance,
        vaultBalance: newVaultBalance
      });

      const txn: Transaction = {
        id: `VAULT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        type: direction === 'deposit' ? 'send' : 'receive',
        senderName: direction === 'deposit' ? user.name : 'Secret Vault',
        receiverName: direction === 'deposit' ? 'Secret Vault' : user.name,
        amount: amount,
        timestamp: new Date().toLocaleTimeString(),
        status: 'success',
        riskScore: 0.001
      };

      onSuccess(txn);
      setIsProcessing(false);
      setTransferAmount('');
    }, 1500);
  };

  const toggleReveal = (id: string) => {
    const newRevealed = new Set(revealedIds);
    if (newRevealed.has(id)) newRevealed.delete(id);
    else newRevealed.add(id);
    setRevealedIds(newRevealed);
  };

  if (isAuthenticating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 animate-in fade-in duration-500">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[60px] animate-pulse"></div>
          <div className="relative w-32 h-32 rounded-full border-4 border-slate-100 flex items-center justify-center text-black border border-black/5 shadow-xl bg-white">
            <div className="absolute inset-0 border-4 border-red-500 border-t-transparent rounded-full animate-[spin_1s_linear_infinite]"></div>
            <Icons.Fingerprint />
          </div>
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-black uppercase tracking-tighter">Identity Proof</h2>
          <p className="text-[10px] font-black text-stone-500 uppercase tracking-[0.4em]">Zero-Knowledge Challenge</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in slide-in-from-bottom-4 duration-700">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-stone-100 rounded-xl hover:bg-stone-200 transition-colors border border-black/5">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5 text-black">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black text-black tracking-tight">Enclave Vault</h2>
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Secret Asset Management</p>
        </div>
      </header>

      {/* Vault Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl border border-black/5 overflow-x-auto no-scrollbar">
        {[
          { id: 'cards', label: 'Cards', icon: Icons.Card },
          { id: 'savings', label: 'Savings', icon: Icons.Currency },
          { id: 'docs', label: 'Identities', icon: Icons.Doc },
          { id: 'keys', label: 'Recovery', icon: Icons.Key },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${activeTab === tab.id ? 'bg-white text-black shadow-md border border-black/5' : 'text-stone-500'}`}
          >
            <tab.icon />
            <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4 pt-4">
        {activeTab === 'cards' && (
          <div className="space-y-8">
            {MOCK_VAULT_ITEMS.filter(i => i.type === 'card').map(card => (
              <div key={card.id} className="relative group">
                <div className="glass-panel p-8 rounded-[2.5rem] bg-gradient-to-br from-stone-900 to-black border-transparent shadow-2xl min-h-[220px] flex flex-col justify-between relative overflow-hidden active:scale-95 transition-all cursor-pointer border border-white/5">
                  {/* Holographic Glint */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none"></div>
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-black text-white uppercase tracking-widest">{card.title}</h4>
                      <p className="text-[9px] text-stone-500 font-bold uppercase">{card.subtitle}</p>
                    </div>
                    <div className="text-white opacity-40 group-hover:opacity-100 transition-opacity">
                      {card.meta?.brand === 'VISA' ? (
                        <span className="italic font-black text-2xl">VISA</span>
                      ) : (
                        <div className="flex gap-1">
                          <div className="w-8 h-8 rounded-full bg-red-500 border border-white/20"></div>
                          <div className="w-8 h-8 rounded-full bg-amber-500 -ml-4 border border-white/20"></div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="py-4">
                    <p className="text-xl font-mono font-bold text-white tracking-[0.25em] flex justify-between">
                      {revealedIds.has(card.id) ? card.content : card.content.replace(/\d{4} \d{4} \d{4}/, '•••• •••• ••••')}
                    </p>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="flex gap-6">
                      <div>
                        <p className="text-[8px] font-black text-stone-600 uppercase tracking-widest">Expiry</p>
                        <p className="text-xs font-black text-stone-300">{card.meta?.exp}</p>
                      </div>
                      <div>
                        <p className="text-[8px] font-black text-stone-600 uppercase tracking-widest">CVV</p>
                        <p className="text-xs font-black text-stone-300">{revealedIds.has(card.id) ? card.meta?.cvv : '•••'}</p>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleReveal(card.id); }}
                      className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-md border border-white/20"
                    >
                      {revealedIds.has(card.id) ? <Icons.Lock /> : <Icons.Shield />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <button className="w-full border-2 border-dashed border-slate-200 p-8 rounded-[2.5rem] flex flex-col items-center gap-3 text-slate-400 hover:border-blue-500 hover:text-blue-500 transition-all">
               <div className="p-3 bg-slate-50 rounded-2xl border border-black/5"><Icons.Currency /></div>
               <span className="text-[10px] font-black uppercase tracking-widest">Generate Burner Key</span>
            </button>
          </div>
        )}

        {activeTab === 'savings' && (
          <div className="space-y-6">
            <div className="glass-panel p-8 rounded-[3rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
              <div className="relative z-10 flex flex-col items-center text-center gap-2">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Secret Vault Balance</p>
                <h3 className="text-4xl font-black tracking-tight">₹{user.vaultBalance.toLocaleString('en-IN')}</h3>
                <div className="flex items-center gap-2 mt-2 px-3 py-1 bg-white/10 rounded-full border border-white/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-[8px] font-black uppercase tracking-widest">Compounding Active</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-[2.5rem] space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 ml-2">Transfer Amount</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-stone-300">₹</span>
                  <input 
                    type="number"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-6 pl-12 pr-6 text-2xl font-black outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleTransfer('deposit')}
                  disabled={isProcessing || !transferAmount}
                  className="py-5 bg-black rounded-2xl font-black text-white text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all disabled:opacity-50"
                >
                  Deposit
                </button>
                <button 
                  onClick={() => handleTransfer('withdraw')}
                  disabled={isProcessing || !transferAmount}
                  className="py-5 bg-white border border-slate-200 rounded-2xl font-black text-black text-xs uppercase tracking-widest shadow-md active:scale-95 transition-all disabled:opacity-50"
                >
                  Withdraw
                </button>
              </div>
            </div>

            <div className="p-6 bg-blue-50 rounded-[2rem] border border-blue-100 flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                <Icons.Shield />
              </div>
              <div>
                <h4 className="text-sm font-black text-blue-900 uppercase tracking-tight">Zero-Visibility Savings</h4>
                <p className="text-[10px] text-blue-700/60 font-medium leading-relaxed mt-1">Funds in the Secret Vault are hidden from standard statements and only accessible via neural biometric proof.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="space-y-4">
             {MOCK_VAULT_ITEMS.filter(i => i.type === 'document').map(doc => (
               <div key={doc.id} className="glass-panel p-6 rounded-[2rem] flex items-center justify-between hover:bg-slate-50 transition-all border border-black/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-500/10">
                      <Icons.Doc />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-black">{doc.title}</h4>
                      <p className="text-[9px] text-stone-500 font-bold uppercase tracking-widest">{doc.subtitle}</p>
                    </div>
                  </div>
                  <button className="text-[9px] font-black uppercase text-blue-600 px-4 py-2 rounded-full bg-blue-50 border border-blue-100">Decrypt</button>
               </div>
             ))}
          </div>
        )}

        {activeTab === 'keys' && (
          <div className="space-y-6">
            <div className="p-8 bg-red-500/5 rounded-[2.5rem] flex flex-col items-center text-center gap-4 border border-red-500/10">
               <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 shadow-xl border border-red-500/20">
                  <Icons.Key />
               </div>
               <div>
                  <h4 className="text-sm font-black text-red-900">Recovery Seed</h4>
                  <p className="text-[10px] text-stone-500 font-medium mt-1">Required for emergency Enclave restoration.</p>
               </div>
               <button className="w-full py-4 bg-red-600 rounded-2xl text-[10px] font-black uppercase text-white tracking-widest shadow-lg active:scale-95 transition-all border border-white/10">Manifest Seed</button>
            </div>

            <div className="glass-panel p-6 rounded-[2.5rem] space-y-4 border border-black/5">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-600 border border-red-500/10"><Icons.Shield /></div>
                  <span className="text-[10px] font-black text-black uppercase tracking-widest">Self-Destruct Sequence</span>
               </div>
               <p className="text-[10px] text-stone-500 leading-relaxed font-medium">Instantly wipe all virtual keys and lock access. Irreversible.</p>
               <button className="text-[9px] font-black uppercase text-red-600 hover:underline">Arm Protocol 99</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecureVault;