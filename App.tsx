import React, { useState } from 'react';
import { ViewState, Tournament } from './types';
import { MOCK_USER, TOURNAMENTS } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Tournaments from './pages/Tournaments';
import TournamentDetail from './pages/TournamentDetail';
import Dashboard from './pages/Dashboard';
import Leaderboard from './pages/Leaderboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import TeamHub from './pages/Dashboard'; // Reusing dashboard structure for simplicity in this demo, but logic would separate

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedTournamentId, setSelectedTournamentId] = useState<string | null>(null);

  // Scroll to top on view change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedTournamentId]);

  const handleTournamentSelect = (id: string) => {
    setSelectedTournamentId(id);
    setCurrentView('TOURNAMENT_DETAIL');
  };

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <Home onChangeView={setCurrentView} onSelectTournament={handleTournamentSelect} />;
      case 'TOURNAMENTS':
        return <Tournaments onSelectTournament={handleTournamentSelect} />;
      case 'TOURNAMENT_DETAIL':
        const tournament = TOURNAMENTS.find(t => t.id === selectedTournamentId);
        return tournament ? (
          <TournamentDetail 
            tournament={tournament} 
            onBack={() => setCurrentView('TOURNAMENTS')} 
          />
        ) : (
          <Tournaments onSelectTournament={handleTournamentSelect} />
        );
      case 'DASHBOARD':
        return <Dashboard user={MOCK_USER} />;
      case 'TEAM_HUB':
        // For demo purposes, rendering dashboard as placeholder for Team Hub
        return <Dashboard user={MOCK_USER} />; 
      case 'LEADERBOARD':
        return <Leaderboard />;
      case 'ADMIN':
        return <AdminDashboard />;
      default:
        return <Home onChangeView={setCurrentView} onSelectTournament={handleTournamentSelect} />;
    }
  };

  return (
    <div className="bg-[#030712] text-white min-h-screen font-inter selection:bg-cyan-500 selection:text-black">
      {/* Background ambient light */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {currentView !== 'ADMIN' && (
          <Navbar 
            currentView={currentView} 
            onChangeView={setCurrentView} 
            user={MOCK_USER} 
          />
        )}
        
        <main className="flex-grow">
          {renderView()}
        </main>
        
        {currentView !== 'ADMIN' && <Footer />}
      </div>
    </div>
  );
};

export default App;
