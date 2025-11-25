import React from 'react';
import { LEADERBOARD_DATA } from '../constants';
import GlassCard from '../components/ui/GlassCard';
import { Crown, ChevronUp, ChevronDown, Minus } from 'lucide-react';

const Leaderboard: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-orbitron font-bold mb-4">GLOBAL <span className="text-purple-500 text-glow-purple">RANKINGS</span></h1>
        <p className="text-gray-400 font-rajdhani text-xl">Top players dominating the Nexus this season.</p>
      </div>

      <GlassCard className="max-w-4xl mx-auto overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-white/5 text-gray-400 font-orbitron font-bold text-sm uppercase tracking-wider">
           <div className="col-span-1 text-center">Rank</div>
           <div className="col-span-5">Player</div>
           <div className="col-span-2 text-center">Points</div>
           <div className="col-span-2 text-center">Win Rate</div>
           <div className="col-span-2 text-center">K/D</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/5">
          {LEADERBOARD_DATA.map((entry) => (
            <div key={entry.rank} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors group">
              <div className="col-span-1 flex flex-col items-center justify-center">
                 {entry.rank === 1 ? (
                   <Crown className="text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" size={24} />
                 ) : (
                   <span className="text-xl font-bold font-rajdhani text-gray-500 group-hover:text-white">#{entry.rank}</span>
                 )}
              </div>
              
              <div className="col-span-5 flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                   <img src={`https://picsum.photos/seed/${entry.username}/100/100`} alt="Avatar" />
                 </div>
                 <div>
                    <div className="font-bold text-white group-hover:text-cyan-400 transition-colors font-rajdhani text-lg">{entry.username}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      {entry.change === 'up' && <ChevronUp size={12} className="text-green-500" />}
                      {entry.change === 'down' && <ChevronDown size={12} className="text-red-500" />}
                      {entry.change === 'same' && <Minus size={12} className="text-gray-500" />}
                      <span>{entry.change === 'up' ? 'Climbing' : entry.change === 'down' ? 'Falling' : 'Stable'}</span>
                    </div>
                 </div>
              </div>

              <div className="col-span-2 text-center font-bold text-purple-400 font-orbitron text-lg">{entry.points}</div>
              <div className="col-span-2 text-center text-gray-300 font-rajdhani">{entry.winRate}</div>
              <div className="col-span-2 text-center text-gray-300 font-rajdhani">{entry.kd}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Leaderboard;
