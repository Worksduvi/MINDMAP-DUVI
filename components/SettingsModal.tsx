
import React, { useState } from 'react';
import { 
  X, Palette, Database, AlertTriangle, Download, 
  Copy, Trash2, SlidersHorizontal, Settings
} from 'lucide-react';
import { AppLanguage, AppTheme, AppError } from '../types';
import { TRANSLATIONS } from '../constants';

interface SettingsModalProps {
  language: AppLanguage;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  errors: AppError[];
  onClearErrors: () => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ language, theme, setTheme, errors, onClearErrors, onClose }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];
  const [activeTab, setActiveTab] = useState<'ui' | 'system' | 'errors'>('ui');

  const downloadOfflineApp = () => {
    const htmlContent = document.documentElement.outerHTML;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MindMapStudio_Offline.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copiado al portapapeles');
  };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-3xl" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col h-[600px] animate-in zoom-in-95 duration-300">
        <div className="p-8 bg-indigo-600 flex items-center justify-between">
          <div className="flex items-center gap-4 text-white">
            <Settings size={24} />
            <h2 className="text-xl font-black uppercase italic tracking-widest">Studio Control Panel</h2>
          </div>
          <button onClick={onClose} className="p-2 text-white/50 hover:text-white transition-colors"><X size={24} /></button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <aside className="w-56 border-r border-white/5 p-6 flex flex-col gap-2 bg-black/20">
            <button onClick={() => setActiveTab('ui')} className={`p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeTab === 'ui' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}><Palette size={16}/> Interfaz</button>
            <button onClick={() => setActiveTab('system')} className={`p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeTab === 'system' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}><Database size={16}/> Sistema</button>
            <button onClick={() => setActiveTab('errors')} className={`p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeTab === 'errors' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-500 hover:text-red-400'}`}><AlertTriangle size={16}/> Errores</button>
          </aside>

          <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar bg-black/40">
            {activeTab === 'ui' && (
              <div className="space-y-8">
                 <h4 className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.4em]">Paleta Visual</h4>
                 <div className="grid grid-cols-2 gap-4">
                   {['midnight', 'snow', 'cyber', 'forest', 'ocean'].map(t => (
                     <button key={t} onClick={() => setTheme(t as AppTheme)} className={`p-4 rounded-2xl border transition-all text-[9px] font-black uppercase tracking-widest ${theme === t ? 'bg-indigo-600 text-white border-indigo-400' : 'bg-slate-800 text-slate-500 border-white/5 hover:bg-slate-700'}`}>{t}</button>
                   ))}
                 </div>
              </div>
            )}

            {activeTab === 'system' && (
              <div className="space-y-10">
                 <div className="p-8 bg-slate-800/50 border border-white/5 rounded-[2.5rem] space-y-6">
                    <h4 className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.4em]">Offline Deployment</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed italic">Genera una copia ejecutable de MindMap Studio. Incluye la biblioteca de 30 plantillas y el creador NewMap para uso sin conexión.</p>
                    <button onClick={downloadOfflineApp} className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-3 shadow-xl hover:bg-emerald-500"><Download size={18}/> {t.downloadOffline}</button>
                 </div>
              </div>
            )}

            {activeTab === 'errors' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black uppercase text-red-400 tracking-[0.4em]">{t.errorLog}</h4>
                  <button onClick={onClearErrors} className="p-2 text-slate-500 hover:text-red-400 transition-all"><Trash2 size={16}/></button>
                </div>
                <div className="space-y-3">
                  {errors.length > 0 ? errors.map(err => (
                    <div key={err.id} className="p-4 bg-slate-950 border border-red-500/20 rounded-2xl flex items-center justify-between group">
                      <div className="flex-1 pr-4">
                        <p className="text-[10px] text-red-200 font-bold mb-1">{err.message}</p>
                        <span className="text-[8px] text-slate-600 uppercase font-black tracking-widest">{err.timestamp} • ID: {err.id}</span>
                      </div>
                      <button onClick={() => copyToClipboard(err.stack || err.message)} className="p-2 bg-slate-800 rounded-xl text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all"><Copy size={14}/></button>
                    </div>
                  )) : (
                    <div className="h-40 flex flex-col items-center justify-center text-slate-700 border-2 border-dashed border-slate-800/50 rounded-[2.5rem]">
                       <p className="text-[9px] font-black uppercase tracking-widest">Sin errores registrados</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
