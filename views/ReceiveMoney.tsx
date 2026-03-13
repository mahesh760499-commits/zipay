
import React from 'react';
import { UserProfile } from '../types';

interface ReceiveMoneyProps {
  user: UserProfile;
  onBack: () => void;
}

const ReceiveMoney: React.FC<ReceiveMoneyProps> = ({ user, onBack }) => {
  return (
    <div className="h-full flex flex-col pt-4 animate-in slide-in-from-left-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-slate-800 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-extrabold">Receive Money</h2>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <div className="text-center">
          <h3 className="text-2xl font-black">{user.name}</h3>
          <p className="text-blue-400 font-mono text-sm mt-1">{user.upiId}</p>
        </div>

        <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl shadow-blue-500/20 relative">
          <div className="w-64 h-64 bg-slate-100 rounded-3xl flex items-center justify-center overflow-hidden border-8 border-white">
            {/* Mock QR Code */}
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=aryan@zipay&pn=Aryan%20Singh&am=0&cu=INR" 
              alt="QR Code" 
              className="w-full h-full"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-blue-600 px-6 py-2 rounded-full shadow-lg">
            <span className="text-white text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Scan to Pay Securely</span>
          </div>
        </div>

        <div className="w-full flex gap-4 mt-8">
          <button className="flex-1 bg-slate-800 p-4 rounded-2xl flex flex-col items-center gap-1 group hover:bg-slate-700 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-blue-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
            </svg>
            <span className="text-[10px] font-bold uppercase text-slate-400">Share Link</span>
          </button>
          <button className="flex-1 bg-slate-800 p-4 rounded-2xl flex flex-col items-center gap-1 group hover:bg-slate-700 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-blue-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M7.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <span className="text-[10px] font-bold uppercase text-slate-400">Download QR</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiveMoney;
