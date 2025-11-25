import React from 'react';
import { User } from '../../types';
import GlassCard from '../../components/ui/GlassCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Trophy, DollarSign, AlertTriangle, Settings, FileText } from 'lucide-react';

const data = [
  { name: 'Mon', active: 4000, revenue: 2400 },
  { name: 'Tue', active: 3000, revenue: 1398 },
  { name: 'Wed', active: 2000, revenue: 9800 },
  { name: 'Thu', active: 2780, revenue: 3908 },
  { name: 'Fri', active: 1890, revenue: 4800 },
  { name: 'Sat', active: 2390, revenue: 3800 },
  { name: 'Sun', active: 3490, revenue: 4300 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20 px-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
           <div>
             <h1 className="text-3xl font-orbitron font-bold text-white">ADMIN <span className="text-purple-500">CONTROL</span></h1>
             <p className="text-gray-400 font-rajdhani">System Overview & Analytics</p>
           </div>
           <div className="flex gap-2">
              <button className="p-2 bg-slate-800 rounded border border-white/10 hover:border-cyan-500"><Settings size={20} /></button>
           </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
             { label: 'Total Users', value: '12,504', icon: Users, color: 'text-cyan-400' },
             { label: 'Active Tournaments', value: '34', icon: Trophy, color: 'text-purple-400' },
             { label: 'Platform Revenue', value: '$45,200', icon: DollarSign, color: 'text-emerald-400' },
             { label: 'Pending Reports', value: '12', icon: AlertTriangle, color: 'text-red-400' },
          ].map((kpi, idx) => (
            <GlassCard key={idx} className="p-6 flex items-center gap-4">
               <div className={`p-3 rounded-xl bg-white/5 ${kpi.color}`}>
                 <kpi.icon size={24} />
               </div>
               <div>
                 <p className="text-sm text-gray-500 font-rajdhani uppercase">{kpi.label}</p>
                 <h3 className="text-2xl font-bold font-orbitron text-white">{kpi.value}</h3>
               </div>
            </GlassCard>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <GlassCard className="p-6">
            <h3 className="font-orbitron font-bold text-lg mb-6">REVENUE ANALYTICS</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} 
                    itemStyle={{ color: '#22d3ee' }}
                  />
                  <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-orbitron font-bold text-lg mb-6">USER ACTIVITY</h3>
             <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} 
                  />
                  <Line type="monotone" dataKey="active" stroke="#22d3ee" strokeWidth={2} dot={{ fill: '#22d3ee' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Recent Actions Table */}
        <GlassCard className="p-6">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-orbitron font-bold text-lg">RECENT ACTIONS</h3>
             <button className="text-cyan-400 text-sm hover:underline">View All Logs</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-500 font-rajdhani text-sm border-b border-white/10">
                  <th className="p-3">Action</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm font-rajdhani">
                {[
                  { action: 'Tournament Created', user: 'Admin_Core', date: '2 mins ago', status: 'Success' },
                  { action: 'Withdrawal Request', user: 'PlayerOne', date: '15 mins ago', status: 'Pending' },
                  { action: 'User Ban', user: 'Mod_Alex', date: '1 hour ago', status: 'Completed' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                    <td className="p-3 text-white">{row.action}</td>
                    <td className="p-3 text-cyan-400">{row.user}</td>
                    <td className="p-3 text-gray-400">{row.date}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        row.status === 'Success' || row.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default AdminDashboard;
