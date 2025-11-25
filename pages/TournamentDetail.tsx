import React from 'react';
import { Tournament, Game } from '../types';
import { GAMES } from '../constants';
import NeonButton from '../components/ui/NeonButton';
import GlassCard from '../components/ui/GlassCard';
import { Trophy, Calendar, Users, MapPin, Share2, AlertCircle } from 'lucide-react';

interface TournamentDetailProps {
  tournament: Tournament;
  onBack: () => void;
}

const TournamentDetail: React.FC<TournamentDetailProps> = ({ tournament, onBack }) => {
  const game = GAMES.find(g => g.id === tournament.gameId);

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Banner */}
      <div className="h-[40vh] relative">
         <img src={game?.banner || tournament.image} alt="Banner" className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-transparent" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay" />
         
         <div className="absolute bottom-0 left-0 w-full container mx-auto px-4 pb-10">
           <button onClick={onBack} className="text-gray-400 hover:text-white mb-6 font-rajdhani font-bold flex items-center gap-2">
             ← BACK TO BROWSER
           </button>
           
           <div className="flex flex-col md:flex-row justify-between items-end gap-6">
             <div className="flex items-end gap-6">
                <img src={game?.icon} className="w-24 h-24 rounded-2xl border-2 border-white/20 shadow-2xl hidden md:block" alt="Game" />
                <div>
                   <div className="flex gap-3 mb-2">
                      <span className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded text-xs font-bold font-orbitron uppercase tracking-wider">
                        {game?.name}
                      </span>
                      <span className="bg-purple-500/20 text-purple-400 border border-purple-500/30 px-3 py-1 rounded text-xs font-bold font-orbitron uppercase tracking-wider">
                        {tournament.region}
                      </span>
                   </div>
                   <h1 className="text-4xl md:text-6xl font-black font-orbitron text-white text-glow mb-2">{tournament.title}</h1>
                   <p className="text-gray-400 font-rajdhani text-xl flex items-center gap-4">
                     <span className="flex items-center gap-1"><Calendar size={18} /> {new Date(tournament.startDate).toDateString()}</span>
                     <span className="flex items-center gap-1"><Users size={18} /> {tournament.format}</span>
                   </p>
                </div>
             </div>
             
             <div className="flex gap-4">
               <NeonButton variant="secondary"><Share2 size={20} /></NeonButton>
               <NeonButton size="lg" glow className="w-48">JOIN NOW</NeonButton>
             </div>
           </div>
         </div>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Overview Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <GlassCard className="p-4 text-center">
              <Trophy className="mx-auto text-yellow-500 mb-2" size={24} />
              <div className="text-2xl font-bold font-orbitron text-white">{tournament.prizePool}</div>
              <div className="text-xs text-gray-500 font-rajdhani uppercase">Prize Pool</div>
            </GlassCard>
            <GlassCard className="p-4 text-center">
              <div className="text-2xl font-bold font-orbitron text-white mt-1">{tournament.entryFee}</div>
              <div className="text-xs text-gray-500 font-rajdhani uppercase mt-2">Entry Fee</div>
            </GlassCard>
            <GlassCard className="p-4 text-center">
              <div className="text-2xl font-bold font-orbitron text-white mt-1">{tournament.slotsFilled}/{tournament.slotsTotal}</div>
              <div className="text-xs text-gray-500 font-rajdhani uppercase mt-2">Registered</div>
            </GlassCard>
            <GlassCard className="p-4 text-center">
              <MapPin className="mx-auto text-cyan-500 mb-2" size={24} />
              <div className="text-lg font-bold font-orbitron text-white">ONLINE</div>
              <div className="text-xs text-gray-500 font-rajdhani uppercase">Venue</div>
            </GlassCard>
          </div>

          {/* Bracket / Rules Tabs (Simplified) */}
          <GlassCard className="p-6 min-h-[400px]">
             <h3 className="font-orbitron font-bold text-2xl mb-6 border-b border-white/10 pb-4">TOURNAMENT BRACKET</h3>
             
             {/* Simple visual mock of a bracket */}
             <div className="flex justify-between items-center overflow-x-auto pb-4">
                {/* Round 1 */}
                <div className="space-y-8 min-w-[150px]">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="bg-slate-800/50 border border-white/10 rounded p-2 w-full">
                       <div className="flex justify-between text-sm mb-1"><span className="text-gray-400">Team A</span> <span>1</span></div>
                       <div className="flex justify-between text-sm"><span className="text-white font-bold">Team B</span> <span className="text-cyan-400">2</span></div>
                    </div>
                  ))}
                </div>
                {/* Connector */}
                <div className="h-64 w-8 border-r border-white/10 relative"></div>
                
                {/* Round 2 */}
                <div className="space-y-24 min-w-[150px]">
                   {[1, 2].map(i => (
                    <div key={i} className="bg-slate-800/50 border border-white/10 rounded p-2 w-full relative">
                       <div className="absolute -left-8 top-1/2 w-8 h-px bg-white/10"></div>
                       <div className="flex justify-between text-sm mb-1"><span className="text-gray-400">Team B</span> <span>0</span></div>
                       <div className="flex justify-between text-sm"><span className="text-white font-bold">Team C</span> <span className="text-cyan-400">2</span></div>
                    </div>
                  ))}
                </div>
                {/* Connector */}
                <div className="h-32 w-8 border-r border-white/10"></div>

                {/* Finals */}
                <div className="min-w-[150px]">
                   <div className="bg-slate-800/50 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)] rounded p-2 w-full relative">
                       <div className="absolute -left-8 top-1/2 w-8 h-px bg-white/10"></div>
                       <div className="text-xs text-cyan-400 text-center mb-2 font-bold uppercase">Grand Finals</div>
                       <div className="flex justify-between text-sm mb-1"><span className="text-white font-bold">Team C</span> <span>-</span></div>
                       <div className="flex justify-between text-sm"><span className="text-white font-bold">Team X</span> <span>-</span></div>
                    </div>
                </div>
             </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-orbitron font-bold text-2xl mb-4">RULES & INFO</h3>
            <div className="space-y-4 text-gray-400 font-rajdhani">
              <p>• Check-in required 30 minutes before start time.</p>
              <p>• Screenshots of end game results must be uploaded to match lobby.</p>
              <p>• Any use of 3rd party software results in immediate ban.</p>
              <p>• Respect admins and opponents at all times.</p>
            </div>
          </GlassCard>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h3 className="font-orbitron font-bold text-lg mb-4 text-white">PRIZE DISTRIBUTION</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 rounded bg-yellow-500/10 border border-yellow-500/30">
                <span className="flex items-center gap-2 text-yellow-500 font-bold"><Trophy size={16} /> 1st Place</span>
                <span className="text-white font-rajdhani font-bold">50%</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded bg-slate-800 border border-white/5">
                <span className="text-gray-300">2nd Place</span>
                <span className="text-white font-rajdhani font-bold">30%</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded bg-slate-800 border border-white/5">
                <span className="text-gray-300">3rd Place</span>
                <span className="text-white font-rajdhani font-bold">20%</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-orbitron font-bold text-lg mb-4 text-white">MAP POOL</h3>
            <div className="grid grid-cols-2 gap-2">
              {['Ascent', 'Haven', 'Bind', 'Split'].map(map => (
                 <div key={map} className="bg-slate-900 rounded p-2 text-center border border-white/5 text-sm text-gray-400 font-rajdhani">
                   {map}
                 </div>
              ))}
            </div>
          </GlassCard>

          <div className="bg-blue-900/20 border border-blue-500/20 p-4 rounded-xl flex gap-3 items-start">
            <AlertCircle className="text-blue-400 shrink-0 mt-1" size={20} />
            <p className="text-sm text-blue-200 font-rajdhani">
              Make sure your game ID matches your profile ID before joining to avoid disqualification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentDetail;
