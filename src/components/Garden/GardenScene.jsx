import { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import Plant from './Plant';

export default function GardenScene() {
  const { marketData, myAssets, isLoading } = useStore();

  const enrichedAssets = useMemo(() => {
    return myAssets.map(asset => {
      const coin = marketData.find(c => c.id === asset.coinId);
      const currentPrice = coin ? coin.current_price : asset.purchasePrice;
      const profitRatio = asset.purchasePrice > 0 ? ((currentPrice - asset.purchasePrice) / asset.purchasePrice) * 100 : 0;
      return {
        id: asset.id,
        name: coin ? coin.name : asset.coinId,
        symbol: coin ? coin.symbol : asset.coinId,
        current_price: currentPrice,
        price_change_percentage_24h: profitRatio,
      };
    });
  }, [myAssets, marketData]);

  const avgChange = useMemo(() => {
    if (!enrichedAssets.length) return 0;
    return enrichedAssets.reduce((acc, coin) => acc + (coin.price_change_percentage_24h || 0), 0) / enrichedAssets.length;
  }, [enrichedAssets]);

  // bg color interpretation for Garden
  // positive -> Bright sunny morning 
  // negative -> Dark, gloomy, rainy night
  const bgGradient = useMemo(() => {
    if (avgChange > 2) return 'linear-gradient(to top, #064e3b, #10b981, #67e8f9)'; // lush green to cyan sky
    if (avgChange > 0) return 'linear-gradient(to top, #022c22, #047857, #bae6fd)';
    if (avgChange > -2) return 'linear-gradient(to top, #1c1917, #44403c, #78716c)'; // cloudy
    return 'linear-gradient(to top, #000000, #1c1917, #292524)'; // very dark
  }, [avgChange]);

  return (
    <div 
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: bgGradient,
        transition: 'background 2.5s ease',
        overflow: 'hidden'
      }}
    >
      {/* Sun/Moon representing overall market status */}
      <div 
        style={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: avgChange >= 0 ? '#fde047' : '#e2e8f0', // yellow sun or grey moon
          boxShadow: avgChange >= 0 ? '0 0 50px #fef08a' : '0 0 30px #cbd5e1',
          transition: 'all 2s ease'
        }}
      />

      {/* Ground/Dirt */}
      <div 
        style={{
           position: 'absolute',
           bottom: 0, left: 0, right: 0,
           height: '15%',
           background: '#451a03', // dark brown dirt
           borderTop: '4px solid #166534', // grass line
           zIndex: 10
        }}
      />

      {/* Render Plants */}
      {enrichedAssets.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 z-50">
          내 자산 탭에서 코인을 추가해보세요!
        </div>
      ) : (
        enrichedAssets.map((coin, i) => (
          <Plant key={coin.id} data={coin} index={i} />
        ))
      )}

      {isLoading && marketData.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 animate-pulse z-50">
          Loading Ecosystem...
        </div>
      )}
    </div>
  );
}
