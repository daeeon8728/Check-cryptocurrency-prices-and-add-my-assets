import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 10000,
});

// We query specific major coins to have a stable demo
const COIN_IDS = 'bitcoin,ethereum,solana,ripple,cardano';

export const fetchMarketData = async () => {
  try {
    const response = await api.get('/coins/markets', {
      params: {
        vs_currency: 'krw',
        ids: COIN_IDS,
        order: 'market_cap_desc',
        per_page: 10,
        page: 1,
        sparkline: false,
        price_change_percentage: '24h',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch market data', error);
    // Return mock data fallback if API fails (rate limits)
    return [
      { id: 'bitcoin', name: 'Bitcoin', current_price: 90000000, price_change_percentage_24h: 2.5, total_volume: 500000000 },
      { id: 'ethereum', name: 'Ethereum', current_price: 5000000, price_change_percentage_24h: -1.2, total_volume: 300000000 },
      { id: 'solana', name: 'Solana', current_price: 200000, price_change_percentage_24h: 5.4, total_volume: 100000000 },
      { id: 'ripple', name: 'XRP', current_price: 800, price_change_percentage_24h: 0.5, total_volume: 50000000 },
      { id: 'cardano', name: 'Cardano', current_price: 600, price_change_percentage_24h: -4.5, total_volume: 30000000 },
    ];
  }
};
