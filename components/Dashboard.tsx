
import React from 'react';
import { 
  Bot, LayoutGrid, PlusSquare, 
  Settings, Layers, ChevronRight,
  Sparkles, Grid, PenTool, ArrowUpRight
} from 'lucide-react';
import { AppLanguage, AppView } from '../types';
import { TRANSLATIONS } from '../constants';

interface DashboardProps {
  language: AppLanguage;
  onNavigate: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ language, onNavigate }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];

  const menuItems = [
    { 
      id: 'editor-pro', 
      title: 'Editgen Pro', 
      desc: 'Architectura IA Avanzada', 
      icon: <Bot size={34}/>, 
      color: 'bg-indigo-600',
      badge: 'Gemini Engine v3'
    },
    { 
      id: 'templates-view', 
      title: 'Blueprints', 
      desc: 'Librería de Estructuras', 
      icon: <LayoutGrid size={34}/>, 
      color: 'bg-purple-600',
      badge: '30+ Plantillas Pro'
    },
    { 
      id: 'new-map-view', 
      title: 'NewMap Tactic', 
      desc: 'Control Manual Total', 
      icon: <PenTool size={34}/>, 
      color: 'bg-emerald-600',
      badge: 'Precision Editor'
    }
  ];

  return (
    <div className="absolute inset-0 bg-[#020617] overflow-y-auto p-10 lg:p-24 flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-1000">
      <div className="w-full max-w-7xl space-y-20">
        <div className="space-y-6 text-center">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-4">
            <Sparkles size={12}/> Next-Gen Mind Mapping Suite
          </div>
          <h1 className="text-8xl font-black text-white italic tracking-tighter uppercase leading-[0.85] lg:text-[10rem]">
            Studio <span className="text-indigo-500">Duvi</span>
          </h1>
          <p className="text-xs font-black text-slate-500 uppercase tracking-[0.6em] max-w-2xl mx-auto leading-relaxed">
            Professional AI-Driven Visual Architecture for Digital Thinkers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {menuItems.map(item => (
            <button 
              key={item.id}
              onClick={() => onNavigate(item.id as AppView)}
              className="group bg-slate-900/40 border border-white/5 rounded-[4.5rem] p-12 lg:p-16 text-left transition-all hover:bg-slate-900/60 hover:border-indigo-500/30 hover:-translate-y-3 shadow-2xl relative overflow-hidden backdrop-blur-xl"
            >
              <div className={`w-24 h-24 ${item.color} rounded-[2.5rem] flex items-center justify-center text-white mb-10 shadow-2xl shadow-black/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-[8deg]`}>
                {item.icon}
              </div>
              
              <div className="space-y-3 relative z-10">
                <span className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.2em]">{item.badge}</span>
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">{item.title}</h3>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest leading-tight">{item.desc}</p>
              </div>

              <div className="mt-10 flex items-center text-indigo-500 font-black text-[10px] uppercase tracking-[0.3em] group-hover:translate-x-3 transition-transform">
                Lanzar Suite <ArrowUpRight size={14} className="ml-2"/>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </button>
          ))}
        </div>

        <div className="pt-16 flex flex-col items-center gap-8">
           <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
           <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.5em] text-center max-w-2xl leading-loose italic px-6">
             "La v2.0 de Duvi Studio redefine la intersección entre el pensamiento lógico y la estética visual generativa."
           </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
