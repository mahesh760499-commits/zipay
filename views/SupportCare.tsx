import React, { useState, useRef, useEffect } from 'react';
import { Icons } from '../constants';
import { getSupportResponse } from '../services/geminiService';

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

interface SupportCareProps {
  onBack: () => void;
}

const SupportCare: React.FC<SupportCareProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      text: "Hello! I am Zipay Sentinel AI. How can I assist with your secure payments today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = await getSupportResponse(input, messages.map(m => ({ role: m.role, text: m.text })));
    
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'bot',
      text: response,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsTyping(false);
  };

  const quickPrompts = [
    "How does Offline Pay work?",
    "Is my account frozen?",
    "Check daily limits",
    "Report a problem"
  ];

  return (
    <div className="h-full flex flex-col pt-4 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-emerald-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-black text-emerald-50 tracking-tight">Support Care</h2>
          <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">AI Sentinel Active</p>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 px-1 pb-4 scroll-smooth">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none shadow-lg' 
                : 'glass-panel text-stone-200 rounded-tl-none border-emerald-500/10'
            }`}>
              {msg.text}
              <p className={`text-[8px] mt-2 font-bold uppercase tracking-widest ${msg.role === 'user' ? 'text-emerald-200/60' : 'text-stone-500'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="glass-panel p-4 rounded-3xl rounded-tl-none border-emerald-500/10">
                <div className="flex gap-1">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
             </div>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
          {quickPrompts.map((prompt, i) => (
            <button 
              key={i}
              onClick={() => { setInput(prompt); }}
              className="whitespace-nowrap px-4 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-full text-[10px] font-black uppercase text-emerald-400 hover:bg-emerald-500/10 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="relative mb-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Describe your issue..."
            className="w-full bg-stone-900 border border-stone-800 rounded-2xl py-5 pl-5 pr-16 text-sm font-bold focus:border-emerald-500 outline-none transition-all text-emerald-50"
          />
          <button 
            onClick={handleSend}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform"
          >
            <Icons.Send />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SupportCare;