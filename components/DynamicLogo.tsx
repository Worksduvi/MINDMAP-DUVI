
import React from 'react';
import { BrainCircuit } from 'lucide-react';

const DynamicLogo: React.FC = () => {
  return (
    <div className="flex items-center gap-3 group cursor-pointer relative">
      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Neon Light Mind Map Animation (Hidden by default, shown on hover) */}
        <div className="absolute inset-[-10px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <style>
              {`
                .neon-line {
                  stroke: #818cf8;
                  stroke-width: 1;
                  fill: none;
                  stroke-dasharray: 100;
                  stroke-dashoffset: 100;
                  animation: dash 3s linear infinite;
                  filter: drop-shadow(0 0 2px #818cf8);
                }
                @keyframes dash {
                  to { stroke-dashoffset: 0; }
                }
              `}
            </style>
            <path className="neon-line" d="M50 50 L30 30" />
            <path className="neon-line" d="M50 50 L70 30" style={{ animationDelay: '0.5s' }} />
            <path className="neon-line" d="M50 50 L30 70" style={{ animationDelay: '1s' }} />
            <path className="neon-line" d="M50 50 L70 70" style={{ animationDelay: '1.5s' }} />
            <circle cx="50" cy="50" r="2" fill="#818cf8" className="animate-pulse" />
          </svg>
        </div>

        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30 group-hover:rotate-12 transition-all duration-300 relative z-10">
          <BrainCircuit className="text-white" size={24} />
        </div>
      </div>
      
      <div className="flex flex-col">
        <span className="text-xl font-black tracking-tight text-white leading-none group-hover:text-indigo-400 transition-colors">
          MindMap <span className="text-indigo-500 italic">Duvi</span>
        </span>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Studio AI</span>
      </div>
    </div>
  );
};

export default DynamicLogo;
