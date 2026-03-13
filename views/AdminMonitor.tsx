
import React from 'react';
import { Transaction } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface AdminMonitorProps {
  transactions: Transaction[];
  onBack: () => void;
}

const AdminMonitor: React.FC<AdminMonitorProps> = ({ transactions, onBack }) => {
  const chartData = [
    { name: '10am', attempts: 45, risk: 2 },
    { name: '11am', attempts: 78, risk: 5 },
    { name: '12pm', attempts: 92, risk: 12 },
    { name: '01pm', attempts: 64, risk: 8 },
    { name: '02pm', attempts: 110, risk: 15 },
    { name: '03pm', attempts: 85, risk: 3 },
  ];

  const serverHealth = [
    { label: 'Uptime', value: '99.99%', status: 'green' },
    { label: 'CPU Load', value: '14%', status: 'green' },
    { label: 'Latency', value: '28ms', status: 'green' },
    { label: 'Threats', value: '0 Active', status: 'emerald' },
  ];

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in fade-in duration-700">
      <header className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 bg-slate-800 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-xl font-extrabold">Live Security Monitor</h2>
      </header>

      {/* Server Health */}
      <div className="grid grid-cols-2 gap-4">
        {serverHealth.map((stat, i) => (
          <div key={i} className="glass-panel p-4 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xl font-black">{stat.value}</span>
              <div className={`w-2 h-2 rounded-full animate-pulse bg-${stat.status}-500 shadow-lg shadow-${stat.status}-500/50`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Traffic Analysis */}
      <div className="glass-panel p-5 rounded-[2rem] h-64 relative">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Risk Level Distribution</h4>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} stroke="#64748b" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', fontSize: '10px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="risk" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRisk)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Risk Logs */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold text-slate-400 px-2">High Risk Interceptions</h4>
        <div className="space-y-3">
          {[
            { id: 'BLK8293', user: 'Unknown IP', location: 'Lagos, NG', type: 'Brute Force PIN', level: 'High' },
            { id: 'BLK8294', user: 'Rahul.S', location: 'Mumbai, IN', type: 'Velocity Limit', level: 'Medium' },
            { id: 'BLK8295', user: 'Proxy_User', location: 'VPN Detection', type: 'Account Takeover', level: 'Critical' },
          ].map((log, i) => (
            <div key={i} className="glass-panel p-4 rounded-2xl flex items-center justify-between border-l-4 border-rose-500">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold">{log.type}</span>
                  <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded ${log.level === 'Critical' ? 'bg-rose-600' : 'bg-orange-600'}`}>{log.level}</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">{log.user} • {log.location}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-slate-400">{log.id}</span>
                <p className="text-[10px] text-emerald-500 font-bold uppercase mt-1">Blocked</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-blue-600 rounded-3xl text-center">
        <h3 className="font-black text-lg">Weekly Security Audit</h3>
        <p className="text-sm text-blue-100 mt-1">Next scheduled deep scan in 14 hours.</p>
        <button className="mt-4 bg-white text-blue-600 px-6 py-2 rounded-xl text-xs font-bold uppercase">Run Manual Scan</button>
      </div>
    </div>
  );
};

export default AdminMonitor;
