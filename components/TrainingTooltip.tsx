
import React, { useState } from 'react';

interface TrainingTooltipProps {
  term: string;
  definition: string;
  children: React.ReactNode;
}

export const TrainingTooltip: React.FC<TrainingTooltipProps> = ({ term, definition, children }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block group" 
         onMouseEnter={() => setIsVisible(true)} 
         onMouseLeave={() => setIsVisible(false)}>
      <span className="cursor-help border-b border-dotted border-gray-500 hover:border-cyan-400 transition-colors">
        {children}
      </span>
      {isVisible && (
        <div className="absolute z-50 bottom-full mb-2 left-1/2 -translate-x-1/2 w-64 p-3 glass rounded-lg shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          <div className="text-cyan-400 font-bold text-xs uppercase mb-1">{term}</div>
          <div className="text-gray-300 text-xs leading-relaxed">{definition}</div>
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white/10"></div>
        </div>
      )}
    </div>
  );
};
