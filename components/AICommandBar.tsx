
import React, { useState, useRef } from 'react';
import { Icons } from '../constants';
import { processCommand, speakText } from '../services/geminiService';
import { UserProfile, AppState } from '../types';

interface AICommandBarProps {
  user: UserProfile;
  onNavigate: (state: AppState) => void;
  onAction: (action: any) => void;
}

const AICommandBar: React.FC<AICommandBarProps> = ({ user, onNavigate, onAction }) => {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    setIsProcessing(true);
    setResponse(null);

    try {
      const result = await processCommand(input, user);
      setResponse(result.message);
      
      // Speak the response
      const audioUrl = await speakText(result.message);
      if (audioUrl) {
        if (audioRef.current) {
          audioRef.current.src = audioUrl;
          audioRef.current.play();
        }
      }

      // Handle actions
      if (result.action === 'navigate' && result.target) {
        setTimeout(() => onNavigate(result.target as AppState), 2000);
      } else if (result.action === 'send' || result.action === 'bill') {
        onAction(result);
      }

      setInput('');
    } catch (error) {
      setResponse("System error in neural processing.");
    } finally {
      setIsProcessing(false);
      setTimeout(() => setResponse(null), 8000);
    }
  };

  return (
    <div className="relative z-50">
      <form onSubmit={handleSubmit} className="relative group">
        <div className={`absolute inset-0 bg-gradient-to-r from-red-500 to-blue-500 rounded-2xl blur-md opacity-20 group-hover:opacity-40 transition-opacity ${isProcessing ? 'animate-pulse opacity-60' : ''}`}></div>
        <div className="relative flex items-center bg-white/80 dark:bg-stone-900/80 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg overflow-hidden">
          <div className="pl-4 text-blue-600">
            {isProcessing ? (
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Icons.Search size={20} />
            )}
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Zipay Sentinel... (e.g. 'Send 500 to Mom')"
            className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-4 text-sm font-black text-black dark:text-white placeholder:text-stone-400"
            disabled={isProcessing}
          />
          <button 
            type="submit"
            disabled={isProcessing || !input.trim()}
            className="pr-4 text-red-600 disabled:opacity-30 transition-opacity"
          >
            <Icons.Send size={20} />
          </button>
        </div>
      </form>

      {response && (
        <div className="absolute top-full left-0 right-0 mt-3 animate-in slide-in-from-top-2 fade-in duration-300">
          <div className="glass-panel p-4 rounded-2xl border-blue-500/30 bg-blue-50/90 dark:bg-blue-900/20 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
                <Icons.Support size={16} />
              </div>
              <p className="text-xs font-black text-blue-900 dark:text-blue-100 leading-relaxed">
                {response}
              </p>
            </div>
          </div>
        </div>
      )}
      <audio ref={audioRef} className="hidden" />
    </div>
  );
};

export default AICommandBar;
