import React from 'react';
import { ViewState, Game, Tournament } from '../types';
import { GAMES, TOURNAMENTS } from '../constants';
import NeonButton from '../components/ui/NeonButton';
import GlassCard from '../components/ui/GlassCard';
import { Play, TrendingUp, Users, Award, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface HomeProps {
  onChangeView: (view: ViewState) => void;
  onSelectTournament: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onChangeView, onSelectTournament }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image Mockup */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 font-rajdhani font-bold mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              LIVE TOURNAMENTS NOW OPEN
            </div>
            <h1 className="text-6xl md:text-8xl font-black font-orbitron mb-6 leading-tight tracking-tight">
              FORGE YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-500 animate-gradient-x text-glow">LEGACY</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-rajdhani max-w-2xl mx-auto mb-10">
              Compete in daily esports tournaments for real cash prizes. 
              The future of competitive gaming starts here.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <NeonButton size="lg" glow onClick={() => onChangeView('TOURNAMENTS')}>
                <Play size={20} fill="currentColor" /> JOIN A TOURNAMENT
              </NeonButton>
              <NeonButton variant="secondary" size="lg" onClick={() => onChangeView('LEADERBOARD')}>
                VIEW LEADERBOARDS
              </NeonButton>
            </div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { label: 'Active Players', value: '1.2M+', icon: Users },
              { label: 'Prize Pool Paid', value: '$15M+', icon: Award },
              { label: 'Daily Matches', value: '500+', icon: Play },
              { label: 'Pro Teams', value: '850+', icon: TrendingUp },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <stat.icon className="text-cyan-500 mb-2" size={24} />
                <span className="text-3xl font-bold font-orbitron text-white">{stat.value}</span>
                <span className="text-sm text-gray-500 font-rajdhani uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Ticker */}
      <div className="bg-cyan-900/20 border-y border-cyan-500/20 py-3 overflow-hidden whitespace-nowrap relative">
        <div className="inline-block animate-[marquee_20s_linear_infinite] px-4 font-rajdhani font-bold text-cyan-300">
           🔥 NEW TOURNAMENT ADDED: VALORANT PRO SERIES • PRIZE POOL $50,000 • REGISTRATION OPEN 🔥 CONGRATS TO TEAM PHANTOM FOR WINNING THE WEEKLY APEX SHOWDOWN • 
           🔥 NEW TOURNAMENT ADDED: VALORANT PRO SERIES • PRIZE POOL $50,000 • REGISTRATION OPEN 🔥 CONGRATS TO TEAM PHANTOM FOR WINNING THE WEEKLY APEX SHOWDOWN •
        </div>
      </div>

      {/* Featured Games */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold font-orbitron mb-2">CHOOSE YOUR <span className="text-cyan-400">ARENA</span></h2>
            <p className="text-gray-400 font-rajdhani">Select a game to find tournaments</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {GAMES.map((game, idx) => (
            <motion.div 
              key={game.id}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group cursor-pointer"
            >
              <GlassCard className="h-64 flex flex-col items-center justify-center p-4 relative text-center" hoverEffect>
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10`} />
                <img src={game.banner} alt={game.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                
                <div className="relative z-20 transform group-hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 mx-auto shadow-lg">
                    <img src={game.icon} alt="icon" className="w-12 h-12 rounded-xl" />
                  </div>
                  <h3 className="font-orbitron font-bold text-lg leading-tight">{game.name}</h3>
                  <p className="text-xs text-cyan-400 mt-2 font-rajdhani font-bold opacity-0 group-hover:opacity-100 transition-opacity">12 ACTIVE EVENTS</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Live Tournaments */}
      <section className="py-20 bg-black/40 relative">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
             <h2 className="text-4xl font-bold font-orbitron">FEATURED <span className="text-purple-500 text-glow-purple">TOURNAMENTS</span></h2>
             <NeonButton variant="ghost" onClick={() => onChangeView('TOURNAMENTS')}>VIEW ALL <ChevronRight size={16} /></NeonButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOURNAMENTS.slice(0, 4).map((tourney) => (
              <GlassCard key={tourney.id} className="group" hoverEffect border={tourney.status === 'LIVE' ? 'cyan' : 'default'}>
                <div className="h-40 relative overflow-hidden">
                  <img src={tourney.image} alt={tourney.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-2 py-1 rounded text-xs font-bold font-rajdhani uppercase ${
                      tourney.status === 'LIVE' ? 'bg-red-600 text-white animate-pulse' : 'bg-black/60 text-white backdrop-blur-md'
                    }`}>
                      {tourney.status}
                    </span>
                    <span className="px-2 py-1 rounded text-xs font-bold font-rajdhani bg-black/60 text-cyan-400 backdrop-blur-md border border-cyan-500/30">
                      {tourney.gameId.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="font-orbitron font-bold text-lg mb-1 truncate">{tourney.title}</h3>
                  <div className="flex justify-between items-center mb-4 text-sm text-gray-400 font-rajdhani">
                    <span>{tourney.format} • {tourney.region}</span>
                    <span>{tourney.slotsFilled}/{tourney.slotsTotal} Teams</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-1 bg-white/10 rounded-full mb-4 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-500" 
                      style={{ width: `${(tourney.slotsFilled / tourney.slotsTotal) * 100}%` }}
                    />
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-gray-500 font-rajdhani uppercase">Prize Pool</p>
                      <p className="text-xl font-bold text-cyan-400 font-orbitron">{tourney.prizePool}</p>
                    </div>
                    <NeonButton size="sm" variant={tourney.status === 'FINISHED' ? 'ghost' : 'secondary'} onClick={() => onSelectTournament(tourney.id)}>
                      {tourney.status === 'FINISHED' ? 'RESULTS' : 'ENTER'}
                    </NeonButton>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
