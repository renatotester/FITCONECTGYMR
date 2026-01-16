
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const menuItems = [
    { id: 'feed' as AppView, icon: 'fa-house', label: 'Feed Social' },
    { id: 'explore' as AppView, icon: 'fa-dumbbell', label: 'Explorar' },
    { id: 'coach' as AppView, icon: 'fa-robot', label: 'Personal AI', isSpecial: true },
    { id: 'premium' as AppView, icon: 'fa-crown', label: 'Monetize / VIP' },
    { id: 'profile' as AppView, icon: 'fa-user', label: 'Meu Perfil' },
  ];

  return (
    <div className="flex flex-col h-full py-6 px-4">
      <div className="mb-10 px-2">
        <h1 className="text-2xl font-black italic text-white tracking-tighter">
          FITCONECT<span className="neon-text">GYMR</span>
        </h1>
        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Nível Brasil e Global</p>
      </div>

      <div className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeView === item.id 
                ? 'bg-[#bef264] text-black shadow-lg shadow-[#bef264]/20 font-bold' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} text-lg w-6`}></i>
            <span className="text-sm">{item.label}</span>
            {item.isSpecial && (
                <span className="ml-auto flex h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-auto">
        <div className="glass p-4 rounded-2xl mb-4 border border-[#bef264]/20">
          <p className="text-xs font-bold text-white mb-2">Seja Investidor</p>
          <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">Faça parte do futuro do fitness global. Projeto de alto ROI.</p>
          <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-bold transition-colors">
            Falar com a Equipe
          </button>
        </div>
        <p className="text-[10px] text-center text-gray-600">© 2024 FitConectGymr Inc.</p>
      </div>
    </div>
  );
};

export default Sidebar;
