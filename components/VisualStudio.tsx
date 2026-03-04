
import React, { useState } from 'react';
import { 
  X, Circle, Square, Hexagon, Diamond, ArrowRightCircle, 
  Palette, Zap, Code2, Layout, MousePointer2, Plus, 
  Save, Undo, Redo, Maximize2, Layers, Pencil, Sparkles,
  ChevronLeft, Bot
} from 'lucide-react';
import MermaidCanvas from './MermaidCanvas';
import { AppLanguage } from '../types';
import { TRANSLATIONS } from '../constants';

interface VisualStudioProps {
  language: AppLanguage;
  code: string;
  onUpdateCode: (code: string) => void;
  onClose: () => void;
}

const VisualStudio: React.FC<VisualStudioProps> = ({ language, code, onUpdateCode, onClose }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];
  const [activeTool, setActiveTool] = useState<string>('pointer');

  const insertSnippet = (snippet: string) => {
    onUpdateCode(code.trimEnd() + '\n' + snippet);
  };

  const tools = [
    { id: 'node', icon: <Circle size={18}/>, label: 'Nodo Mindmap', snippet: '  Nodo((Nuevo Nodo))', color: 'text-indigo-400' },
    { id: 'box', icon: <Square size={18}/>, label: 'Caja Proceso', snippet: '  A[Proceso]', color: 'text-emerald-400' },
    { id: 'decision', icon: <Diamond size={18}/>, label: 'Decisión', snippet: '  D{Pregunta}', color: 'text-amber-400' },
    { id: 'link', icon: <ArrowRightCircle size={18}/>, label: 'Enlace', snippet: '  A --> B', color: 'text-sky-400' },
    { id: 'group', icon: <Hexagon size={18}/>, label: 'Sub-grupo', snippet: '  subgraph Titulo\n    Nodo\n  end', color: 'text-purple-400' },
    { id: 'style', icon: <Palette size={18}/>, label: 'Estilo Color', snippet: '  style ID fill:#f9f,stroke:#333', color: 'text-pink-400' },
    { id: 'icon', icon: <Zap size={18}/>, label: 'Icono Fa', snippet: '  ::icon(fa fa-star)', color: 'text-yellow-400' },
    { id: 'class', icon: <Code2 size={18}/>, label: 'Definir Clase', snippet: '  classDef Style fill:#fef,stroke-width:2px', color: 'text-slate-400' }
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-[#020617] animate-in fade-in slide-in-from-right-10 duration-500 overflow-hidden relative">
      {/* Cabecera Maestro Visual */}
      <div className="h-20 border-b border-white/5 bg-slate-950/80 backdrop-blur-2xl flex items-center justify-between px-8 z-50">
        <div className="flex items-center gap-6">
          <button onClick={onClose} className="p-3 text-slate-500 hover:text-white bg-slate-800 rounded-2xl transition-all">
            <ChevronLeft size={24} />
          </button>
          <div className="flex flex-col">
            <h2 className="text-xl font-black text-white uppercase tracking-tighter italic leading-none">Visual Studio Mode</h2>
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mt-1">Editor táctico de plantillas</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
           <button className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase text-slate-400 hover:bg-white/10 transition-all">
             <Undo size={14} /> Deshacer
           </button>
           <button onClick={onClose} className="flex items-center gap-3 px-8 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">
             <Save size={14} /> Guardar Cambios
           </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Barra de Herramientas Lateral Izquierda */}
        <aside className="w-24 border-r border-white/5 bg-slate-900 flex flex-col items-center py-8 gap-4 shrink-0 overflow-y-auto no-scrollbar">
           <button 
             onClick={() => setActiveTool('pointer')} 
             className={`p-4 rounded-2xl transition-all ${activeTool === 'pointer' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-800'}`}
             title="Seleccionar"
           >
             <MousePointer2 size={24} />
           </button>
           <div className="h-[1px] w-8 bg-white/5 my-2" />
           {tools.map(tool => (
             <button 
               key={tool.id}
               onClick={() => { setActiveTool(tool.id); insertSnippet(tool.snippet); }}
               className={`group relative p-4 rounded-3xl transition-all border ${activeTool === tool.id ? 'bg-slate-800 border-indigo-500 shadow-lg' : 'bg-transparent border-transparent hover:bg-slate-800'}`}
               title={tool.label}
             >
               <span className={`${tool.color} group-hover:scale-110 transition-transform block`}>{tool.icon}</span>
               <div className="absolute left-full ml-4 px-3 py-2 bg-slate-800 border border-white/10 text-[9px] font-black text-white uppercase rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100]">
                 {tool.label}
               </div>
             </button>
           ))}
        </aside>

        {/* Lienzo de Trabajo Visual */}
        <section className="flex-1 relative bg-slate-950/20 group">
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #334155 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          <div className="w-full h-full relative z-10">
            <MermaidCanvas code={code} theme="dark" />
          </div>

          {/* Floating Controls Overlay */}
          <div className="absolute top-6 left-6 flex items-center gap-4 animate-in fade-in duration-700">
             <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-2 flex items-center gap-2 shadow-2xl">
                <button className="px-4 py-2 bg-slate-800 hover:bg-indigo-600 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest transition-all">Auto-Layout</button>
                <button className="px-4 py-2 bg-slate-800 hover:bg-purple-600 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest transition-all">Refactor IA</button>
             </div>
          </div>
        </section>

        {/* Panel de Propiedades Derecho */}
        <aside className="w-80 border-l border-white/5 bg-slate-900 p-8 flex flex-col gap-10 shrink-0 overflow-y-auto custom-scrollbar">
           <div className="space-y-4">
             <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
               <Layers size={14}/> Estructura del Diagrama
             </h4>
             <div className="p-6 bg-black/30 border border-white/5 rounded-3xl">
                <p className="text-[10px] text-slate-400 font-medium italic leading-relaxed">
                  Haz clic en cualquier nodo del diagrama central para editar sus propiedades aquí.
                </p>
             </div>
           </div>

           <div className="space-y-4">
             <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
               <Sparkles size={14}/> Sugerencias de Ampelier
             </h4>
             <div className="space-y-3">
               {[
                 'Añadir nodo "Conclusiones"',
                 'Cambiar color a "Forest"',
                 'Convertir a Diagrama de Flujo'
               ].map((s, i) => (
                 <button key={i} onClick={() => insertSnippet(`  ${s}`)} className="w-full text-left p-4 bg-slate-800/50 hover:bg-indigo-600/20 border border-white/5 rounded-2xl text-[9px] font-black text-indigo-200 uppercase tracking-widest transition-all">
                   + {s}
                 </button>
               ))}
             </div>
           </div>

           <div className="mt-auto">
              <div className="p-6 bg-indigo-900/10 border border-indigo-500/20 rounded-[2.5rem] flex flex-col items-center text-center gap-4">
                 {/* Added Bot to the lucide-react imports to fix the 'Cannot find name Bot' error. */}
                 <Bot size={32} className="text-indigo-400" />
                 <p className="text-[9px] font-bold text-slate-400 uppercase leading-relaxed">
                   Arrastra elementos al lienzo o usa el botón derecho para opciones rápidas.
                 </p>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default VisualStudio;
