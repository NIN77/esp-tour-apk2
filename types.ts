export type ViewState = 'HOME' | 'TOURNAMENTS' | 'TOURNAMENT_DETAIL' | 'DASHBOARD' | 'TEAM_HUB' | 'LEADERBOARD' | 'ADMIN';

export interface Game {
  id: string;
  name: string;
  icon: string;
  banner: string;
  color: string;
}

export interface Tournament {
  id: string;
  title: string;
  gameId: string;
  prizePool: string;
  entryFee: string | 'Free';
  slotsTotal: number;
  slotsFilled: number;
  startDate: string;
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  region: string;
  format: 'Solo' | 'Duo' | 'Squad';
  image: string;
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  xpMax: number;
  wallet: number;
  role: 'USER' | 'ADMIN';
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  banner: string;
  members: TeamMember[];
  stats: {
    wins: number;
    matches: number;
    winRate: string;
  }
}

export interface TeamMember {
  id: string;
  name: string;
  role: 'IGL' | 'Sniper' | 'Support' | 'Fragger' | 'Coach';
  avatar: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  points: number;
  winRate: string;
  kd: string;
  change: 'up' | 'down' | 'same';
}
