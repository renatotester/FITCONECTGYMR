
import React from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="space-y-8 pb-10">
      <div className="glass rounded-3xl overflow-hidden border border-white/10">
        <div className="h-48 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 relative">
          <img src="https://picsum.photos/id/175/1200/400" className="w-full h-full object-cover opacity-50" />
          <button className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-black/80 transition-all">
            <i className="fas fa-camera text-white"></i>
          </button>
        </div>
        
        <div className="px-8 pb-8 -mt-16 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
              <div className="relative">
                <img src={user.avatar} className="w-32 h-32 rounded-3xl border-4 border-[#0a0a0a] shadow-2xl object-cover ring-4 ring-[#bef264]/20" />
                <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-4 border-[#0a0a0a]"></div>
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <h1 className="text-3xl font-black italic">{user.name}</h1>
                  {user.isPro && <i className="fas fa-check-circle text-[#bef264] text-xl"></i>}
                </div>
                <p className="text-gray-400 font-medium">{user.username}</p>
              </div>
            </div>
            
            <div className="flex gap-3 justify-center">
              <button className="px-6 py-2 btn-primary rounded-xl text-sm shadow-xl shadow-[#bef264]/10">Editar Perfil</button>
              <button className="px-4 py-2 glass rounded-xl text-sm border border-white/10 hover:bg-white/5 transition-all">
                <i className="fas fa-share-alt"></i>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-8 justify-center md:justify-start">
            <div className="text-center md:text-left">
              <p className="text-xl font-black text-white">{user.followers.toLocaleString()}</p>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Seguidores</p>
            </div>
            <div className="text-center md:text-left border-l border-white/10 pl-8">
              <p className="text-xl font-black text-white">{user.following.toLocaleString()}</p>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Seguindo</p>
            </div>
            <div className="text-center md:text-left border-l border-white/10 pl-8">
              <p className="text-xl font-black text-white">42</p>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Posts</p>
            </div>
          </div>

          <div className="mt-6 p-4 glass rounded-2xl bg-white/5 border border-white/5 max-w-2xl">
            <p className="text-sm text-gray-300 leading-relaxed italic">"{user.bio}"</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center gap-4 border-b border-white/10 pb-2">
            <button className="px-4 py-2 text-[#bef264] border-b-2 border-[#bef264] font-black text-sm uppercase italic">Publicações</button>
            <button className="px-4 py-2 text-gray-500 hover:text-white font-black text-sm uppercase italic transition-colors">Próximos Treinos</button>
            <button className="px-4 py-2 text-gray-500 hover:text-white font-black text-sm uppercase italic transition-colors">Conquistas</button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="aspect-square glass rounded-2xl overflow-hidden group cursor-pointer border border-white/5">
                <img src={`https://picsum.photos/id/${10 + i}/600/600`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
            <div className="glass p-6 rounded-3xl border border-white/10">
                <h3 className="text-xs font-black uppercase text-gray-400 mb-4 tracking-widest">Atividade Semanal</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm">Meta de Treinos</span>
                        <span className="text-xs font-bold neon-text">4/5</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2">
                        <div className="bg-[#bef264] h-full rounded-full shadow-[0_0_10px_#bef264]" style={{ width: '80%' }}></div>
                    </div>
                    <div className="flex items-center justify-between pt-4">
                        <span className="text-sm">Streak Atual</span>
                        <div className="flex items-center gap-1">
                            <i className="fas fa-fire text-orange-500"></i>
                            <span className="font-bold text-white">12 Dias</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="glass p-6 rounded-3xl border border-[#bef264]/20 bg-[#bef264]/5">
                <h3 className="text-xs font-black uppercase text-[#bef264] mb-4 tracking-widest">Dica do Personal AI</h3>
                <p className="text-xs text-gray-300 leading-relaxed mb-4">"Notei que você focou muito em superior essa semana. Amanhã seria ideal um treino regenerativo ou focado em mobilidade."</p>
                <button className="text-[10px] font-bold underline hover:text-[#bef264] transition-colors">Abrir Coach AI</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
