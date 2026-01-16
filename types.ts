
export type AppView = 'feed' | 'coach' | 'explore' | 'profile' | 'premium';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isPro: boolean;
  bio?: string;
  followers: number;
  following: number;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
