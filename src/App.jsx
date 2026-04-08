import { useState } from 'react';
import './index.css';
import MarketScene from './components/Market/MarketScene';
import GardenScene from './components/Garden/GardenScene';
import PortfolioScene from './components/Portfolio/PortfolioScene';
import { LayoutDashboard, Activity, TreePine, Wallet } from 'lucide-react';
import { useMarketData } from './hooks/useMarketData';

function App() {
  useMarketData(60000); // Fetch market data globally
  const [activeTab, setActiveTab] = useState('market');

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="glass navbar">
        <div className="logo">
          <LayoutDashboard size={24} />
          <h1>Data 생태계</h1>
        </div>
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'market' ? 'active' : ''}`}
            onClick={() => setActiveTab('market')}
          >
            <Activity size={18} />
            시세
          </button>
          <button 
            className={`tab ${activeTab === 'garden' ? 'active' : ''}`}
            onClick={() => setActiveTab('garden')}
          >
            <TreePine size={18} />
            식물원
          </button>
          <button 
            className={`tab ${activeTab === 'portfolio' ? 'active' : ''}`}
            onClick={() => setActiveTab('portfolio')}
          >
            <Wallet size={18} />
            내 자산
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="scene-container">
        {activeTab === 'market' && <MarketScene />}
        {activeTab === 'garden' && <GardenScene />}
        {activeTab === 'portfolio' && <PortfolioScene />}
      </main>
    </div>
  );
}

export default App;
