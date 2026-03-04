
import React, { useState } from 'react';
import { 
  ChevronLeft, Palette, Type, Share2, Printer, 
  Download, Image as ImageIcon, FileSpreadsheet, 
  FileText, FileJson, ZoomIn, ZoomOut, Maximize,
  Shapes, Edit3, Save, Smartphone, Mail, X
} from 'lucide-react';
import MermaidCanvas from './MermaidCanvas';
import { AppLanguage } from '../types';
import { TRANSLATIONS } from '../constants';

interface InvisualProProps {
  language: AppLanguage;
  code: string;
  onUpdateCode: (code: string) => void;
  onBack: () => void;
}

const InvisualPro: React.FC<InvisualProProps> = ({ language, code, onUpdateCode, onBack }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS['es'];
  const [zoom, setZoom] = useState(1);
  const [activePanel, setActivePanel] = useState<'colors' | 'shapes' | 'export' | 'edit' | null>(null);
  const [editText, setEditText] = useState(code);

  const handlePrint = () => {
    window.print();
  };

  const shareOnWhatsApp = () => {
    const text = encodeURIComponent("¡Mira mi mapa mental profesional creado con MindMap Studio!");
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleExport = (format: string) => {
    // Simulación de exportación real
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindmap_studio_export.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="absolute inset-0 bg-[#020617] flex flex-col animate-in fade-in duration-700 overflow-hidden">
      {/* Navbar Superior Pro */}
      <div className="h-24 border-b border-white/5 bg-slate-900/40 backdrop-blur-3xl flex items-center justify-between px-10 z-[100] no-print">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-4 bg-slate-800/50 rounded-2xl text-slate-400 hover:text-white transition-all shadow-xl border border-white/5 hover:border-indigo-500/50">
            <ChevronLeft size={24} />
          </button>
          <div className="flex flex-col">
            <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter leading-none">Invisual <span className="text-indigo-500">Pro</span></h2>
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] mt-1">Dedicated Creative Engine</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setActivePanel('edit')} className={`p-4 rounded-2xl border transition-all ${activePanel === 'edit' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800/50 border-white/5 text-slate-400 hover:text-white'}`}><Edit3 size={20}/></button>
          <button onClick={() => setActivePanel('shapes')} className={`p-4 rounded-2xl border transition-all ${activePanel === 'shapes' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800/50 border-white/5 text-slate-400 hover:text-white'}`}><Shapes size={20}/></button>
          <button onClick={() => setActivePanel('colors')} className={`p-4 rounded-2xl border transition-all ${activePanel === 'colors' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800/50 border-white/5 text-slate-400 hover:text-white'}`}><Palette size={20}/></button>
          
          <div className="h-10 w-px bg-white/10 mx-2" />
          
          <button onClick={() => setActivePanel('export')} className="px-8 py-4 bg-indigo-600 border border-indigo-400 rounded-2xl text-white font-black uppercase text-[10px] flex items-center gap-3 tracking-widest shadow-2xl hover:bg-indigo-500 active:scale-95 transition-all"><Share2 size={18}/> {t.share}</button>
          <button onClick={handlePrint} className="p-4 bg-slate-800/50 border border-white/5 rounded-2xl text-slate-400 hover:text-white transition-all"><Printer size={20}/></button>
        </div>
      </div>

      {/* Área del Lienzo con Mesh Gradient */}
      <div className="flex-1 relative overflow-hidden bg-[radial-gradient(circle_at_center,_#0f172a_0%,_#020617_100%)]">
        <div className="w-full h-full flex items-center justify-center transition-transform duration-700 ease-out" style={{ transform: `scale(${zoom})` }}>
          <MermaidCanvas code={code} theme="dark" />
        </div>

        {/* Zoom Controls con Estilo Glass */}
        <div className="absolute bottom-12 right-12 flex items-center gap-3 bg-slate-900/60 backdrop-blur-2xl p-3 rounded-[2rem] border border-white/10 z-50 no-print shadow-2xl">
          <button onClick={() => setZoom(z => Math.max(0.3, z - 0.1))} className="p-4 text-slate-400 hover:text-indigo-400 rounded-2xl hover:bg-white/5 transition-all"><ZoomOut size={20}/></button>
          <button onClick={() => setZoom(1)} className="px-6 text-[10px] font-black text-indigo-400 uppercase tracking-widest hover:text-white transition-colors">Default</button>
          <button onClick={() => setZoom(z => Math.min(3, z + 0.1))} className="p-4 text-slate-400 hover:text-indigo-400 rounded-2xl hover:bg-white/5 transition-all"><ZoomIn size={20}/></button>
        </div>

        {/* Panel Lateral Flotante: Edición */}
        {activePanel === 'edit' && (
          <div className="absolute left-10 top-28 w-[450px] bg-slate-900/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 shadow-[0_50px_100px_rgba(0,0,0,0.6)] animate-in slide-in-from-left-20 z-[110]">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.4em]">Editor de Código</h4>
              <button onClick={() => setActivePanel(null)} className="p-2 text-slate-600 hover:text-white transition-colors"><X size={20}/></button>
            </div>
            <textarea 
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full h-[400px] bg-black/40 border border-white/5 rounded-[2rem] p-8 text-xs text-indigo-200 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50 custom-scrollbar leading-relaxed"
            />
            <button 
              onClick={() => { onUpdateCode(editText); setActivePanel(null); }}
              className="w-full mt-8 py-5 bg-indigo-600 border border-indigo-400 text-white rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest shadow-2xl flex items-center justify-center gap-3 hover:bg-indigo-500 active:scale-95 transition-all"
            >
              <Save size={18}/> Actualizar Renderizado
            </button>
          </div>
        )}

        {/* Panel Lateral: Export Suite */}
        {activePanel === 'export' && (
          <div className="absolute right-10 top-28 w-96 bg-slate-900/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 shadow-[0_50px_100px_rgba(0,0,0,0.6)] animate-in slide-in-from-right-20 z-[110]">
             <div className="flex items-center justify-between mb-10">
              <h4 className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.4em]">Canales de Exportación</h4>
              <button onClick={() => setActivePanel(null)} className="p-2 text-slate-600 hover:text-white transition-colors"><X size={20}/></button>
            </div>
            
            <div className="grid grid-cols-2 gap-5 mb-10">
               <button onClick={shareOnWhatsApp} className="p-8 bg-[#25D366]/5 hover:bg-[#25D366]/10 border border-[#25D366]/20 rounded-[2rem] flex flex-col items-center gap-3 group transition-all">
                  <Smartphone size={28} className="text-[#25D366] group-hover:scale-110 transition-transform"/>
                  <span className="text-[9px] font-black uppercase text-white tracking-widest">WhatsApp</span>
               </button>
               <button onClick={() => window.location.href='mailto:?subject=MindMap Studio&body=He generado este mapa mental...'} className="p-8 bg-blue-500/5 hover:bg-blue-500/10 border border-blue-500/20 rounded-[2rem] flex flex-col items-center gap-3 group transition-all">
                  <Mail size={28} className="text-blue-400 group-hover:scale-110 transition-transform"/>
                  <span className="text-[9px] font-black uppercase text-white tracking-widest">E-mail</span>
               </button>
            </div>

            <div className="h-px bg-white/5 mb-10" />

            <div className="grid grid-cols-2 gap-5">
              {[
                { label: 'PNG Image', format: 'png', icon: <ImageIcon size={24}/>, color: 'hover:bg-indigo-600/20' },
                { label: 'Excel Data', format: 'csv', icon: <FileSpreadsheet size={24}/>, color: 'hover:bg-emerald-600/20' },
                { label: 'PDF Report', format: 'pdf', icon: <FileText size={24}/>, color: 'hover:bg-red-600/20' },
                { label: 'JSON Pro', format: 'json', icon: <FileJson size={24}/>, color: 'hover:bg-amber-600/20' }
              ].map(item => (
                <button 
                  key={item.format}
                  onClick={() => handleExport(item.format)} 
                  className={`p-6 bg-slate-800/50 border border-white/5 rounded-[2rem] flex flex-col items-center gap-3 transition-all ${item.color} group`}
                >
                  <div className="text-slate-400 group-hover:text-white transition-colors">{item.icon}</div>
                  <span className="text-[8px] font-black uppercase text-slate-500 group-hover:text-white tracking-widest">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvisualPro;
