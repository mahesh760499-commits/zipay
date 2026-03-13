import React, { useState, useRef } from 'react';
import { UserProfile, AppState, ThemeType, LanguageType } from '../types';
import { generateProfileAvatar } from '../services/geminiService';
import { Icons } from '../constants';

interface ProfileAccountProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onBack: () => void;
  onLogout: () => void;
  t: (key: string) => string;
}

const ProfileAccount: React.FC<ProfileAccountProps> = ({ user, setUser, onBack, onLogout, t }) => {
  const [isUpdatingAvatar, setIsUpdatingAvatar] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [newName, setNewName] = useState(user.name);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const languages: { id: LanguageType; label: string }[] = [
    { id: 'en', label: 'English' },
    { id: 'hi', label: 'हिन्दी' },
    { id: 'es', label: 'Español' },
    { id: 'fr', label: 'Français' },
  ];

  const themes: { id: ThemeType; color: string; label: string; gradient?: string }[] = [
    { id: 'cloud', color: '#ef4444', label: 'Red & Blue', gradient: 'linear-gradient(135deg, #ef4444, #3b82f6)' },
    { id: 'emerald', color: '#10b981', label: 'Emerald' },
    { id: 'sapphire', color: '#3b82f6', label: 'Sapphire' },
    { id: 'amber', color: '#f59e0b', label: 'Amber' },
    { id: 'spectrum', color: '#3b82f6', label: 'Spectrum', gradient: 'linear-gradient(135deg, #3b82f6, #10b981, #fbbf24)' },
    { id: 'ruby', color: '#ef4444', label: 'Ruby' },
    { id: 'amethyst', color: '#a855f7', label: 'Amethyst' },
  ];

  const handleGalleryClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, profilePictureUrl: reader.result as string });
        setIsUpdatingAvatar(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    const url = await generateProfileAvatar();
    if (url) {
      setUser({ ...user, profilePictureUrl: url });
      setIsUpdatingAvatar(false);
    } else {
      alert("Neural sync failed. Try again.");
    }
    setIsGenerating(false);
  };

  const saveName = () => {
    if (newName.trim()) {
      setUser({ ...user, name: newName });
    }
    setIsEditingName(false);
  };

  return (
    <div className="space-y-6 pt-4 pb-12 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-slate-100/10 dark:bg-stone-900 rounded-xl hover:bg-slate-200/20 dark:hover:bg-stone-800 transition-colors border border-black/5">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-red-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>Master Identity</h2>
          <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600">Neural Link Status: Verified</p>
        </div>
      </header>

      {/* Profile Identity Hub */}
      <div className="glass-panel p-8 rounded-[3rem] relative overflow-hidden shadow-2xl" style={{ borderColor: 'var(--border)' }}>
        <div className="flex flex-col items-center gap-6 text-center">
            <div 
              className="group relative cursor-pointer"
              onClick={() => setIsUpdatingAvatar(true)}
            >
              <div className="w-32 h-32 rounded-full p-1.5 shadow-2xl relative bg-gradient-to-br from-red-500 to-blue-500 animate-pulse">
                <div className="w-full h-full rounded-full bg-white dark:bg-slate-950 flex items-center justify-center text-4xl font-black border-4 border-transparent overflow-hidden" style={{ color: 'var(--primary)' }}>
                    {user.profilePictureUrl ? (
                      <img src={user.profilePictureUrl} className="w-full h-full object-cover" alt="Profile" />
                    ) : (
                      user.name.split(' ').map(n => n[0]).join('')
                    )}
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="bg-black/60 text-white text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm">Modify</div>
              </div>
            </div>
            
            <div className="w-full flex flex-col items-center">
                {isEditingName ? (
                  <div className="flex items-center gap-2 w-full max-w-[200px]">
                    <input 
                      autoFocus
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      onBlur={saveName}
                      onKeyPress={(e) => e.key === 'Enter' && saveName()}
                      className="w-full bg-transparent border-b-2 border-emerald-500 text-center text-2xl font-black outline-none py-1"
                      style={{ color: 'var(--text-main)' }}
                    />
                  </div>
                ) : (
                  <h3 
                    onClick={() => setIsEditingName(true)}
                    className="text-2xl font-black cursor-pointer hover:text-emerald-500 transition-colors" 
                    style={{ color: 'var(--text-main)' }}
                  >
                    {user.name}
                  </h3>
                )}
                
                <div className="flex items-center justify-center gap-2 mt-2">
                   <div className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[8px] font-black text-emerald-500 uppercase">ZIPAY ID</div>
                   <p className="text-slate-400 dark:text-slate-500 font-mono text-sm font-bold tracking-tighter">{user.upiId}</p>
                </div>
            </div>
        </div>
      </div>

      {/* Avatar Selection Modal Overlay */}
      {isUpdatingAvatar && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsUpdatingAvatar(false)}></div>
           <div className="relative w-full max-w-sm glass-panel p-8 rounded-[3rem] border-primary-dynamic space-y-8 animate-in zoom-in-95 duration-300">
              <div className="text-center space-y-2">
                 <h3 className="text-xl font-black text-white uppercase tracking-tighter">Identity Reconstruction</h3>
                 <p className="text-[10px] text-stone-500 font-black uppercase tracking-widest">Choose your visual manifest</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                 <button 
                   onClick={handleGalleryClick}
                   className="flex items-center gap-5 p-5 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all text-left group"
                 >
                    <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                       </svg>
                    </div>
                    <div>
                       <h4 className="text-sm font-black text-white">Neural Gallery</h4>
                       <p className="text-[9px] text-stone-500 uppercase font-bold tracking-widest">Local Asset Upload</p>
                    </div>
                 </button>

                 <button 
                   onClick={handleGenerateAI}
                   disabled={isGenerating}
                   className="flex items-center gap-5 p-5 bg-red-600/10 border border-red-600/20 rounded-3xl hover:bg-red-600/20 transition-all text-left group disabled:opacity-50"
                 >
                    <div className="w-12 h-12 bg-red-600/20 rounded-2xl flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                       {isGenerating ? (
                         <div className="w-6 h-6 border-3 border-red-500/30 border-t-red-500 rounded-full animate-spin"></div>
                       ) : (
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.456-2.454L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                         </svg>
                       )}
                    </div>
                    <div>
                       <h4 className="text-sm font-black text-white">AI Synthesis</h4>
                       <p className="text-[9px] text-stone-500 uppercase font-bold tracking-widest">Generative Cyber-Identity</p>
                    </div>
                 </button>
              </div>

              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*" 
              />
              
              <button 
                onClick={() => setIsUpdatingAvatar(false)}
                className="w-full text-[10px] font-black uppercase text-stone-500 hover:text-white transition-colors"
              >
                Cancel Override
              </button>
           </div>
        </div>
      )}

      {/* Visual Identity / Theme Picker */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-widest px-1 text-red-600">Visual Core</h3>
        <div className="glass-panel p-6 rounded-[2.5rem] border-primary-dynamic shadow-lg" style={{ borderColor: 'var(--border)' }}>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-4 uppercase tracking-wider">Protocol Theme</p>
            <div className="grid grid-cols-3 gap-4">
                {themes.map((theme) => (
                    <button 
                        key={theme.id}
                        onClick={() => setUser({ ...user, themePreference: theme.id })}
                        className={`group flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${user.themePreference === theme.id ? 'bg-red-500/10 ring-2 ring-red-500' : 'hover:bg-red-500/5'}`}
                    >
                        <div 
                          className="w-8 h-8 rounded-full shadow-lg border border-slate-200" 
                          style={theme.gradient ? { background: theme.gradient } : { backgroundColor: theme.color }}
                        ></div>
                        <span className="text-[9px] font-black uppercase tracking-tighter opacity-60 group-hover:opacity-100" style={{ color: 'var(--text-main)' }}>{theme.label}</span>
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* Language Selection */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-widest px-1 text-blue-600">Linguistic Core</h3>
        <div className="glass-panel p-6 rounded-[2.5rem] border-primary-dynamic shadow-lg" style={{ borderColor: 'var(--border)' }}>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 mb-4 uppercase tracking-wider">Language Protocol</p>
            <div className="grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                    <button 
                        key={lang.id}
                        onClick={() => setUser({ ...user, languagePreference: lang.id })}
                        className={`group flex items-center justify-center gap-3 p-4 rounded-2xl transition-all ${user.languagePreference === lang.id ? 'bg-blue-500/10 ring-2 ring-blue-500' : 'hover:bg-blue-500/5'}`}
                    >
                        <span className={`text-xs font-black uppercase tracking-widest ${user.languagePreference === lang.id ? 'text-blue-600' : 'text-slate-400'}`}>{lang.label}</span>
                    </button>
                ))}
            </div>
        </div>
      </div>

      <button 
        onClick={onLogout}
        className="w-full mt-8 py-5 rounded-3xl font-black text-sm uppercase tracking-[0.2em] border shadow-md transition-all active:scale-95 flex items-center justify-center gap-3 text-red-600 border-red-100"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
        </svg>
        Wipe Enclave Data
      </button>

      <p className="text-center text-[8px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.5em] mt-8">
        Zipay Secure Identity Engine v3.2.1
      </p>
    </div>
  );
};

export default ProfileAccount;