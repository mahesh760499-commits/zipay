
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, UserProfile, Transaction, BillType, ThemeType } from './types';
import { Icons, MOCK_TRANSACTIONS } from './constants';
import { translations } from './translations';
import Onboarding from './views/Onboarding';
import Dashboard from './views/Dashboard';
import SendMoney from './views/SendMoney';
import ReceiveMoney from './views/ReceiveMoney';
import SecurityCenter from './views/SecurityCenter';
import AdminMonitor from './views/AdminMonitor';
import UtilitiesHub from './views/UtilitiesHub';
import BillPay from './views/BillPay';
import CurrencyConverter from './views/CurrencyConverter';
import OfflinePay from './views/OfflinePay';
import SupportCare from './views/SupportCare';
import SystemControl from './views/SystemControl';
import ProfileAccount from './views/ProfileAccount';
import RewardsHub from './views/RewardsHub';
import EnclaveVisualizer from './views/EnclaveVisualizer';
import TransactionHistory from './views/TransactionHistory';
import SecureVault from './views/SecureVault';
import MarketAnalytics from './views/MarketAnalytics';
import BuyGold from './views/BuyGold';

interface GlobalNotification {
  id: string;
  sender: string;
  amount: number;
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.ONBOARDING);
  const [selectedBill, setSelectedBill] = useState<BillType | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [notification, setNotification] = useState<GlobalNotification | null>(null);
  
  const [user, setUser] = useState<UserProfile>({
    name: 'Aryan Singh',
    phone: '+91 9876543210',
    email: 'aryan.singh@zipay.secure',
    balance: 24500.75,
    rewardPoints: 1250,
    cashbackBalance: 45.50,
    upiId: '@aryan',
    enclaveId: 'ZIP-4920-X',
    isAccountFrozen: false,
    childMode: false,
    offlineTokensRemaining: 3,
    kycStatus: 'verified',
    themePreference: 'cloud',
    languagePreference: 'en',
    goldBalance: 0.5,
    vaultBalance: 5000,
    securityLevel: 'enhanced',
    linkedBanks: [
      { id: 'B1', bankName: 'HDFC Bank', accNumber: 'XXXX 4590', isPrimary: true },
      { id: 'B2', bankName: 'ICICI Bank', accNumber: 'XXXX 1288', isPrimary: false }
    ],
    activeCoupons: [
      { id: 'C1', code: 'SECURE50', description: '50% off on first Utility Bill', expiry: '2024-12-30', type: 'discount', value: 50 },
      { id: 'C2', code: 'CASHBACK10', description: '₹10 Fixed cashback on any UPI pay', expiry: '2024-12-25', type: 'cashback', value: 10 }
    ],
    limits: { daily: 100000, transaction: 50000 }
  });
  
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  const t = useCallback((key: string) => {
    return translations[user.languagePreference][key] || key;
  }, [user.languagePreference]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', user.themePreference);
  }, [user.themePreference]);

  const addTransaction = useCallback((txn: Transaction) => {
    const potentialCashback = txn.amount > 500 ? Math.floor(Math.random() * 50) + 5 : 0;
    const finalTxn = { ...txn, cashbackEarned: potentialCashback };
    setTransactions(prev => [finalTxn, ...prev]);
    
    if (txn.type === 'send' || txn.type === 'bill' || txn.type === 'offline') {
      setUser(prev => ({ 
        ...prev, 
        balance: prev.balance - txn.amount,
        cashbackBalance: prev.cashbackBalance + potentialCashback,
        rewardPoints: prev.rewardPoints + Math.floor(txn.amount / 10),
        offlineTokensRemaining: txn.type === 'offline' ? prev.offlineTokensRemaining - 1 : prev.offlineTokensRemaining
      }));
    } else if (txn.type === 'receive') {
      setUser(prev => ({ ...prev, balance: prev.balance + txn.amount }));
      setNotification({ id: txn.id, sender: txn.senderName, amount: txn.amount });
      setTimeout(() => setNotification(null), 5000);
    }
  }, []);

  const handleBillSelect = (type: BillType) => {
    setSelectedBill(type);
    setAppState(AppState.BILL_PAY);
  };

  const handleAIAction = (action: any) => {
    if (action.action === 'send' && action.amount) {
      setAppState(AppState.SEND_MONEY);
      // In a real app, we'd pre-fill the send form
    } else if (action.action === 'bill' && action.target) {
      handleBillSelect(action.target as BillType);
    }
  };

  const renderContent = () => {
    if (!isOnline && ![AppState.DASHBOARD, AppState.OFFLINE_PAY, AppState.ONBOARDING, AppState.SYSTEM_CONTROL, AppState.PROFILE, AppState.TRANSACTION_HISTORY, AppState.SECURE_VAULT].includes(appState)) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 space-y-6">
          <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-600 border border-amber-500/20">
            <Icons.WifiOff />
          </div>
          <h2 className="text-2xl font-black text-black">Protocol Offline</h2>
          <p className="text-sm text-stone-500 font-black">This feature requires a neural satellite link. Please use the Emergency Offline Vault for local payments.</p>
          <button 
            onClick={() => setAppState(AppState.OFFLINE_PAY)}
            className="w-full premium-gradient py-4 rounded-2xl font-black text-white shadow-xl shadow-emerald-500/20"
          >
            Access Offline Vault
          </button>
          <button onClick={() => setAppState(AppState.DASHBOARD)} className="text-stone-400 font-black text-[10px] uppercase tracking-widest">Back to Dashboard</button>
        </div>
      );
    }

    switch (appState) {
      case AppState.ONBOARDING:
        return <Onboarding user={user} onComplete={() => setAppState(AppState.DASHBOARD)} t={t} />;
      case AppState.DASHBOARD:
        return <Dashboard user={user} transactions={transactions} onNavigate={setAppState} isOnline={isOnline} onAIAction={handleAIAction} t={t} />;
      case AppState.SEND_MONEY:
        return <SendMoney user={user} onSuccess={addTransaction} onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.RECEIVE_MONEY:
        return <ReceiveMoney user={user} onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.SECURITY_CENTER:
        return <SecurityCenter user={user} setUser={setUser} onNavigate={setAppState} onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.REWARDS:
        return <RewardsHub user={user} setUser={setUser} onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.UTILITIES:
        return <UtilitiesHub onBack={() => setAppState(AppState.DASHBOARD)} onSelectBill={handleBillSelect} />;
      case AppState.BILL_PAY:
        return <BillPay type={selectedBill || 'electricity'} onBack={() => setAppState(AppState.UTILITIES)} onSuccess={addTransaction} />;
      case AppState.CURRENCY_CONVERTER:
        return <CurrencyConverter onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.OFFLINE_PAY:
        return <OfflinePay user={user} onBack={() => setAppState(AppState.DASHBOARD)} onSuccess={addTransaction} />;
      case AppState.SUPPORT:
        return <SupportCare onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.SYSTEM_CONTROL:
        return <SystemControl user={user} setUser={setUser} onBack={() => setAppState(AppState.DASHBOARD)} onNavigate={setAppState} simulateReceive={addTransaction} />;
      case AppState.PROFILE:
        return <ProfileAccount user={user} setUser={setUser} onBack={() => setAppState(AppState.DASHBOARD)} onLogout={() => setAppState(AppState.ONBOARDING)} t={t} />;
      case AppState.ENCLAVE_VISUALIZER:
        return <EnclaveVisualizer user={user} setUser={setUser} onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.ADMIN_MONITOR:
        return <AdminMonitor transactions={transactions} onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.TRANSACTION_HISTORY:
        return <TransactionHistory transactions={transactions} onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.SECURE_VAULT:
        return <SecureVault user={user} setUser={setUser} onBack={() => setAppState(AppState.DASHBOARD)} onSuccess={addTransaction} />;
      case AppState.MARKET_ANALYTICS:
        return <MarketAnalytics onBack={() => setAppState(AppState.DASHBOARD)} user={user} transactions={transactions} />;
      case AppState.BUY_GOLD:
        return <BuyGold user={user} setUser={setUser} onBack={() => setAppState(AppState.DASHBOARD)} onSuccess={addTransaction} />;
      default:
        return <Dashboard user={user} transactions={transactions} onNavigate={setAppState} isOnline={isOnline} onAIAction={handleAIAction} />;
    }
  };

  const currentThemeColor = 'var(--primary)';

  return (
    <div className="min-h-screen max-w-md mx-auto relative overflow-hidden flex flex-col transition-colors duration-500 shadow-2xl" style={{ backgroundColor: 'var(--deep-bg)', color: 'var(--text-main)' }}>
      {notification && (
        <div className="fixed top-4 left-4 right-4 z-[200] animate-in slide-in-from-top-12 duration-500 pointer-events-none">
          <div className="max-w-md mx-auto glass-panel p-5 rounded-[2rem] border-emerald-500/30 bg-white/90 dark:bg-stone-900/90 shadow-2xl flex items-center justify-between pointer-events-auto ring-1 ring-emerald-500/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white border border-white/20 shadow-lg shadow-emerald-500/20">
                <Icons.Receive />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest leading-none">Payment Received</span>
                <span className="text-sm font-black text-black dark:text-white mt-1">From {notification.sender}</span>
                <span className="text-[9px] font-black text-stone-500 mt-0.5">#{notification.id}</span>
              </div>
            </div>
            <div className="text-right flex flex-col items-end">
              <span className="text-xl font-black text-emerald-600 tracking-tight">+₹{notification.amount}</span>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[8px] font-black uppercase text-emerald-500/70">Secure</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {!isOnline && (
        <div className="bg-amber-500 text-white text-[9px] font-black uppercase tracking-[0.3em] text-center py-1 z-[100] animate-pulse">
          Device Disconnected • Emergency Mode Active
        </div>
      )}

      {appState !== AppState.ONBOARDING && (
        <div className="flex justify-between items-center px-6 py-4 z-50 bg-white/5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div onClick={() => setAppState(AppState.SYSTEM_CONTROL)} className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center font-black text-white shadow-lg cursor-pointer transition-transform active:scale-90">
              Z
            </div>
            <span className="font-extrabold text-xl tracking-tight aura-glow text-black" style={{ color: user.themePreference === 'cloud' ? '#000' : currentThemeColor }}>ZIPAY</span>
          </div>
          <div className="flex items-center gap-3">
            {user.childMode && <div className="px-2 py-0.5 bg-amber-400 text-stone-950 text-[8px] font-black rounded-full uppercase tracking-widest shadow-lg animate-pulse">Child Mode</div>}
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></div>
            <div onClick={() => setAppState(AppState.PROFILE)} className="w-10 h-10 rounded-full border-2 p-0.5 cursor-pointer hover:opacity-80 transition-all overflow-hidden border-transparent">
              <div className="w-full h-full rounded-full bg-slate-200 dark:bg-stone-800 flex items-center justify-center text-[10px] font-black text-black">
                {user.profilePictureUrl ? <img src={user.profilePictureUrl} className="w-full h-full object-cover" alt="Profile" /> : user.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 px-4 pb-24 overflow-y-auto no-scrollbar">
        {renderContent()}
      </main>

      {appState !== AppState.ONBOARDING && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-panel border-t px-6 py-4 flex justify-between items-center z-50 rounded-t-[2.5rem] shadow-2xl transition-all">
          <button onClick={() => setAppState(AppState.DASHBOARD)} className={`flex flex-col items-center gap-1 transition-all ${appState === AppState.DASHBOARD ? 'scale-110 opacity-100' : 'opacity-40'}`} style={{ color: appState === AppState.DASHBOARD ? (user.themePreference === 'cloud' ? '#000' : currentThemeColor) : 'var(--text-dim)' }}>
            <Icons.Chart />
            <span className="text-[10px] font-black">Home</span>
          </button>
          <button onClick={() => setAppState(AppState.TRANSACTION_HISTORY)} className={`flex flex-col items-center gap-1 transition-all ${appState === AppState.TRANSACTION_HISTORY ? 'scale-110 opacity-100' : 'opacity-40'}`} style={{ color: appState === AppState.TRANSACTION_HISTORY ? (user.themePreference === 'cloud' ? '#000' : currentThemeColor) : 'var(--text-dim)' }}>
             <Icons.History />
            <span className="text-[10px] font-black">History</span>
          </button>
          <button onClick={() => setAppState(AppState.SEND_MONEY)} className="relative -top-8 premium-gradient w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-transparent transition-transform active:scale-90" style={{ backgroundColor: currentThemeColor }}>
            <Icons.Send />
          </button>
          <button onClick={() => setAppState(AppState.MARKET_ANALYTICS)} className={`flex flex-col items-center gap-1 transition-all ${appState === AppState.MARKET_ANALYTICS ? 'scale-110 opacity-100' : 'opacity-40'}`} style={{ color: appState === AppState.MARKET_ANALYTICS ? (user.themePreference === 'cloud' ? '#000' : currentThemeColor) : 'var(--text-dim)' }}>
            <Icons.Currency />
            <span className="text-[10px] font-black">Markets</span>
          </button>
          <button onClick={() => setAppState(AppState.SECURITY_CENTER)} className={`flex flex-col items-center gap-1 transition-all ${appState === AppState.SECURITY_CENTER ? 'scale-110 opacity-100' : 'opacity-40'}`} style={{ color: appState === AppState.SECURITY_CENTER ? (user.themePreference === 'cloud' ? '#000' : currentThemeColor) : 'var(--text-dim)' }}>
            <Icons.Shield />
            <span className="text-[10px] font-black">Safe</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
