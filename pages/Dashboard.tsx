import React from 'react';
import { User, Tournament } from '../types';
import { TOURNAMENTS } from '../constants';
import GlassCard from '../components/ui/GlassCard';
import NeonButton from '../components/ui/NeonButton';
import { Settings, CreditCard, History, Shield, LogOut } from 'lucide-react';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <GlassCard className="p-6 text-center" border="cyan">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 bg-slate-900 rounded-full p-1 border border-white/20 cursor-pointer hover:bg-cyan-500 hover:text-black transition-colors">
                <Settings size={14} />
              </div>
            </div>
            <h2 className="text-2xl font-orbitron font-bold text-white">{user.username}</h2>
            <div className="text-cyan-400 font-rajdhani font-bold mb-4">Level {user.level}</div>
            
            {/* XP Bar */}
            <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-purple-500 w-[85%]"></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 font-rajdhani mb-6">
              <span>{user.xp} XP</span>
              <span>{user.xpMax} XP</span>
            </div>

            <div className="space-y-2">
              <NeonButton variant="secondary" className="w-full text-xs" size="sm"><History size={14} /> Match History</NeonButton>
              <NeonButton variant="secondary" className="w-full text-xs" size="sm"><CreditCard size={14} /> Wallet</NeonButton>
            </div>
          </GlassCard>

          <GlassCard className="p-4 flex items-center justify-between">
             <div className="flex items-center gap-2 text-gray-400"><Shield size={16} /> Status</div>
             <span className="text-emerald-400 text-sm font-bold bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">VERIFIED</span>
          </GlassCard>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-6">
               <p className="text-sm text-gray-500 uppercase font-rajdhani">Total Earnings</p>
               <h3 className="text-3xl font-orbitron font-bold text-white mt-2">$4,250.00</h3>
            </GlassCard>
            <GlassCard className="p-6">
               <p className="text-sm text-gray-500 uppercase font-rajdhani">Tournaments Won</p>
               <h3 className="text-3xl font-orbitron font-bold text-cyan-400 mt-2">12</h3>
            </GlassCard>
            <GlassCard className="p-6">
               <p className="text-sm text-gray-500 uppercase font-rajdhani">Matches Played</p>
               <h3 className="text-3xl font-orbitron font-bold text-purple-400 mt-2">145</h3>
            </GlassCard>
          </div>

          {/* My Tournaments */}
          <div>
            <h3 className="text-2xl font-orbitron font-bold mb-6 flex items-center gap-2">
              MY <span className="text-cyan-400">TOURNAMENTS</span>
            </h3>
            <div className="grid gap-4">
              {TOURNAMENTS.slice(0, 2).map(t => (
                <GlassCard key={t.id} className="p-4 flex flex-col md:flex-row items-center gap-4 hover:bg-slate-800/40 transition-colors">
                  <img src={t.image} className="w-full md:w-32 h-20 object-cover rounded" alt="thumb" />
                  <div className="flex-1">
                    <h4 className="font-orbitron font-bold text-lg">{t.title}</h4>
                    <p className="text-sm text-gray-400 font-rajdhani">{new Date(t.startDate).toLocaleDateString()} • {t.format}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded text-xs font-bold font-rajdhani mb-2 ${t.status === 'LIVE' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      {t.status}
                    </span>
                    <NeonButton size="sm" variant="ghost">MANAGE</NeonButton>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
