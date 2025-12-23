
import { Stock } from './types';

export const INITIAL_STOCKS: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.43,
    change: 0,
    changePercent: 0,
    history: Array.from({ length: 20 }, () => 180 + Math.random() * 20),
    color: '#06b6d4', // Cyan
    volatility: 0.15,
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 175.22,
    change: 0,
    changePercent: 0,
    history: Array.from({ length: 20 }, () => 160 + Math.random() * 40),
    color: '#f43f5e', // Rose
    volatility: 0.45,
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 64231.50,
    change: 0,
    changePercent: 0,
    history: Array.from({ length: 20 }, () => 60000 + Math.random() * 8000),
    color: '#f59e0b', // Amber
    volatility: 0.65,
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 894.21,
    change: 0,
    changePercent: 0,
    history: Array.from({ length: 20 }, () => 850 + Math.random() * 100),
    color: '#10b981', // Emerald
    volatility: 0.35,
  },
];
