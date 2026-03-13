import React from 'react';
import { Icons } from '../constants';
import { BillType } from '../types';

interface UtilitiesHubProps {
  onBack: () => void;
  onSelectBill: (type: BillType) => void;
}

const UtilitiesHub: React.FC<UtilitiesHubProps> = ({ onBack, onSelectBill }) => {
  const billOptions: { type: BillType; label: string; icon: any; desc: string }[] = [
    { type: 'electricity', label: 'Electricity', icon: Icons.Lightning, desc: 'Pay MSEB, Adani, Tata Power' },
    { type: 'water', label: 'Water Bill', icon: Icons.Water, desc: 'Municipality water payments' },
    { type: 'recharge', label: 'Mobile Recharge', icon: Icons.Phone, desc: 'Jio, Airtel, Vi, BSNL' },
    { type: 'tv', label: 'TV Recharge', icon: Icons.TV, desc: 'DTH, Tata Play, Dish TV' },
    { type: 'train', label: 'Train Tickets', icon: Icons.Train, desc: 'IRCTC rail bookings' },
    { type: 'bus', label: 'Bus Tickets', icon: Icons.Bus, desc: 'Intercity travel & bookings' },
    { type: 'gas', label: 'LPG Gas', icon: Icons.Gas, desc: 'Bharat Gas, HP, Indane' },
    { type: 'insurance', label: 'Insurance', icon: Icons.Shield, desc: 'Health & Life Premiums' },
  ];

  return (
    <div className="space-y-6 pt-4 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors border border-slate-700">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-slate-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-extrabold" style={{ color: 'var(--text-main)' }}>Bill Payments</h2>
      </header>

      <div className="space-y-3 pb-8">
        {billOptions.map((bill, i) => (
          <button 
            key={i} 
            onClick={() => onSelectBill(bill.type)}
            className="w-full glass-panel p-5 rounded-3xl flex items-center justify-between group hover:bg-stone-800 transition-all border-l-4 border-l-transparent hover:border-l-primary-dynamic"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-primary-dynamic shadow-inner border border-white/5">
                <bill.icon />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm" style={{ color: 'var(--text-main)' }}>{bill.label}</h4>
                <p className="text-[10px] text-stone-500 mt-0.5">{bill.desc}</p>
              </div>
            </div>
            <div className="text-stone-600 group-hover:text-primary-dynamic transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      <div className="p-6 bg-gradient-to-br from-primary-dynamic/20 to-stone-900/20 border border-primary-dynamic/20 rounded-3xl">
        <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-main)' }}>Auto-Pay Active</h4>
        <p className="text-xs text-stone-400 leading-relaxed">Save your bill details once and let Zipay handle monthly renewals automatically with zero fees.</p>
      </div>
    </div>
  );
};

export default UtilitiesHub;