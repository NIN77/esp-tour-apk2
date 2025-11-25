import React, { useState } from 'react';
import { ViewState, User } from '../types';
import NeonButton from './ui/NeonButton';
import { Menu, X, Bell, Wallet, Trophy, User as UserIcon, LogOut, LayoutDashboard, Users, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  user: User;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onChangeView, user }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navItems: { label: string; view: ViewState; icon: any }[] = [
    { label: 'Tournaments', view: 'TOURNAMENTS', icon: Trophy },
    { label: 'Leaderboard', view: 'LEADERBOARD', icon: LayoutDashboard },
  ];

  const handleNavClick = (view: ViewState) => {
    onChangeView(view);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => onChangeView('HOME')}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg transform rotate-45 group-hover:rotate-90 transition-transform duration-500 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)]">
            <span className="transform -rotate-45 font-orbitron font-bold text-xl text-white">N</span>
          </div>
          <div className="ml-3 hidden sm:block">
            <h1 className="font-orbitron font-bold text-2xl tracking-widest text-white">
              NEXUS<span className="text-cyan-400">ARENA</span>
            </h1>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNavClick(item.view)}
              className={`font-rajdhani font-bold text-lg tracking-wide transition-colors ${
                currentView === item.view ? 'text-cyan-400 text-glow' : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 px-4 py-1 rounded-full bg-slate-900/50 border border-white/5">
            <div className="flex items-center gap-2 text-emerald-400 font-rajdhani font-bold">
              <Wallet size={16} />
              <span>${user.wallet.toFixed(2)}</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="relative cursor-pointer">
              <Bell size={18} className="text-gray-400 hover:text-white transition-colors" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            </div>
          </div>

          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 group"
            >
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">{user.username}</div>
                <div className="text-xs text-gray-500 font-rajdhani">Lvl {user.level}</div>
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-cyan-500/30 group-hover:border-cyan-400 transition-all shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                <img src={user.avatar} alt="User" className="w-full h-full object-cover" />
              </div>
            </button>

            {/* Dropdown */}
            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 top-14 w-60 bg-slate-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl"
                >
                  <div className="p-4 border-b border-white/10">
                    <p className="text-sm text-gray-400 mb-1">Signed in as</p>
                    <p className="font-bold text-white">{user.username}</p>
                  </div>
                  <div className="py-2">
                    <button 
                      onClick={() => { setShowUserMenu(false); onChangeView('DASHBOARD'); }}
                      className="w-full text-left px-4 py-2 hover:bg-white/5 text-gray-300 hover:text-cyan-400 flex items-center gap-2"
                    >
                      <UserIcon size={16} /> Profile
                    </button>
                    <button 
                      onClick={() => { setShowUserMenu(false); onChangeView('TEAM_HUB'); }}
                      className="w-full text-left px-4 py-2 hover:bg-white/5 text-gray-300 hover:text-cyan-400 flex items-center gap-2"
                    >
                      <Users size={16} /> Team Hub
                    </button>
                    {user.role === 'ADMIN' && (
                      <button 
                        onClick={() => { setShowUserMenu(false); onChangeView('ADMIN'); }}
                        className="w-full text-left px-4 py-2 hover:bg-white/5 text-purple-400 hover:text-purple-300 flex items-center gap-2"
                      >
                        <Shield size={16} /> Admin Panel
                      </button>
                    )}
                  </div>
                  <div className="border-t border-white/10 p-2">
                    <button className="w-full text-left px-4 py-2 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded flex items-center gap-2">
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-black/95 border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className="text-left font-rajdhani font-bold text-xl text-gray-300 hover:text-cyan-400 py-2 border-b border-white/5"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex justify-between items-center py-2 text-emerald-400 font-rajdhani font-bold border-b border-white/5">
                <span>Wallet Balance</span>
                <span>${user.wallet.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;