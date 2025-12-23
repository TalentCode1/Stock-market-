
import React, { useState, useMemo } from 'react';
import { TrainingTooltip } from './TrainingTooltip';

export const OutcomeCalculator: React.FC = () => {
  const [amount, setAmount] = useState<number>(1000);
  const [riskLevel, setRiskLevel] = useState<number>(5); // 1-10

  const projection = useMemo(() => {
    const riskFactor = riskLevel / 10;
    // Simple mock logic for projections
    const baseReturn = 1.08; // 8% market average
    const variance = 0.2 * riskFactor;
    
    return {
      conservative: amount * (baseReturn - variance * 0.5),
      moderate: amount * baseReturn,
      aggressive: amount * (baseReturn + variance * 2),
      potentialLoss: amount * (1 - variance),
    };
  }, [amount, riskLevel]);

  const maxVal = Math.max(projection.aggressive, amount * 2);

  return (
    <div className="glass p-6 rounded-2xl border border-white/5 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white tracking-tight">Outcome Simulator</h2>
        <TrainingTooltip 
          term="What If Analysis" 
          definition="A simulation technique used to determine how different values of an independent variable impact a particular dependent variable under a given set of assumptions."
        >
          <div className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded">PRO TOOL</div>
        </TrainingTooltip>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Investment Amount ($)</label>
          <input 
            type="number" 
            value={amount}
            onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all text-xl font-bold"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-400">Risk Profile</label>
            <span className="text-sm font-bold text-cyan-400">{riskLevel}/10</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="10" 
            value={riskLevel}
            onChange={(e) => setRiskLevel(Number(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
          <div className="flex justify-between text-[10px] text-gray-500 mt-1 uppercase tracking-widest">
            <span>Steady</span>
            <span>Volatile</span>
          </div>
        </div>

        <div className="pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <TrainingTooltip term="ROI" definition="Return on Investment: A performance measure used to evaluate the efficiency or profitability of an investment.">
              <span className="text-sm text-gray-300">Potential 1-Year Returns</span>
            </TrainingTooltip>
          </div>

          <div className="space-y-3">
            {/* Bars */}
            <OutcomeBar 
              label="Aggressive" 
              value={projection.aggressive} 
              amount={amount}
              max={maxVal} 
              color="bg-emerald-500" 
            />
            <OutcomeBar 
              label="Moderate" 
              value={projection.moderate} 
              amount={amount}
              max={maxVal} 
              color="bg-cyan-500" 
            />
            <OutcomeBar 
              label="Conservative" 
              value={projection.conservative} 
              amount={amount}
              max={maxVal} 
              color="bg-amber-500" 
            />
            <OutcomeBar 
              label="Max Risk" 
              value={projection.potentialLoss} 
              amount={amount}
              max={maxVal} 
              color="bg-rose-500" 
              isLoss
            />
          </div>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/5">
          <p className="text-[10px] text-gray-500 leading-relaxed italic text-center">
            *Simulated projections are based on historical market variance and do not guarantee actual future returns.
          </p>
        </div>
      </div>
    </div>
  );
};

interface OutcomeBarProps {
  label: string;
  value: number;
  amount: number;
  max: number;
  color: string;
  isLoss?: boolean;
}

const OutcomeBar: React.FC<OutcomeBarProps> = ({ label, value, amount, max, color, isLoss }) => {
  const percentage = (value / max) * 100;
  const roi = ((value - amount) / amount) * 100;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] font-bold uppercase">
        <span className="text-gray-400">{label}</span>
        <span className={isLoss ? 'text-rose-400' : 'text-emerald-400'}>
          ${value.toLocaleString(undefined, { maximumFractionDigits: 0 })} 
          ({roi > 0 ? '+' : ''}{roi.toFixed(1)}%)
        </span>
      </div>
      <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} transition-all duration-700 ease-out rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]`} 
          style={{ width: `${Math.min(100, percentage)}%` }}
        />
      </div>
    </div>
  );
};
