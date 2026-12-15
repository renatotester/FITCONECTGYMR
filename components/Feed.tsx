
import React, { useState } from 'react';
import { Post, User } from '../types';

const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    author: {
      id: 'a1',
      name: 'Carla Maromba',
      username: '@carlamaromba',
      avatar: 'https://picsum.photos/id/102/200/200',
      isPro: true,
      followers: 5000,
      following: 200
    },
    content: 'Hoje o treino de perna foi insano! Foco na meta e sem desculpas. Quem mais aí já treinou hoje? 🍗🔥 #LegDay #NoPainNoGain',
    image: 'https://picsum.photos/id/22/800/600',
    likes: 1240,
    comments: 89,
    timestamp: 'há 2 horas'
  },
  {
    id: 'p2',
    author: {
      id: 'a2',
      name: 'João Coach',
      username: '@joaocoach_oficial',
      avatar: 'https://picsum.photos/id/91/200/200',
      isPro: false,
      followers: 1200,
      following: 800
    },
    content: 'Dica do dia: O descanso é tão importante quanto o treino. Durma pelo menos 7-8 horas para otimizar seus ganhos de massa muscular.',
    likes: 450,
    comments: 24,
    timestamp: 'há 5 horas'
  }
];

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [newPostContent, setNewPostContent] = useState('');

  const handlePostSubmit = () => {
    if (!newPostContent.trim()) return;
    const post: Post = {
        id: Math.random().toString(),
        author: {
            id: '1',
            name: 'Rodrigo Strong',
            username: '@rodrigostrong',
            avatar: 'https://picsum.photos/id/64/200/200',
            isPro: true,
            followers: 0,
            following: 0
        },
        content: newPostContent,
        likes: 0,
        comments: 0,
        timestamp: 'Agora'
    };
    setPosts([post, ...posts]);
    setNewPostContent('');
  };

  return (
    <div className="space-y-6">
      {/* Create Post */}
      <div className="glass p-4 rounded-2xl border border-white/10">
        <div className="flex gap-4">
          <img src="https://picsum.photos/id/64/200/200" width={40} height={40} className="w-10 h-10 rounded-full" alt="Sua foto" />
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="No que você está pensando hoje, Atleta?"
            className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-gray-500 resize-none h-20 text-sm"
          />
        </div>
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5">
          <div className="flex gap-4 text-gray-400">
            <button className="hover:text-[#bef264] transition-colors"><i className="far fa-image"></i></button>
            <button className="hover:text-[#bef264] transition-colors"><i className="fas fa-video"></i></button>
            <button className="hover:text-[#bef264] transition-colors"><i className="far fa-chart-bar"></i></button>
          </div>
          <button 
            onClick={handlePostSubmit}
            className="px-6 py-2 btn-primary rounded-full text-sm"
          >
            Postar
          </button>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map(post => (
          <div key={post.id} className="glass rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={post.author.avatar} width={40} height={40} className="w-10 h-10 rounded-full ring-2 ring-white/10" alt={post.author.name} />
                <div>
                  <div className="flex items-center gap-1">
                    <p className="font-bold text-sm">{post.author.name}</p>
                    {post.author.isPro && <i className="fas fa-check-circle text-[#bef264] text-xs"></i>}
                  </div>
                  <p className="text-xs text-gray-400">{post.author.username} • {post.timestamp}</p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-white"><i className="fas fa-ellipsis-h"></i></button>
            </div>
            
            <div className="px-4 pb-4">
              <p className="text-sm leading-relaxed text-gray-200">{post.content}</p>
            </div>

            {post.image && (
              <img src={post.image} width={800} height={600} className="w-full h-auto aspect-[4/3] object-cover max-h-[500px]" alt="Foto da publicação" />
            )}

            <div className="p-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex gap-6">
                <button className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors group">
                  <i className="far fa-heart group-hover:scale-125 transition-transform"></i>
                  <span className="text-xs">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-[#bef264] transition-colors">
                  <i className="far fa-comment"></i>
                  <span className="text-xs">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors">
                  <i className="far fa-paper-plane"></i>
                </button>
              </div>
              <button className="text-gray-400 hover:text-[#bef264]"><i className="far fa-bookmark"></i></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
