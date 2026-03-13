import React, { useState, useEffect } from 'react';
import { Icons } from '../constants';
import { UserProfile } from '../types';

interface OnboardingProps {
  user: UserProfile;
  onComplete: () => void;
  t: (key: string) => string;
}

const Onboarding: React.FC<OnboardingProps> = ({ user, onComplete, t }) => {
  const [step, setStep] = useState<'intro' | 'phone' | 'otp' | 'bio' | 'kyc' | 'briefing'>('intro');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isTouching, setIsTouching] = useState(false);
  const [touchProgress, setTouchProgress] = useState(0);
  const [kycProgress, setKycProgress] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isTouching) {
      interval = setInterval(() => {
        setTouchProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep('phone');
            return 100;
          }
          return prev + 4;
        });
      }, 25);
    } else {
      setTouchProgress(0);
    }
    return () => clearInterval(interval);
  }, [isTouching]);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length === 10) {
      setPhoneError(false);
      setStep('otp');
    } else {
      setPhoneError(true);
    }
  };

  const handleOtpChange = (val: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = val.slice(-1);
    setOtp(newOtp);
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = () => {
    if (otp.every(v => v)) setStep('bio');
  };

  const handleBiometricAuth = () => {
    setStep('kyc');
  };

  const startKycScan = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 2;
      setKycProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => setStep('briefing'), 500);
      }
    }, 30);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] relative overflow-hidden select-none bg-white">
      
      {/* High Contrast Intro */}
      {step === 'intro' && (
        <div className="flex flex-col items-center justify-between h-full py-16 animate-in fade-in zoom-in-95 duration-1000 w-full px-6">
          <div className="flex-1 flex flex-col items-center justify-center gap-14 w-full">
            
            <div className="text-center space-y-3 mb-4 scale-110">
              <h1 className="text-6xl font-[900] tracking-tighter text-black leading-none">
                ZIPAY <span className="text-red-500">PRO</span>
              </h1>
              <div className="flex items-center justify-center gap-4">
                 <div className="h-[2px] w-6 bg-slate-100 rounded-full"></div>
                 <p className="text-[11px] font-[900] uppercase tracking-[0.5em] text-black/40">Secure Enclave</p>
                 <div className="h-[2px] w-6 bg-slate-100 rounded-full"></div>
              </div>
            </div>

            {/* Access ID Card */}
            <div className="glass-panel px-8 py-4 rounded-[2rem] shadow-xl animate-bounce-slow">
                <div className="relative flex items-center gap-5">
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-ping absolute opacity-75"></div>
                    <div className="w-3 h-3 rounded-full bg-blue-500 relative"></div>
                  </div>
                  <div className="text-left border-l-2 border-slate-100 pl-5">
                      <p className="text-[9px] font-[900] text-black/40 uppercase tracking-widest mb-0.5">Link Protocol</p>
                      <p className="text-lg font-[900] tracking-widest text-black">{user.enclaveId}</p>
                  </div>
                </div>
            </div>

            {/* The Ultimate "Z" Touch Interface */}
            <div 
              className="relative group cursor-pointer touch-none"
              onMouseDown={() => setIsTouching(true)}
              onMouseUp={() => setIsTouching(false)}
              onMouseLeave={() => setIsTouching(false)}
              onTouchStart={() => setIsTouching(true)}
              onTouchEnd={() => setIsTouching(false)}
            >
              <svg className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] transform -rotate-90">
                <circle cx="50%" cy="50%" r="105" stroke="#f1f5f9" strokeWidth="2" fill="transparent" />
                <circle 
                  cx="50%" cy="50%" r="105" 
                  stroke="url(#rb-gradient)" strokeWidth="12" fill="transparent" 
                  strokeDasharray="660" 
                  strokeDashoffset={660 - (660 * touchProgress / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-100 ease-linear"
                />
                <defs>
                  <linearGradient id="rb-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 bg-black rounded-[4rem] blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity duration-700"></div>
              
              <div className={`relative w-52 h-52 premium-gradient rounded-[4rem] flex flex-col items-center justify-center shadow-2xl transition-all duration-500 ${isTouching ? 'scale-90 brightness-110' : 'scale-100 rotate-1'}`}>
                <span className="text-[10rem] font-[900] text-white select-none leading-none transform -translate-y-2">Z</span>
              </div>

              <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 whitespace-nowrap text-center w-full">
                <p className={`text-sm font-[900] uppercase tracking-[0.4em] transition-all duration-300 ${isTouching ? 'text-red-600 scale-110' : 'text-black opacity-40'}`}>
                  {isTouching ? 'Initiating Link...' : 'Touch to Authenticate'}
                </p>
                <div className="flex justify-center gap-2 mt-3">
                   {[1,2,3,4].map(i => (
                     <div key={i} className={`h-2 rounded-full transition-all duration-500 ${isTouching ? 'bg-red-500 w-6' : 'bg-black/10 w-3'}`}></div>
                   ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full px-8 pb-4 text-center">
             <p className="text-[9px] font-[900] text-black/20 uppercase tracking-[0.6em]">
               Zipay Red-Blue Protocol v3.0.0
             </p>
          </div>
        </div>
      )}

      {/* Auth Steps */}
      {step !== 'intro' && (
        <div className="w-full max-w-[340px] space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700 px-6">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 premium-gradient rounded-3xl mx-auto flex items-center justify-center text-white font-[900] text-4xl shadow-xl rotate-3">Z</div>
            <div>
              <h1 className="text-4xl font-[900] tracking-tighter text-black">
                {step === 'phone' ? t('identity') : step === 'otp' ? t('safety') : step === 'bio' ? t('biometric') : step === 'kyc' ? t('verification') : t('welcome')}
              </h1>
              <p className="text-[11px] font-[900] uppercase tracking-widest text-blue-600 mt-1">
                {step === 'phone' ? t('secure_login') : step === 'otp' ? t('verification') : step === 'bio' ? t('neural_unlock') : step === 'kyc' ? t('kyc_compliance') : t('security_briefing')}
              </p>
            </div>
          </div>
          
          {step === 'phone' && (
            <form onSubmit={handlePhoneSubmit} className="space-y-8">
              <div className="space-y-3">
                <div className="relative group">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-black font-[900] text-lg pr-4">+91</span>
                  <input 
                    type="tel" 
                    autoFocus
                    value={phone}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setPhone(val);
                      if (val.length === 10) setPhoneError(false);
                    }}
                    placeholder="98765 43210"
                    className={`w-full bg-slate-50 border ${phoneError ? 'border-red-500 ring-4 ring-red-500/10' : 'border-slate-200 focus:ring-4 focus:ring-blue-500/10'} rounded-[1.8rem] py-6 pl-20 pr-6 text-2xl font-[900] transition-all outline-none text-black`}
                  />
                </div>
                {phoneError && (
                  <p className="text-[10px] font-[900] text-red-500 uppercase tracking-widest text-center animate-pulse">
                    Please enter a valid 10-digit number
                  </p>
                )}
              </div>
              <button 
                type="submit" 
                className="w-full bg-black py-6 rounded-[1.8rem] font-[900] text-xl active:scale-95 transition-all text-white uppercase tracking-widest shadow-xl"
              >
                {t('continue')}
              </button>
            </form>
          )}

          {step === 'otp' && (
            <div className="space-y-8 text-center">
              <div className="flex justify-between gap-3">
                {otp.map((digit, idx) => (
                  <input 
                    key={idx}
                    id={`otp-${idx}`}
                    type="number"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, idx)}
                    className="w-full h-20 bg-slate-50 border border-slate-200 rounded-2xl text-center text-3xl font-[900] outline-none text-black focus:ring-4 focus:ring-blue-500/10"
                  />
                ))}
              </div>
              <button 
                onClick={handleVerifyOtp}
                className="w-full bg-black py-6 rounded-[1.8rem] font-[900] text-xl active:scale-95 transition-all text-white uppercase tracking-widest shadow-xl"
              >
                {t('verify')}
              </button>
            </div>
          )}

          {step === 'bio' && (
            <div className="flex flex-col items-center space-y-12 py-4">
              <button onClick={handleBiometricAuth} className="group relative">
                <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[60px] animate-pulse"></div>
                <div className="relative w-44 h-44 rounded-full border-4 border-slate-100 flex items-center justify-center text-red-600 group-hover:scale-110 transition-all cursor-pointer bg-white shadow-2xl">
                  <Icons.Fingerprint />
                </div>
              </button>
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-[900] uppercase tracking-[0.3em] text-black/30">System Status</span>
                <p className="text-sm font-[900] text-black uppercase tracking-widest">Enclave Link Established</p>
              </div>
            </div>
          )}

          {step === 'kyc' && (
            <div className="space-y-8 text-center">
              <div className="p-8 border-2 border-dashed border-slate-200 rounded-[2rem] bg-slate-50 relative overflow-hidden">
                {kycProgress > 0 && (
                  <div 
                    className="absolute bottom-0 left-0 h-full bg-blue-500/10 transition-all duration-300"
                    style={{ width: `${kycProgress}%` }}
                  ></div>
                )}
                <div className="relative z-10 space-y-4">
                  <div className="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center text-blue-600 shadow-sm">
                    <Icons.Doc />
                  </div>
                  <p className="text-xs font-[900] text-black uppercase tracking-widest">
                    {kycProgress === 0 ? 'Identity Document Scan' : kycProgress < 100 ? 'Scanning Document...' : 'Scan Complete'}
                  </p>
                </div>
              </div>
              <button 
                onClick={startKycScan}
                disabled={kycProgress > 0}
                className="w-full bg-black py-6 rounded-[1.8rem] font-[900] text-xl active:scale-95 transition-all text-white uppercase tracking-widest shadow-xl disabled:opacity-50"
              >
                {kycProgress === 0 ? t('start_scan') : 'Processing...'}
              </button>
              <p className="text-[10px] font-[900] text-black/40 uppercase tracking-widest">
                AI-Powered Identity Verification
              </p>
            </div>
          )}

          {step === 'briefing' && (
            <div className="space-y-8">
              <div className="space-y-6">
                {[
                  { icon: <Icons.Shield />, title: 'Bank-Grade Security', desc: 'AES-256 encrypted neural enclave.' },
                  { icon: <Icons.Lock />, title: 'Fraud Prevention', desc: 'AI Sentinel monitors every transaction.' },
                  { icon: <Icons.Key />, title: 'Privacy First', desc: 'Your data never leaves your device.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-[900] text-black uppercase tracking-tight">{item.title}</h4>
                      <p className="text-[11px] font-medium text-black/60 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={onComplete}
                className="w-full premium-gradient py-6 rounded-[1.8rem] font-[900] text-xl active:scale-95 transition-all text-white uppercase tracking-widest shadow-xl shadow-blue-500/20"
              >
                {t('enter_dashboard')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Onboarding;