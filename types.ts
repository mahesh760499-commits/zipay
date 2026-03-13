
export enum AppState {
  ONBOARDING = 'ONBOARDING',
  OTP_VERIFY = 'OTP_VERIFY',
  BIOMETRIC = 'BIOMETRIC',
  DASHBOARD = 'DASHBOARD',
  SEND_MONEY = 'SEND_MONEY',
  RECEIVE_MONEY = 'RECEIVE_MONEY',
  SECURITY_CENTER = 'SECURITY_CENTER',
  TRANSACTION_HISTORY = 'TRANSACTION_HISTORY',
  ADMIN_MONITOR = 'ADMIN_MONITOR',
  UTILITIES = 'UTILITIES',
  BILL_PAY = 'BILL_PAY',
  CURRENCY_CONVERTER = 'CURRENCY_CONVERTER',
  OFFLINE_PAY = 'OFFLINE_PAY',
  SUPPORT = 'SUPPORT',
  SYSTEM_CONTROL = 'SYSTEM_CONTROL',
  PROFILE = 'PROFILE',
  REWARDS = 'REWARDS',
  ENCLAVE_VISUALIZER = 'ENCLAVE_VISUALIZER',
  SECURE_VAULT = 'SECURE_VAULT',
  MARKET_ANALYTICS = 'MARKET_ANALYTICS',
  BUY_GOLD = 'BUY_GOLD'
}

export type ThemeType = 'emerald' | 'sapphire' | 'ruby' | 'amethyst' | 'amber' | 'cloud' | 'spectrum';

export type LanguageType = 'en' | 'hi' | 'es' | 'fr';

export type BillType = 'electricity' | 'water' | 'recharge' | 'gas' | 'insurance' | 'train' | 'bus' | 'tv';

export interface BankAccount {
  id: string;
  bankName: string;
  accNumber: string;
  isPrimary: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  expiry: string;
  type: 'cashback' | 'discount';
  value: number;
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'bill' | 'offline';
  senderName: string;
  receiverName: string;
  amount: number;
  timestamp: string;
  status: 'success' | 'failed' | 'pending';
  riskScore: number;
  category?: BillType;
  cashbackEarned?: number;
}

export interface VaultItem {
  id: string;
  type: 'card' | 'document' | 'ledger';
  title: string;
  subtitle: string;
  content: string;
  meta?: any;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  balance: number;
  rewardPoints: number;
  cashbackBalance: number;
  upiId: string;
  enclaveId: string;
  isAccountFrozen: boolean;
  childMode: boolean;
  offlineTokensRemaining: number;
  kycStatus: 'verified' | 'pending' | 'failed';
  linkedBanks: BankAccount[];
  activeCoupons: Coupon[];
  narrativeImageUrl?: string;
  profilePictureUrl?: string;
  themePreference: ThemeType;
  languagePreference: LanguageType;
  goldBalance: number;
  vaultBalance: number;
  securityLevel: 'standard' | 'enhanced' | 'maximum';
  limits: {
    daily: number;
    transaction: number;
  };
}

export interface FraudAnalysis {
  isSafe: boolean;
  score: number;
  reason: string;
  actionRequired: 'none' | 'otp' | 'freeze' | 'manual_review';
}
