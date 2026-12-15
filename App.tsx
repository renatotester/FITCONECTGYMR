
import React, { useState, useEffect, lazy, Suspense } from 'react';
import { AppView, User, Post } from './types';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
// O Coach usa a biblioteca do Gemini (pesada): só é baixado quando a pessoa abre o Coach.
const AICoach = lazy(() => import('./components/AICoach'));
import Profile from './components/Profile';
import Explore from './components/Explore';
import Premium from './components/Premium';
import TopNav from './components/TopNav';

const MOCK_USER: User = {
  id: '1',
  name: 'Rodrigo Strong',
  username: '@rodrigostrong',
  avatar: 'https://picsum.photos/id/64/200/200',
  isPro: true,
  bio: 'Atleta amador, focado em hipertrofia e qualidade de vida. Vem pro meu time! 💪',
  followers: 12500,
  following: 450
};

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('feed');
  const [currentUser] = useState<User>(MOCK_USER);

  const renderView = () => {
    switch (activeView) {
      case 'feed':
        return <Feed />;
      case 'coach':
        return <Suspense fallback={<p className="p-8 text-gray-400">Carregando o coach…</p>}><AICoach /></Suspense>;
      case 'explore':
        return <Explore />;
      case 'profile':
        return <Profile user={currentUser} />;
      case 'premium':
        return <Premium />;
      default:
        return <Feed />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 h-full border-r border-white/10">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav user={currentUser} activeView={activeView} />
        
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <div className="max-w-4xl mx-auto w-full px-4 pt-6">
            {renderView()}
          </div>
        </main>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-white/10 flex justify-around items-center h-16 px-4 z-50">
          <button onClick={() => setActiveView('feed')} className={`flex flex-col items-center ${activeView === 'feed' ? 'neon-text' : 'text-gray-400'}`}>
            <i className="fas fa-home text-xl"></i>
            <span className="text-[10px]">Início</span>
          </button>
          <button onClick={() => setActiveView('explore')} className={`flex flex-col items-center ${activeView === 'explore' ? 'neon-text' : 'text-gray-400'}`}>
            <i className="fas fa-search text-xl"></i>
            <span className="text-[10px]">Explorar</span>
          </button>
          <button onClick={() => setActiveView('coach')} className={`flex flex-col items-center ${activeView === 'coach' ? 'neon-text' : 'text-gray-400'}`}>
            <div className={`p-2 rounded-full -mt-8 ${activeView === 'coach' ? 'bg-[#bef264] text-black shadow-lg shadow-[#bef264]/40' : 'bg-gray-800 text-white'}`}>
              <i className="fas fa-robot text-xl"></i>
            </div>
            <span className="text-[10px] mt-1">Coach AI</span>
          </button>
          <button onClick={() => setActiveView('premium')} className={`flex flex-col items-center ${activeView === 'premium' ? 'neon-text' : 'text-gray-400'}`}>
            <i className="fas fa-gem text-xl"></i>
            <span className="text-[10px]">Premium</span>
          </button>
          <button onClick={() => setActiveView('profile')} className={`flex flex-col items-center ${activeView === 'profile' ? 'neon-text' : 'text-gray-400'}`}>
            <i className="fas fa-user text-xl"></i>
            <span className="text-[10px]">Perfil</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;
