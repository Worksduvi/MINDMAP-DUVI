
import React, { useState } from 'react';
import { X, LayoutGrid, Zap, Eye, Search, Layers, ArrowRightLeft, Loader2, PlusSquare, ChevronLeft, Sparkles, Wand2, Merge } from 'lucide-react';
import { TEMPLATES, TRANSLATIONS, LANGUAGES } from '../constants';
import MermaidCanvas from './MermaidCanvas';
import { AppLanguage } from '../types';
import { geminiService } from '../services/geminiService';

interface TemplateModalProps {
  language: AppLanguage;
  currentCode: string;
  onClose: () => void;
  onSelect: (code: string) => void;
  onRefactor: (code: string) => void;
}

const TemplateModal: React.FC<TemplateModalProps> = ({ language, currentCode, onClose, onSelect, onRefactor }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];
  const [filter, setFilter] = useState('');
  const [focusedTemplate, setFocusedTemplate] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  const filteredTemplates = TEMPLATES.filter(tpl => {
    const matchesFilter = tpl.name.toLowerCase().includes(filter.toLowerCase()) || 
                          tpl.category.toLowerCase().includes(filter.toLowerCase());
    return matchesFilter;
  });

  const handleRefactor = async (tpl: any) => {
    setIsProcessing('refactor');
    try {
      const langLabel = LANGUAGES[language].label;
      const result = await geminiService.refactorToTemplate(currentCode, tpl.name, tpl.code, langLabel);
      onRefactor(result);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(null);
    }
  };

  const handleMerge = async (tpl: any) => {
    setIsProcessing('merge');
    try {
      const langLabel = LANGUAGES[language].label;
      const result = await geminiService.mergeWithTemplate(currentCode, tpl.code, langLabel);
      onRefactor(result);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(null);
    }
  };

  const handleSelect = (code: string) => {
    onSelect(code);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 lg:p-10">
      <div className="absolute inset-0 bg-[#020617]/98 backdrop-blur-2xl animate-in fade-in duration-500" onClick={onClose} />
      
      <div className="relative w-full max-w-7xl h-[85vh] bg-slate-900 border border-white/10 rounded-[4rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Detail View Overlay */}
        {focusedTemplate && (
          <div className="absolute inset-0 z-[310] bg-slate-950 flex flex-col md:flex-row animate-in slide-in-from-right-20 duration-500">
            <div className="flex-1 flex flex-col p-8 md:p-12">
              <div className="flex items-center gap-6 mb-8">
                <button onClick={() => setFocusedTemplate(null)} className="p-4 bg-slate-900 rounded-2xl text-slate-400 hover:text-white transition-all shadow-inner">
                  <ChevronLeft size={24} />
                </button>
                <div>
                  <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">{focusedTemplate.name}</h3>
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">{focusedTemplate.category} Suite</span>
                </div>
              </div>

              <div className="flex-1 bg-black/40 rounded-[3rem] border border-white/5 overflow-hidden flex items-center justify-center relative group">
                <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '30px 30px' }} />
                <div className="w-full h-full relative z-10 p-10">
                  <MermaidCanvas code={focusedTemplate.code} theme="dark" />
                </div>
                <div className="absolute bottom-8 left-8 flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-xl text-[9px] font-black text-slate-500 uppercase tracking-widest">
                  <Eye size={12} /> Live Preview Rendering
                </div>
              </div>
            </div>

            <div className="w-full md:w-96 bg-slate-900 border-l border-white/5 p-12 flex flex-col gap-10">
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Acciones de Proyecto</h4>
                <div className="grid gap-3">
                  <button 
                    onClick={() => handleSelect(focusedTemplate.code)}
                    className="w-full py-5 bg-white text-black rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-3 active:scale-95"
                  >
                    <LayoutGrid size={18} /> Usar Plantilla
                  </button>
                  <p className="text-[9px] text-slate-600 font-bold uppercase text-center px-4">Reemplaza tu código actual con este diseño</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Optimización con IA</h4>
                <div className="grid gap-3">
                  <button 
                    disabled={!!isProcessing}
                    onClick={() => handleRefactor(focusedTemplate)}
                    className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-indigo-500 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                  >
                    {isProcessing === 'refactor' ? <Loader2 className="animate-spin" size={18} /> : <Wand2 size={18} />} 
                    Refactorizar Mi Proyecto
                  </button>
                  <button 
                    disabled={!!isProcessing}
                    onClick={() => handleMerge(focusedTemplate)}
                    className="w-full py-5 bg-slate-800 text-indigo-400 border border-indigo-500/20 rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest hover:bg-slate-700 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                  >
                    {isProcessing === 'merge' ? <Loader2 className="animate-spin" size={18} /> : <Merge size={18} />} 
                    Fusionar Estructuras
                  </button>
                </div>
              </div>

              <div className="mt-auto p-6 bg-indigo-500/5 border border-indigo-500/10 rounded-3xl text-center">
                 <Sparkles className="mx-auto mb-3 text-indigo-400" size={20} />
                 <p className="text-[9px] font-bold text-slate-500 leading-relaxed uppercase tracking-wider">
                   Editgen Pro adaptará tu lógica actual al estilo visual de esta plantilla usando razonamiento profundo.
                 </p>
              </div>
            </div>
          </div>
        )}

        {/* List View */}
        <div className="p-10 border-b border-white/5 bg-slate-900/50 shrink-0 flex items-center justify-between">
          <div className="flex flex-col">
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none">{t.templates}</h2>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mt-3">Professional Blueprint Library</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative w-80 group">
               <input 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)} 
                placeholder="Filtrar por arquitectura..." 
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 text-xs text-white focus:ring-2 focus:ring-indigo-500/50 focus:outline-none transition-all" 
               />
               <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={16} />
            </div>
            <button onClick={onClose} className="p-4 text-slate-500 hover:text-white bg-slate-800 rounded-2xl transition-all"><X size={20} /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 custom-scrollbar">
          {filteredTemplates.map((tpl) => (
            <div 
              key={tpl.id} 
              onClick={() => setFocusedTemplate(tpl)}
              className="bg-slate-950/40 border border-white/5 rounded-[3rem] p-8 flex flex-col group cursor-pointer hover:border-indigo-500/40 transition-all hover:bg-slate-900/60 shadow-xl relative overflow-hidden active:scale-95"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[9px] font-black text-indigo-400 uppercase tracking-[0.2em] bg-indigo-500/10 px-3 py-1 rounded-full">{tpl.category}</span>
                <span className="text-[10px] text-slate-700 font-bold tracking-widest">#{tpl.id}</span>
              </div>
              
              <div className="aspect-video bg-black/40 rounded-[2rem] mb-8 border border-white/5 overflow-hidden flex items-center justify-center relative pointer-events-none">
                 <div className="scale-[0.2] origin-center opacity-40 group-hover:opacity-100 group-hover:scale-[0.25] transition-all duration-700">
                   <MermaidCanvas code={tpl.code} theme="dark" />
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-indigo-600/10 backdrop-blur-[2px]">
                    <div className="px-5 py-2 bg-white text-black rounded-xl font-black uppercase text-[8px] tracking-[0.3em] shadow-2xl translate-y-2 group-hover:translate-y-0 transition-all">Ver Diseño</div>
                 </div>
              </div>

              <h3 className="text-xs font-black text-white uppercase tracking-wider mb-2 group-hover:text-indigo-300 transition-colors">{tpl.name}</h3>
              <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Professional Blueprint</p>
              
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-600/5 rounded-full blur-2xl group-hover:opacity-100 transition-opacity opacity-0" />
            </div>
          ))}
          
          {filteredTemplates.length === 0 && (
            <div className="col-span-full h-80 flex flex-col items-center justify-center text-slate-700 space-y-4">
               <Search size={48} strokeWidth={1} />
               <p className="text-xs font-black uppercase tracking-widest">No se encontraron arquitecturas</p>
            </div>
          )}
        </div>
        
        <div className="p-8 bg-black/40 border-t border-white/5 text-center flex items-center justify-center gap-10">
           <div className="flex items-center gap-3">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
             <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">AI Synthesis Active</span>
           </div>
           <div className="flex items-center gap-3">
             <Layers size={14} className="text-slate-700" />
             <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">30 High-Fidelity Blueprints</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateModal;
