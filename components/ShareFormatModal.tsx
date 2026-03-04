
import React from 'react';
import { X, FileJson, FileSpreadsheet, FileText, Image as ImageIcon, Send, Share2 } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { AppLanguage } from '../types';

interface ShareFormatModalProps {
  language: AppLanguage;
  onClose: () => void;
  onSelect: (format: 'png' | 'csv' | 'pdf' | 'json') => void;
}

const ShareFormatModal: React.FC<ShareFormatModalProps> = ({ language, onClose, onSelect }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl animate-in fade-in" onClick={onClose} />
      <div className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Share2 className="text-white" size={24} />
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em]">{t.shareFormat}</h3>
          </div>
          <button onClick={onClose} className="p-2 text-white/50 hover:text-white transition-colors">
            <X size={24}/>
          </button>
        </div>
        
        <div className="p-10 grid grid-cols-2 gap-6">
          <button 
            onClick={() => onSelect('png')} 
            className="flex flex-col items-center gap-4 p-8 bg-slate-800/50 hover:bg-indigo-600/20 border border-white/5 rounded-[2.5rem] transition-all group hover:scale-105"
          >
            <div className="w-16 h-16 bg-indigo-500/10 rounded-3xl flex items-center justify-center group-hover:bg-indigo-500/30 transition-all">
              <ImageIcon size={32} className="text-indigo-400" />
            </div>
            <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Imagen PNG</span>
          </button>

          <button 
            onClick={() => onSelect('csv')} 
            className="flex flex-col items-center gap-4 p-8 bg-slate-800/50 hover:bg-emerald-600/20 border border-white/5 rounded-[2.5rem] transition-all group hover:scale-105"
          >
            <div className="w-16 h-16 bg-emerald-500/10 rounded-3xl flex items-center justify-center group-hover:bg-emerald-500/30 transition-all">
              <FileSpreadsheet size={32} className="text-emerald-400" />
            </div>
            <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Hoja CSV</span>
          </button>

          <button 
            onClick={() => onSelect('pdf')} 
            className="flex flex-col items-center gap-4 p-8 bg-slate-800/50 hover:bg-red-600/20 border border-white/5 rounded-[2.5rem] transition-all group hover:scale-105"
          >
            <div className="w-16 h-16 bg-red-500/10 rounded-3xl flex items-center justify-center group-hover:bg-red-500/30 transition-all">
              <FileText size={32} className="text-red-400" />
            </div>
            <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Documento PDF</span>
          </button>

          <button 
            onClick={() => onSelect('json')} 
            className="flex flex-col items-center gap-4 p-8 bg-slate-800/50 hover:bg-amber-600/20 border border-white/5 rounded-[2.5rem] transition-all group hover:scale-105"
          >
            <div className="w-16 h-16 bg-amber-500/10 rounded-3xl flex items-center justify-center group-hover:bg-amber-500/30 transition-all">
              <FileJson size={32} className="text-amber-400" />
            </div>
            <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">Proyecto JSON</span>
          </button>
        </div>

        <div className="p-6 bg-black/20 border-t border-white/5 flex items-center justify-center">
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em] flex items-center gap-2">
                <Send size={12} /> Prepando archivos para compartir...
            </p>
        </div>
      </div>
    </div>
  );
};

export default ShareFormatModal;
