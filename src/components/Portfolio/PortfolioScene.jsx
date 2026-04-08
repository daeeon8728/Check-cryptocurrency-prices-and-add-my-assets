import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Trash2, Plus } from 'lucide-react';

export default function PortfolioScene() {
  const { marketData, myAssets, addAsset, removeAsset } = useStore();
  
  const [selectedCoin, setSelectedCoin] = useState('bitcoin');
  const [quantity, setQuantity] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!quantity || !purchasePrice) return;
    
    addAsset({
      coinId: selectedCoin,
      quantity: parseFloat(quantity),
      purchasePrice: parseFloat(purchasePrice)
    });
    
    setQuantity('');
    setPurchasePrice('');
  };

  let totalValue = 0;
  let totalProfit = 0;

  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(to bottom, #0f172a, #020617)',
      overflowY: 'auto', padding: '100px 20px 40px 20px'
    }}>
      <div className="glass" style={{
        maxWidth: '1000px', margin: '0 auto', padding: '32px',
        borderRadius: '24px', color: '#fff'
      }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          💰 내 자산 포트폴리오
        </h2>
        
        {/* Form */}
        <form onSubmit={handleAdd} style={{
          display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '32px',
          background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px',
          alignItems: 'flex-end', border: '1px solid rgba(255,255,255,0.05)'
        }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '8px' }}>코인 종류</label>
            <select 
              value={selectedCoin} 
              onChange={(e) => setSelectedCoin(e.target.value)}
              style={{
                width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px', padding: '12px', color: '#fff', outline: 'none'
              }}
            >
              {marketData.map(coin => (
                <option key={coin.id} value={coin.id}>{coin.name} ({coin.symbol.toUpperCase()})</option>
              ))}
            </select>
          </div>
          <div style={{ flex: '1', minWidth: '150px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '8px' }}>수량</label>
            <input 
              type="number" step="any"
              value={quantity} onChange={(e) => setQuantity(e.target.value)}
              placeholder="예: 0.1"
              style={{
                width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px', padding: '12px', color: '#fff', outline: 'none'
              }}
            />
          </div>
          <div style={{ flex: '1', minWidth: '150px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '8px' }}>매수 평균가 (₩)</label>
            <input 
              type="number" step="any"
              value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)}
              placeholder="예: 85000000"
              style={{
                width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px', padding: '12px', color: '#fff', outline: 'none'
              }}
            />
          </div>
          <button type="submit" style={{
            background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px',
            padding: '12px 24px', fontWeight: 'bold', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px', height: '43px'
          }}>
            <Plus size={18} /> 추가
          </button>
        </form>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', fontSize: '0.9rem' }}>
                <th style={{ padding: '16px 8px' }}>자산명</th>
                <th style={{ padding: '16px 8px', textAlign: 'right' }}>보유 수량</th>
                <th style={{ padding: '16px 8px', textAlign: 'right' }}>매수 단가</th>
                <th style={{ padding: '16px 8px', textAlign: 'right' }}>현재가</th>
                <th style={{ padding: '16px 8px', textAlign: 'right' }}>수익률</th>
                <th style={{ padding: '16px 8px', textAlign: 'right' }}>평가 금액</th>
                <th style={{ padding: '16px 8px', textAlign: 'center' }}>관리</th>
              </tr>
            </thead>
            <tbody>
              {myAssets.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: '32px 8px', textAlign: 'center', color: '#64748b' }}>등록된 자산이 없습니다.</td>
                </tr>
              ) : (
                myAssets.map(asset => {
                  const currentCoin = marketData.find(c => c.id === asset.coinId);
                  const currentPrice = currentCoin ? currentCoin.current_price : 0;
                  const estimatedValue = currentPrice * asset.quantity;
                  const boughtValue = asset.purchasePrice * asset.quantity;
                  const profitRatio = boughtValue > 0 ? ((estimatedValue - boughtValue) / boughtValue) * 100 : 0;
                  
                  totalValue += estimatedValue;
                  totalProfit += (estimatedValue - boughtValue);
                  const isProfit = profitRatio > 0;
                  
                  return (
                    <tr key={asset.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '16px 8px', fontWeight: 'bold' }}>
                        {currentCoin ? `${currentCoin.name} (${currentCoin.symbol.toUpperCase()})` : asset.coinId}
                      </td>
                      <td style={{ padding: '16px 8px', textAlign: 'right' }}>{asset.quantity}</td>
                      <td style={{ padding: '16px 8px', textAlign: 'right', color: '#cbd5e1' }}>{asset.purchasePrice.toLocaleString()} ₩</td>
                      <td style={{ padding: '16px 8px', textAlign: 'right' }}>{currentPrice.toLocaleString()} ₩</td>
                      <td style={{ padding: '16px 8px', textAlign: 'right', fontWeight: 'bold', color: isProfit ? '#4ade80' : (profitRatio < 0 ? '#f87171' : '#94a3b8') }}>
                        {profitRatio > 0 ? '+' : ''}{profitRatio.toFixed(2)}%
                      </td>
                      <td style={{ padding: '16px 8px', textAlign: 'right', fontWeight: 'bold' }}>{estimatedValue.toLocaleString(undefined, {maximumFractionDigits: 0})} ₩</td>
                      <td style={{ padding: '16px 8px', textAlign: 'center' }}>
                        <button onClick={() => removeAsset(asset.id)} style={{
                          background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', padding: '8px'
                        }}>
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            {myAssets.length > 0 && (
              <tfoot>
                <tr style={{ borderTop: '2px solid rgba(255,255,255,0.2)' }}>
                  <td colSpan="5" style={{ padding: '24px 8px', textAlign: 'right', fontWeight: 'bold', color: '#cbd5e1' }}>총 평가 가치</td>
                  <td style={{ padding: '24px 8px', textAlign: 'right', fontWeight: 'bold', fontSize: '1.2rem', color: '#60a5fa' }}>{totalValue.toLocaleString(undefined, {maximumFractionDigits: 0})} ₩</td>
                  <td></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
