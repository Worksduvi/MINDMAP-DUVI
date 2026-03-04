
import React, { useState } from 'react';
import { Search, ChevronRight, Zap } from 'lucide-react';
import { TEMPLATES, TRANSLATIONS } from '../constants';
import { AppLanguage } from '../types';
import MermaidCanvas from './MermaidCanvas';
import TemplateModal from './TemplateModal';

interface TemplatesViewProps {
  language: AppLanguage;
  currentCode: string;
  onSelect: (code: string) => void;
  onRefactor: (code: string) => void;
}

const TemplatesView: React.FC<TemplatesViewProps> = ({ language, currentCode, onSelect, onRefactor }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];
  const [filter, setFilter] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);

  const filtered = TEMPLATES.filter(tpl => 
    tpl.name.toLowerCase().includes(filter.toLowerCase()) || 
    tpl.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="absolute inset-0 bg-slate-950 flex flex-col animate-in fade-in duration-500 overflow-hidden">
      <div className="p-10 border-b border-white/5 bg-slate-900/40 backdrop-blur-3xl shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter leading-none">{t.templates}</h2>
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.5em] mt-3">Professional Architecture Library</span>
          </div>
          <div className="relative w-96">
            <input 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Buscar arquitectura..." 
              className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 text-xs text-white focus:ring-2 focus:ring-indigo-500/50 outline-none shadow-2xl transition-all"
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500" size={16}/>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 custom-scrollbar">
        {filtered.map(tpl => (
          <div 
            key={tpl.id} 
            onClick={() => setSelectedTemplate(tpl)}
            className="bg-slate-900 border border-white/5 rounded-[3.5rem] p-8 flex flex-col group hover:border-indigo-500/30 transition-all hover:bg-slate-800/50 shadow-2xl relative overflow-hidden cursor-pointer active:scale-95"
          >
             <div className="flex items-center justify-between mb-6">
                <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-4 py-1.5 rounded-full">{tpl.category}</span>
                <span className="text-[9px] text-slate-700 font-bold uppercase">PRO_#{tpl.id}</span>
             </div>
             
             <div className="aspect-video bg-black rounded-3xl mb-8 overflow-hidden flex items-center justify-center relative shadow-inner">
                <div className="scale-[0.25] opacity-40 group-hover:opacity-100 group-hover:scale-[0.3] transition-all duration-500">
                  <MermaidCanvas code={tpl.code} theme="dark" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all bg-indigo-600/10 backdrop-blur-[2px] pointer-events-none">
                   <div className="px-5 py-2 bg-white text-black rounded-xl font-black uppercase text-[8px] tracking-[0.3em] shadow-2xl translate-y-2 group-hover:translate-y-0 transition-all">Explorar Diseño</div>
                </div>
             </div>

             <h3 className="text-xs font-black text-white uppercase tracking-wider mb-8 truncate group-hover:text-indigo-300 transition-colors">{tpl.name}</h3>
             
             <div className="mt-auto flex items-center justify-between">
                <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Blueprint</span>
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <ChevronRight size={16}/>
                </div>
             </div>
          </div>
        ))}
      </div>

      {selectedTemplate && (
        <TemplateModal 
          language={language}
          currentCode={currentCode}
          onClose={() => setSelectedTemplate(null)}
          onSelect={(code) => { onSelect(code); setSelectedTemplate(null); }}
          onRefactor={(code) => { onRefactor(code); setSelectedTemplate(null); }}
        />
      )}
    </div>
  );
};

export default TemplatesView;
