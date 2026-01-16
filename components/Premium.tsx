
import React from 'react';

const Premium: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto py-6">
        <div className="inline-block px-4 py-1 rounded-full bg-[#bef264]/20 border border-[#bef264]/30 text-[#bef264] text-[10px] font-black uppercase tracking-widest mb-4">
          Upgrade Your Journey
        </div>
        <h2 className="text-4xl font-black uppercase italic italic text-white mb-4">
          LIBERE O PODER <span className="neon-text">MAXIMO</span>
        </h2>
        <p className="text-gray-400">Assine o FitConectGymr PRO e tenha acesso a ferramentas exclusivas para acelerar seus resultados e monetizar seu perfil.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Basic Plan */}
        <div className="glass p-6 rounded-3xl border border-white/10 flex flex-col h-full opacity-60 hover:opacity-100 transition-opacity">
          <h3 className="text-lg font-bold mb-1">Free Tier</h3>
          <p className="text-3xl font-black mb-6">R$ 0</p>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="text-xs flex items-center gap-2"><i className="fas fa-check text-green-500"></i> Postagens ilimitadas</li>
            <li className="text-xs flex items-center gap-2"><i className="fas fa-check text-green-500"></i> Participar de comunidades</li>
            <li className="text-xs flex items-center gap-2"><i className="fas fa-check text-green-500"></i> Seguir atletas</li>
            <li className="text-xs flex items-center gap-2 text-gray-500"><i className="fas fa-times text-red-500"></i> Personal AI Avançado</li>
          </ul>
          <button className="w-full py-3 bg-white/10 rounded-xl text-xs font-bold text-gray-400 cursor-not-allowed">Já Ativo</button>
        </div>

        {/* Pro Plan */}
        <div className="glass p-8 rounded-3xl border-2 border-[#bef264] relative flex flex-col h-full transform scale-105 shadow-2xl shadow-[#bef264]/10">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#bef264] text-black px-4 py-1 rounded-full text-[10px] font-black uppercase">Mais Popular</div>
          <h3 className="text-xl font-black mb-1 neon-text">PRO Athlete</h3>
          <p className="text-4xl font-black mb-6">R$ 19,90<span className="text-sm font-normal text-gray-500">/mês</span></p>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="text-sm flex items-center gap-3"><i className="fas fa-check-circle text-[#bef264]"></i> Selo Verificado</li>
            <li className="text-sm flex items-center gap-3"><i className="fas fa-check-circle text-[#bef264]"></i> Personal AI Ilimitado</li>
            <li className="text-sm flex items-center gap-3"><i className="fas fa-check-circle text-[#bef264]"></i> Planilhas de Treino VIP</li>
            <li className="text-sm flex items-center gap-3"><i className="fas fa-check-circle text-[#bef264]"></i> Zero Anúncios</li>
          </ul>
          <button className="w-full py-4 btn-primary rounded-xl font-black text-sm uppercase tracking-wider">Assinar Agora</button>
        </div>

        {/* Business/Coach Plan */}
        <div className="glass p-6 rounded-3xl border border-white/10 flex flex-col h-full opacity-60 hover:opacity-100 transition-opacity">
          <h3 className="text-lg font-bold mb-1">Elite Coach</h3>
          <p className="text-3xl font-black mb-6">R$ 89,90<span className="text-sm font-normal text-gray-500">/mês</span></p>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="text-xs flex items-center gap-2"><i className="fas fa-check text-[#bef264]"></i> Vendagem de Consultoria</li>
            <li className="text-xs flex items-center gap-2"><i className="fas fa-check text-[#bef264]"></i> Dashboard de Alunos</li>
            <li className="text-xs flex items-center gap-2"><i className="fas fa-check text-[#bef264]"></i> Divulgação Prioritária</li>
            <li className="text-xs flex items-center gap-2"><i className="fas fa-check text-[#bef264]"></i> Relatórios de Performance</li>
          </ul>
          <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all">Seja um Coach Elite</button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#bef264]/10 to-transparent p-10 rounded-3xl border border-white/5 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
            <h3 className="text-2xl font-black mb-2 italic">INVESTIDORES & PARCEIROS</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">FitConectGymr está em fase de expansão global. Estamos abertos a rodadas de investimento Seed e parcerias estratégicas para levar a plataforma ao topo do mercado fitness mundial.</p>
            <div className="flex gap-4">
                <div className="text-center">
                    <p className="text-xl font-bold neon-text">100k+</p>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Usuários Beta</p>
                </div>
                <div className="text-center border-l border-white/10 pl-4">
                    <p className="text-xl font-bold neon-text">500+</p>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Academias Parceiras</p>
                </div>
            </div>
        </div>
        <button className="px-8 py-4 glass border-[#bef264]/40 hover:bg-white/5 rounded-2xl text-sm font-bold transition-all">
            Download Pitch Deck
        </button>
      </div>
    </div>
  );
};

export default Premium;
