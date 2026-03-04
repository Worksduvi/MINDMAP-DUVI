
import React, { useState } from 'react';
import { X, FileCode, Check } from 'lucide-react';

interface ImportModalProps {
  onClose: () => void;
  onImport: (code: string) => void;
}

const ImportModal: React.FC<ImportModalProps> = ({ onClose, onImport }) => {
  const [code, setCode] = useState('');

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileCode size={24} className="text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Importar Código Mermaid</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-full">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-400 leading-relaxed">
            Pega el código Mermaid (graph, mindmap, sequence, etc.) a continuación para actualizar el canvas instantáneamente.
          </p>
          <textarea
            autoFocus
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="graph TD\nA[Start] --> B[Process]..."
            className="w-full h-64 bg-slate-950 border border-slate-700 rounded-2xl p-4 font-mono text-sm text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none shadow-inner"
          />
        </div>
        <div className="p-6 bg-slate-800/50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 text-sm font-bold text-slate-400 hover:text-white transition-colors"
          >
            Cancelar
          </button>
          <button 
            onClick={() => {
              if(code.trim()) {
                onImport(code);
                onClose();
              }
            }}
            className="flex-[2] py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20 active:scale-[0.98]"
          >
            <Check size={18} />
            Importar Código
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportModal;
