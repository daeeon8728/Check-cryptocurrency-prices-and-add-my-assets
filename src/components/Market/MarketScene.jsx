import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, BarChart3, Radio } from 'lucide-react';
import { useStore } from '../../store/useStore';
import './MarketScene.css';

const MarketScene = () => {
  const { marketData, isLoading } = useStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  if (isLoading) {
    return (
      <div className="market-loading">
        <Activity className="animate-spin" size={48} color="var(--accent-blue)" />
        <h2>데이터를 불러오는 중입니다...</h2>
      </div>
    );
  }

  return (
    <div className="market-scene">
      {/* Background Orbs */}
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      
      <div className="market-header">
        <div className="header-title">
          <BarChart3 size={32} className="title-icon" />
          <div>
            <h2>글로벌 가상자산 시세</h2>
            <p>실시간 암호화폐 시장 동향</p>
          </div>
        </div>
        <div className="live-badge">
          <Radio size={16} className="animate-pulse" />
          <span>LIVE</span>
        </div>
      </div>

      <motion.div 
        className="market-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {marketData.map((coin) => {
          const isPositive = coin.price_change_percentage_24h >= 0;
          
          return (
            <motion.div 
              key={coin.id} 
              className={`crypto-card ${isPositive ? 'positive' : 'negative'}`}
              variants={itemVariants}
              whileHover={{ scale: 1.02, translateY: -5 }}
            >
              <div className="card-glow" />
              <div className="card-top">
                <div className="coin-info">
                  {coin.image ? (
                    <img src={coin.image} alt={coin.name} className="coin-icon" />
                  ) : (
                    <div className="coin-icon-fallback">
                      {coin.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h3>{coin.name}</h3>
                    <span className="symbol">{coin.symbol.toUpperCase()}</span>
                  </div>
                </div>
                <div className={`change-badge ${isPositive ? 'up' : 'down'}`}>
                  {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{Math.abs(coin.price_change_percentage_24h).toFixed(2)}%</span>
                </div>
              </div>

              <div className="card-price">
                <span className="currency">₩</span>
                <span className="amount">
                  {coin.current_price.toLocaleString('ko-KR')}
                </span>
              </div>

              <div className="card-footer">
                <div className="volume-info">
                  <span className="label">24h 거래량</span>
                  <span className="value">₩{(coin.total_volume / 100000000).toLocaleString('ko-KR', { maximumFractionDigits: 0 })}억</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default MarketScene;
