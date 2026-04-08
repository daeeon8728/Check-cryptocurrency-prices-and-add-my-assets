import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { fetchMarketData } from '../utils/api';

export const useMarketData = (pollingInterval = 60000) => {
  const { setMarketData, setIsLoading } = useStore();

  useEffect(() => {
    let intervalId;

    const loadData = async () => {
      // Fetch only if it's the first time, otherwise rely on the background polling
      const data = await fetchMarketData();
      setMarketData(data);
    };

    setIsLoading(true);
    loadData();

    // Poll data every X ms
    intervalId = setInterval(() => {
      loadData();
    }, pollingInterval);

    return () => clearInterval(intervalId);
  }, [setMarketData, setIsLoading, pollingInterval]);
};
