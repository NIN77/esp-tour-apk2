import React, { useState } from 'react';
import { TOURNAMENTS, GAMES } from '../constants';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import { Filter, Search } from 'lucide-react';

interface TournamentsProps {
  onSelectTournament: (id: string) => void;
}

const Tournaments: React.FC<TournamentsProps> = ({ onSelectTournament }) => {
  const [filterGame, setFilterGame] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTournaments = TOURNAMENTS.filter(t => {
    const matchesGame = filterGame === 'all' || t.gameId === filterGame;
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGame && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-orbitron font-bold mb-2">BROWSE <span className="text-cyan-400">TOURNAMENTS</span></h1>
          <p className="text-gray-400 font-rajdhani text-lg">Find your next battleground.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search tournaments..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-900/80 border border-white/10 rounded-lg w-full md:w-64 focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] text-white font-rajdhani"
            />
          </div>
          
          {/* Game Filter */}
          <div className="flex items-center gap-2 bg-slate-900/80 p-1 rounded-lg border border-white/10 overflow-x-auto">
            <button 
              onClick={() => setFilterGame('all')}
              className={`px-4 py-1.5 rounded text-sm font-rajdhani font-bold transition-all whitespace-nowrap ${filterGame === 'all' ? 'bg-cyan-500 text-black' : 'text-gray-400 hover:text-white'}`}
            >
              ALL
            </button>
            {GAMES.map(game => (
              <button 
                key={game.id}
                onClick={() => setFilterGame(game.id)}
                className={`px-4 py-1.5 rounded text-sm font-rajdhani font-bold transition-all whitespace-nowrap ${filterGame === game.id ? 'bg-cyan-500 text-black' : 'text-gray-400 hover:text-white'}`}
              >
                {game.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTournaments.length > 0 ? filteredTournaments.map((tourney) => (
          <GlassCard key={tourney.id} className="group" hoverEffect border={tourney.status === 'LIVE' ? 'cyan' : 'default'}>
            <div className="h-48 relative overflow-hidden">
              <img src={tourney.image} alt={tourney.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              
              <div className="absolute top-3 left-3 right-3 flex justify-between">
                <span className={`px-2 py-1 rounded text-xs font-bold font-rajdhani uppercase ${
                  tourney.status === 'LIVE' ? 'bg-red-600 text-white animate-pulse' : 'bg-black/60 text-white backdrop-blur-md'
                }`}>
                  {tourney.status}
                </span>
                <span className="px-2 py-1 rounded text-xs font-bold font-rajdhani bg-purple-600/80 text-white backdrop-blur-md">
                  {tourney.region}
                </span>
              </div>

              <div className="absolute bottom-3 left-3">
                 <p className="text-xs text-gray-300 font-rajdhani uppercase mb-1">Entry Fee</p>
                 <p className="font-bold text-white font-orbitron">{tourney.entryFee}</p>
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="font-orbitron font-bold text-xl mb-2 truncate group-hover:text-cyan-400 transition-colors">{tourney.title}</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/5 rounded p-2 text-center">
                  <p className="text-[10px] text-gray-500 font-rajdhani uppercase">Prize Pool</p>
                  <p className="text-lg font-bold text-cyan-400 font-orbitron">{tourney.prizePool}</p>
                </div>
                <div className="bg-white/5 rounded p-2 text-center">
                  <p className="text-[10px] text-gray-500 font-rajdhani uppercase">Format</p>
                  <p className="text-lg font-bold text-white font-orbitron">{tourney.format}</p>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm text-gray-400 font-rajdhani mb-4">
                <span>{new Date(tourney.startDate).toLocaleDateString()}</span>
                <span>{tourney.slotsFilled}/{tourney.slotsTotal} Slots</span>
              </div>
              
              <NeonButton className="w-full" onClick={() => onSelectTournament(tourney.id)}>
                VIEW DETAILS
              </NeonButton>
            </div>
          </GlassCard>
        )) : (
          <div className="col-span-full py-20 text-center">
             <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter size={32} className="text-gray-500" />
             </div>
             <h3 className="text-2xl font-orbitron font-bold text-gray-300">NO TOURNAMENTS FOUND</h3>
             <p className="text-gray-500 font-rajdhani mt-2">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tournaments;
