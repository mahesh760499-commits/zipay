
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { generateNarrativePicture } from '../services/geminiService';

interface EnclaveVisualizerProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onBack: () => void;
}

const EnclaveVisualizer: React.FC<EnclaveVisualizerProps> = ({ user, setUser, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    const imageUrl = await generateNarrativePicture(user.balance, user.kycStatus);
    if (imageUrl) {
      setUser({ ...user, narrativeImageUrl: imageUrl });
    } else {
      setError("Neural link interrupted. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-4">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black text-emerald-50 tracking-tight">Enclave Narrative</h2>
          <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Visual Asset Generation</p>
        </div>
      </header>

      <div className="glass-panel p-6 rounded-[2.5rem] border-emerald-500/20 bg-stone-900/40 min-h-[400px] flex flex-col items-center justify-center gap-6 relative overflow-hidden">
        {user.narrativeImageUrl ? (
          <div className="w-full h-full animate-in zoom-in-95 duration-700">
             <img 
               src={user.narrativeImageUrl} 
               alt="Enclave Narrative" 
               className="w-full h-64 object-cover rounded-[2rem] border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.1)]"
             />
             <div className="mt-6 text-center space-y-2">
                <h3 className="text-lg font-black text-emerald-50">Visual Sync Complete</h3>
                <p className="text-xs text-stone-500 leading-relaxed font-medium">
                  This narrative picture is uniquely tied to your financial enclave status. It will update as your wealth and security protocols evolve.
                </p>
             </div>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center gap-8">
            <div className="relative">
                <div className="w-24 h-24 border-4 border-emerald-500/20 rounded-full"></div>
                <div className="absolute inset-0 w-24 h-24 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <div className="text-center space-y-2">
                <h3 className="text-xl font-black text-emerald-50 animate-pulse">Neural Rendering</h3>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-[0.2em]">Synthesizing Identity Assets...</p>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto bg-emerald-500/10 rounded-[2rem] flex items-center justify-center text-emerald-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
            </div>
            <div>
                <h3 className="text-lg font-black text-emerald-50">Generate Narrative</h3>
                <p className="text-xs text-stone-500 mt-2 max-w-[200px] mx-auto font-medium">
                  Create a unique AI visual representation of your digital wealth.
                </p>
            </div>
          </div>
        )}

        {error && <p className="text-red-500 text-[10px] font-black uppercase mt-4">{error}</p>}
      </div>

      {!loading && (
        <button 
          onClick={handleGenerate}
          className="w-full premium-gradient py-5 rounded-[2rem] font-black text-lg text-white shadow-xl shadow-emerald-500/20 active:scale-95 transition-all uppercase tracking-widest"
        >
          {user.narrativeImageUrl ? 'Regenerate Vision' : 'Neural Link Render'}
        </button>
      )}

      <div className="p-6 bg-emerald-950/20 border border-emerald-500/10 rounded-[2.5rem] flex items-start gap-4">
        <div className="text-emerald-500 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
        </div>
        <p className="text-[10px] text-emerald-500/80 font-bold uppercase tracking-widest leading-relaxed">
            Narrative pictures are generated in real-time. Each render consumes 500 Zipay points. Level 3 accounts get 1 free weekly render.
        </p>
      </div>
    </div>
  );
};

export default EnclaveVisualizer;
