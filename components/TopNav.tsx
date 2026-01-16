
import React from 'react';
import { User, AppView } from '../types';

interface TopNavProps {
  user: User;
  activeView: AppView;
}

const TopNav: React.FC<TopNavProps> = ({ user, activeView }) => {
  const getViewTitle = () => {
    switch (activeView) {
      case 'feed': return 'Feed de Notícias';
      case 'coach': return 'Treinador Virtual AI';
      case 'explore': return 'Explorar Academias';
      case 'profile': return 'Seu Perfil';
      case 'premium': return 'FitConectGymr PRO';
      default: return 'FitConectGymr';
    }
  };

  return (
    <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 glass sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="bg-[#bef264] text-black w-10 h-10 rounded-xl flex items-center justify-center font-black italic text-xl shadow-lg shadow-[#bef264]/20">
          FG
        </div>
        <h1 className="text-xl font-extrabold tracking-tighter text-white hidden sm:block uppercase">
          FitConect<span className="neon-text">Gymr</span>
        </h1>
        <div className="h-4 w-[1px] bg-white/20 mx-2 hidden sm:block"></div>
        <span className="text-sm text-gray-400 font-medium">{getViewTitle()}</span>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <i className="far fa-bell text-xl"></i>
          <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
        </button>
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold leading-none">{user.name}</p>
            <p className="text-xs text-[#bef264]">PRO Member</p>
          </div>
          <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full ring-2 ring-[#bef264]/30 group-hover:ring-[#bef264] transition-all" />
        </div>
      </div>
    </header>
  );
};

export default TopNav;
