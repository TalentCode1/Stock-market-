
import React, { useState, useEffect, useCallback } from 'react';
import { INITIAL_STOCKS } from './constants';
import { Stock, MarketData } from './types';
import { Sparkline } from './components/Sparkline';
import { TrainingTooltip } from './components/TrainingTooltip';
import { OutcomeCalculator } from './components/OutcomeCalculator';

const App: React.FC = () => {
  const [stocks, setStocks] = useState<MarketData>(() => {
    const initial: MarketData = {};
    INITIAL_STOCKS.forEach(s => { initial[s.symbol] = s; });
    return initial;
  });

  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString());

  const updateMarket = useCallback(() => {
    setStocks(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(symbol => {
        const stock = next[symbol];
        const drift = 0.0005; // Slight upward bias
        const volatility = stock.volatility * 0.02;
        const changeFactor = 1 + drift + (Math.random() - 0.5) * volatility;
        
        const newPrice = stock.price * changeFactor;
        const change = newPrice - stock.price;
        const changePercent = (change / stock.price) * 100;
        
        const newHistory = [...stock.history.slice(1), newPrice];
        
        next[symbol] = {
          ...stock,
          price: newPrice,
          change,
          changePercent,
          history: newHistory
        };
      });
      return next;
    });
    setLastUpdated(new Date().toLocaleTimeString());
  }, []);

  useEffect(() => {
    const interval = setInterval(updateMarket, 2000);
    return () => clearInterval(interval);
  }, [updateMarket]);

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="text-white font-black italic">T</span>
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-white">TRADE<span className="text-cyan-400">UP</span></h1>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="text-white hover:text-cyan-400 transition-colors">Dashboard</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Academy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Simulator</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Signals</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Live Market
              </div>
              <div className="text-xs font-mono text-cyan-400">{lastUpdated}</div>
            </div>
            <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-bold transition-all">
              Log In
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-8">
        <header className="mb-10">
          <h2 className="text-4xl font-extrabold text-white mb-2 leading-none">Carbon Trading Dashboard</h2>
          <p className="text-gray-400 max-w-2xl">
            Real-time market simulation powered by the TradeUp proprietary engine. Practice with zero risk and high-tech analytics.
          </p>
        </header>

        {/* Top Ticker Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Object.values(stocks).map(stock => (
            <StockCard key={stock.symbol} stock={stock} />
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            {/* Market Trend Visualization */}
            <div className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg className="w-32 h-32 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 13v8h8v-8h-8zM3 21h8v-8H3v8zM3 3v8h8V3H3zm13.66-1.31L11 7.34 16.66 13l5.66-5.66-5.66-5.65z"/>
                </svg>
              </div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Market Performance</h3>
                  <div className="flex gap-4">
                    <TrainingTooltip term="Volatility" definition="A statistical measure of the dispersion of returns for a given security or market index. Higher volatility means higher risk.">
                      <span className="text-xs text-gray-500 uppercase font-bold">Risk Assessment</span>
                    </TrainingTooltip>
                    <span className="text-xs text-emerald-400 uppercase font-bold">Global Bull Trend</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['1H', '1D', '1W', '1M', '1Y'].map(t => (
                    <button key={t} className={`px-3 py-1 rounded-md text-[10px] font-black ${t === '1D' ? 'bg-cyan-500 text-black' : 'bg-white/5 text-gray-500 hover:text-white'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-[300px] flex items-end gap-2 px-2">
                {/* Mock Bar Chart using data */}
                {Object.values(stocks).map((stock, i) => (
                  <div key={stock.symbol} className="flex-1 flex flex-col items-center group/bar">
                    <div 
                      className="w-full rounded-t-lg transition-all duration-500 relative" 
                      style={{ 
                        height: `${(stock.price / Math.max(...Object.values(stocks).map(s => s.price))) * 240}px`,
                        backgroundColor: stock.color,
                        opacity: 0.2 + (i * 0.1)
                      }}
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap bg-black p-2 rounded text-[10px] font-mono border border-white/10">
                        ${stock.price.toFixed(2)}
                      </div>
                    </div>
                    <span className="mt-3 text-[10px] font-bold text-gray-500">{stock.symbol}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FeatureCard 
                title="Smart Signals" 
                desc="AI-driven trading signals based on real-time price action and pattern recognition."
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>}
              />
              <FeatureCard 
                title="Portfolio Tracking" 
                desc="Comprehensive tracking of your mock investments with deep analytics."
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>}
              />
            </div>
          </div>

          <aside className="space-y-8">
            <OutcomeCalculator />
            
            <div className="glass p-6 rounded-2xl border border-white/5">
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">TradeUp Academy</h4>
              <div className="space-y-4">
                <AcademyLink title="Understanding Candlesticks" level="Beginner" />
                <AcademyLink title="Options Trading 101" level="Advanced" />
                <AcademyLink title="The Psychology of Fear/Greed" level="Intermediate" />
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

const StockCard: React.FC<{ stock: Stock }> = ({ stock }) => {
  const isPositive = stock.change >= 0;
  return (
    <div className="glass p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all group neon-border-cyan cursor-pointer">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xs font-black text-gray-500 mb-1 group-hover:text-cyan-400 transition-colors uppercase tracking-widest">{stock.symbol}</h3>
          <p className="text-sm font-bold text-white truncate w-24">{stock.name}</p>
        </div>
        <div className={`text-[10px] font-bold px-2 py-0.5 rounded ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(stock.changePercent).toFixed(2)}%
        </div>
      </div>
      
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xl font-mono font-bold text-white leading-none">
            ${stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`text-[10px] mt-1 font-bold ${isPositive ? 'text-emerald-500/60' : 'text-rose-500/60'}`}>
            {isPositive ? '+' : ''}{stock.change.toFixed(2)}
          </div>
        </div>
        <div className="flex-1 max-w-[120px]">
          <Sparkline data={stock.history} color={stock.color} width={120} height={40} />
        </div>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ title: string; desc: string; icon: React.ReactNode }> = ({ title, desc, icon }) => (
  <div className="glass p-6 rounded-2xl border border-white/5 hover:bg-white/[0.05] transition-all cursor-pointer">
    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4">
      {icon}
    </div>
    <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
    <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

const AcademyLink: React.FC<{ title: string; level: string }> = ({ title, level }) => (
  <a href="#" className="flex items-center justify-between group py-2">
    <div>
      <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">{title}</div>
      <div className="text-[10px] text-gray-500">{level}</div>
    </div>
    <div className="text-gray-600 group-hover:text-cyan-400 transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
    </div>
  </a>
);

export default App;
