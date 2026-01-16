
import React from 'react';

const GYMS = [
  { name: 'Iron Paradise Club', city: 'São Paulo, SP', rating: 4.9, image: 'https://picsum.photos/id/101/400/300', price: 'R$ 150/mês' },
  { name: 'Fitness World Global', city: 'Rio de Janeiro, RJ', rating: 4.8, image: 'https://picsum.photos/id/111/400/300', price: 'R$ 120/mês' },
  { name: 'Elite Performance Gym', city: 'Curitiba, PR', rating: 4.7, image: 'https://picsum.photos/id/121/400/300', price: 'R$ 180/mês' },
  { name: 'CrossFit Titans', city: 'Belo Horizonte, MG', rating: 5.0, image: 'https://picsum.photos/id/131/400/300', price: 'R$ 250/mês' },
];

const Explore: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black uppercase italic italic text-white">Encontre sua <span className="neon-text">Tribo</span></h2>
          <p className="text-sm text-gray-400">Descubra as melhores academias e profissionais perto de você.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 glass rounded-lg text-xs font-bold hover:bg-white/10 transition-colors">Filtros</button>
            <button className="px-4 py-2 glass rounded-lg text-xs font-bold hover:bg-white/10 transition-colors">Mapa</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {GYMS.map((gym, idx) => (
          <div key={idx} className="glass rounded-2xl overflow-hidden group cursor-pointer border border-white/5 hover:border-[#bef264]/30 transition-all">
            <div className="relative h-48 overflow-hidden">
              <img src={gym.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={gym.name} />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-[#bef264]">
                HOT <i className="fas fa-fire ml-1"></i>
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg group-hover:text-[#bef264] transition-colors">{gym.name}</h3>
                <div className="flex items-center gap-1 text-[#bef264] font-bold text-xs">
                  <i className="fas fa-star"></i>
                  <span>{gym.rating}</span>
                </div>
              </div>
              <p className="text-sm text-gray-400 flex items-center gap-2 mb-4">
                <i className="fas fa-map-marker-alt text-xs"></i> {gym.city}
              </p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                <span className="text-[#bef264] font-bold">{gym.price}</span>
                <button className="px-4 py-2 bg-white/5 hover:bg-[#bef264] hover:text-black rounded-lg text-xs font-bold transition-all">
                  Ver Detalhes
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass p-8 rounded-3xl border border-dashed border-[#bef264]/40 text-center">
        <h3 className="text-xl font-bold mb-2">Sua Academia Não Está Aqui?</h3>
        <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">Donos de academia podem cadastrar seus espaços para atrair milhares de novos alunos mensalmente. Faça parte da rede que mais cresce no Brasil.</p>
        <button className="px-8 py-3 btn-primary rounded-xl text-sm shadow-xl shadow-[#bef264]/10">Cadastrar Minha Academia</button>
      </div>
    </div>
  );
};

export default Explore;
