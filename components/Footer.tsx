import React from 'react';
import { Twitter, Twitch, Youtube, Instagram, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/90 border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 shadow-[0_0_20px_rgba(6,182,212,0.5)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded transform rotate-45 flex items-center justify-center">
                <span className="transform -rotate-45 font-orbitron font-bold text-white text-xs">N</span>
              </div>
              <h2 className="font-orbitron font-bold text-xl text-white">NEXUS</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-rajdhani">
              The premier destination for competitive esports. Join tournaments, build your legacy, and claim your glory in the metaverse.
            </p>
            <div className="flex gap-4">
              {[Twitter, Twitch, Youtube, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-cyan-500 hover:text-black transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-orbitron font-bold text-white mb-6">Platform</h3>
            <ul className="space-y-3 text-gray-400 font-rajdhani">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Tournaments</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Leaderboards</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Premium Membership</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Organize</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-orbitron font-bold text-white mb-6">Support</h3>
            <ul className="space-y-3 text-gray-400 font-rajdhani">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Rules & Regulations</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Anti-Cheat Policy</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-orbitron font-bold text-white mb-6">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4 font-rajdhani">Get the latest tournament alerts.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 w-full text-white focus:outline-none focus:border-cyan-500 font-rajdhani"
              />
              <button className="bg-cyan-500 text-black px-4 py-2 rounded-r-lg font-bold font-orbitron hover:bg-cyan-400 transition-colors">
                GO
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-rajdhani">© 2025 Nexus Arena. All rights reserved.</p>
          <div className="flex gap-6 text-gray-500 text-sm font-rajdhani">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
