
import React, { useState, useRef, useEffect } from 'react';
import { getAICoachResponse } from '../services/geminiService';
import { Message } from '../types';

const AICoach: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Eu sou o FitConectGymr Coach. Como posso te ajudar hoje? Precisa de um treino novo, dicas de dieta ou motivação?' }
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
    if (!input.trim() || isTyping) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getAICoachResponse(userMsg, history);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsTyping(false);
  };

  return (
    <div className="h-[calc(100vh-10rem)] md:h-[calc(100vh-140px)] flex flex-col glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      <div className="bg-[#bef264]/10 p-4 border-b border-[#bef264]/20 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#bef264] flex items-center justify-center text-black">
          <i className="fas fa-robot text-xl"></i>
        </div>
        <div>
          <h2 className="font-bold text-sm">FitConectGymr Coach</h2>
          <p className="text-[10px] text-[#bef264] uppercase font-bold tracking-widest">Personal AI Ativo</p>
        </div>
        <div className="ml-auto flex gap-2">
            <span className="px-2 py-1 rounded bg-[#bef264]/20 text-[#bef264] text-[10px] font-bold">GPT-4.0 Equivalent</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
              m.role === 'user' 
                ? 'bg-[#bef264] text-black font-medium rounded-tr-none' 
                : 'bg-white/5 text-gray-200 border border-white/10 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/5 p-3 rounded-2xl border border-white/10 flex gap-1">
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black/40 border-t border-white/5">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pergunte sobre treinos, dieta, suplementos..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#bef264] transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={isTyping}
            className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all ${
              isTyping ? 'bg-gray-700' : 'bg-[#bef264] text-black hover:scale-105 shadow-lg shadow-[#bef264]/20'
            }`}
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AICoach;
