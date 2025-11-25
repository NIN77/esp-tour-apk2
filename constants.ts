import { Game, Tournament, User, Team, LeaderboardEntry } from './types';
import { Trophy, Swords, Crosshair, Users, Zap, Shield } from 'lucide-react';

export const GAMES: Game[] = [
  { id: 'val', name: 'VALORANT', icon: 'https://picsum.photos/id/20/200/200', banner: 'https://picsum.photos/id/20/1920/1080', color: 'text-red-500' },
  { id: 'pubg', name: 'PUBG MOBILE', icon: 'https://picsum.photos/id/21/200/200', banner: 'https://picsum.photos/id/21/1920/1080', color: 'text-yellow-500' },
  { id: 'lol', name: 'LEAGUE OF LEGENDS', icon: 'https://picsum.photos/id/22/200/200', banner: 'https://picsum.photos/id/22/1920/1080', color: 'text-blue-500' },
  { id: 'cs2', name: 'COUNTER STRIKE 2', icon: 'https://picsum.photos/id/23/200/200', banner: 'https://picsum.photos/id/23/1920/1080', color: 'text-orange-500' },
  { id: 'apex', name: 'APEX LEGENDS', icon: 'https://picsum.photos/id/24/200/200', banner: 'https://picsum.photos/id/24/1920/1080', color: 'text-red-600' },
];

export const TOURNAMENTS: Tournament[] = [
  {
    id: '1',
    title: 'Neon City Championship',
    gameId: 'val',
    prizePool: '$10,000',
    entryFee: '$10',
    slotsTotal: 32,
    slotsFilled: 28,
    startDate: '2025-06-15',
    status: 'UPCOMING',
    region: 'NA',
    format: 'Squad',
    image: 'https://picsum.photos/id/120/800/450'
  },
  {
    id: '2',
    title: 'Shadow Royale',
    gameId: 'apex',
    prizePool: '$5,000',
    entryFee: 'Free',
    slotsTotal: 64,
    slotsFilled: 64,
    startDate: '2025-06-10',
    status: 'LIVE',
    region: 'EU',
    format: 'Duo',
    image: 'https://picsum.photos/id/130/800/450'
  },
  {
    id: '3',
    title: 'Desert Storm Open',
    gameId: 'pubg',
    prizePool: '$2,500',
    entryFee: '$5',
    slotsTotal: 100,
    slotsFilled: 45,
    startDate: '2025-06-20',
    status: 'UPCOMING',
    region: 'ASIA',
    format: 'Solo',
    image: 'https://picsum.photos/id/140/800/450'
  },
  {
    id: '4',
    title: 'Summoner\'s Rift Weekly',
    gameId: 'lol',
    prizePool: '$1,000',
    entryFee: 'Free',
    slotsTotal: 16,
    slotsFilled: 16,
    startDate: '2025-06-01',
    status: 'FINISHED',
    region: 'NA',
    format: 'Squad',
    image: 'https://picsum.photos/id/150/800/450'
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  username: 'CyberNinja',
  avatar: 'https://picsum.photos/id/64/200/200',
  level: 42,
  xp: 8500,
  xpMax: 10000,
  wallet: 1250.50,
  role: 'ADMIN'
};

export const MOCK_TEAM: Team = {
  id: 't1',
  name: 'Phantom Protocol',
  logo: 'https://picsum.photos/id/76/200/200',
  banner: 'https://picsum.photos/id/77/1200/400',
  stats: {
    wins: 45,
    matches: 62,
    winRate: '72.5%'
  },
  members: [
    { id: 'm1', name: 'CyberNinja', role: 'IGL', avatar: 'https://picsum.photos/id/64/100/100' },
    { id: 'm2', name: 'Viper', role: 'Sniper', avatar: 'https://picsum.photos/id/65/100/100' },
    { id: 'm3', name: 'Tank', role: 'Support', avatar: 'https://picsum.photos/id/66/100/100' },
    { id: 'm4', name: 'Ghost', role: 'Fragger', avatar: 'https://picsum.photos/id/67/100/100' },
    { id: 'm5', name: 'Strat', role: 'Coach', avatar: 'https://picsum.photos/id/68/100/100' },
  ]
};

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, username: 'Faker_V2', points: 2500, winRate: '85%', kd: '4.2', change: 'same' },
  { rank: 2, username: 'NeonSpectre', points: 2350, winRate: '81%', kd: '3.9', change: 'up' },
  { rank: 3, username: 'GlitchHunter', points: 2300, winRate: '79%', kd: '3.5', change: 'down' },
  { rank: 4, username: 'VoidWalker', points: 2100, winRate: '75%', kd: '3.1', change: 'up' },
  { rank: 5, username: 'ZeroCool', points: 1950, winRate: '70%', kd: '2.8', change: 'down' },
];
