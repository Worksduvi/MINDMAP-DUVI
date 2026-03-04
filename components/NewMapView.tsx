
import React, { useState } from 'react';
import { 
  Save, MousePointer2, Circle, Square, ArrowRight, 
  Trash2, ChevronLeft, Type, Grid, Plus, Edit2,
  Diamond, Box, Layout
} from 'lucide-react';
import { AppLanguage } from '../types';
import { TRANSLATIONS, APP_FONTS } from '../constants';
import MermaidCanvas from './MermaidCanvas';

interface NewMapViewProps {
  language: AppLanguage;
  onSave: (code: string) => void;
}

const NewMapView: React.FC<NewMapViewProps> = ({ language, onSave }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];
  const [nodes, setNodes] = useState<{id: string, text: string, type: 'rect' | 'circle' | 'diamond'}[]>([
    { id: '1', text: 'Raíz Creativa', type: 'circle' }
  ]);
  const [links, setLinks] = useState<{from: string, to: string}[]>([]);
  const [activeFont, setActiveFont] = useState('Inter');
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const generateMermaid = () => {
    let code = `graph TD\n`;
    nodes.forEach(n => {
      let open = '[', close = ']';
      if (n.type === 'circle') { open = '(('; close = '))'; }
      if (n.type === 'diamond') { open = '{'; close = '}'; }
      code += `  ${n.id}${open}${n.text}${close}\n`;
    });
    links.forEach(l => {
      code += `  ${l.from} --> ${l.to}\n`;
    });
    return code;
  };

  const addNode = (type: 'rect' | 'circle' | 'diamond') => {
    const newId = (nodes.length + 1).toString();
    const newNode = { id: newId, text: 'Nueva Idea', type };
    setNodes([...nodes, newNode]);
    if (nodes.length > 0) {
      setLinks([...links, { from: nodes[nodes.length - 1].id, to: newId }]);
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-950 flex flex-col animate-in slide-in-from-bottom-10 duration-500 z-[100]">
      {/* Header del Creador */}
      <div className="h-20 border-b border-white/5 bg-slate-900/80 backdrop-blur-2xl flex items-center justify-between px-8 z-[110]">
        <div className="flex items-center gap-4">
          <button onClick={() => window.location.reload()} className="p-3 bg-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all shadow-inner">
            <ChevronLeft size={20} />
          </button>
          <div className="flex flex-col">
            <h2 className="text-xl font-black text-white uppercase italic tracking-tighter leading-none">NewMap <span className="text-emerald-500">Creator</span></h2>
            <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest mt-1">Manual Visual Engine</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-2xl border border-white/5 mr-4">
            {APP_FONTS.slice(0, 5).map(f => (
              <button 
                key={f} 
                onClick={() => setActiveFont(f)}
                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase transition-all ${activeFont === f ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                style={{ fontFamily: f }}
              >
                {f.split(' ')[0]}
              </button>
            ))}
          </div>
          <button onClick={() => onSave(generateMermaid())} className="px-8 py-4 bg-emerald-600 rounded-2xl text-white font-black uppercase text-[10px] flex items-center gap-2 shadow-2xl hover:bg-emerald-500 active:scale-95 transition-all"><Save size={16}/> {t.exportJSON}</button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Barra de Herramientas Estilo Make */}
        <aside className="w-24 border-r border-white/5 bg-slate-900 flex flex-col items-center py-8 gap-6 shrink-0 z-[120]">
          <button className="p-4 bg-emerald-600 text-white rounded-[1.5rem] shadow-xl"><MousePointer2 size={24}/></button>
          <div className="h-px w-8 bg-white/10" />
          <button onClick={() => addNode('rect')} className="p-4 bg-slate-800 text-slate-400 rounded-[1.5rem] hover:text-white transition-all group relative">
            <Square size={24}/>
            <span className="absolute left-full ml-4 px-3 py-2 bg-slate-800 rounded-xl text-[8px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">Cápsula Rect</span>
          </button>
          <button onClick={() => addNode('circle')} className="p-4 bg-slate-800 text-slate-400 rounded-[1.5rem] hover:text-white transition-all group relative">
            <Circle size={24}/>
            <span className="absolute left-full ml-4 px-3 py-2 bg-slate-800 rounded-xl text-[8px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">Cápsula Circ</span>
          </button>
          <button onClick={() => addNode('diamond')} className="p-4 bg-slate-800 text-slate-400 rounded-[1.5rem] hover:text-white transition-all group relative">
            <Diamond size={24}/>
            <span className="absolute left-full ml-4 px-3 py-2 bg-slate-800 rounded-xl text-[8px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">Cápsula Rombo</span>
          </button>
          
          <button className="p-4 bg-slate-800 text-red-400 rounded-[1.5rem] hover:bg-red-500 hover:text-white transition-all mt-auto"><Trash2 size={24}/></button>
        </aside>

        {/* Canvas Manual */}
        <section className="flex-1 bg-black/60 relative overflow-hidden flex items-center justify-center p-10 group">
           <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
           <div className="scale-110">
              <MermaidCanvas code={generateMermaid()} theme="dark" />
           </div>
           
           {/* Hint Tooltip */}
           <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl text-[9px] font-black text-slate-400 uppercase tracking-widest shadow-2xl">
              Sistema de Flujo Make.com activo • Añade cápsulas para conectar
           </div>
        </section>

        {/* Panel de Propiedades Derecho */}
        <aside className="w-80 border-l border-white/5 bg-slate-900 p-8 flex flex-col gap-8 shrink-0 z-[120]">
           <div className="space-y-6">
             <div className="flex items-center gap-2 text-indigo-400">
                <Edit2 size={16}/>
                <h4 className="text-[10px] font-black uppercase tracking-widest">Contenido</h4>
             </div>
             <div className="space-y-2">
               <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Texto de la pleca</label>
               <input 
                className="w-full bg-slate-950 border border-white/5 rounded-2xl px-6 py-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all shadow-inner" 
                placeholder="Ej: Análisis de Riesgo" 
               />
             </div>
             
             <div className="h-px bg-white/5 my-4" />
             
             <div className="space-y-4">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Tipografías Pro (15)</label>
                <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto custom-scrollbar pr-2">
                  {APP_FONTS.map(f => (
                    <button 
                      key={f} 
                      onClick={() => setActiveFont(f)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-[10px] font-medium border border-white/5 transition-all ${activeFont === f ? 'bg-indigo-600 text-white' : 'bg-slate-800/50 text-slate-400'}`}
                      style={{ fontFamily: f }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
             </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default NewMapView;
